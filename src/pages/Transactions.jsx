import { useState, useEffect } from 'react';
import { Search, Filter, Plus, ArrowUpRight, ArrowDownRight, CreditCard, X, QrCode, Camera } from 'lucide-react';
import { useData } from '../context/DataContext';
import { supabase } from '../supabaseClient';
import { toast } from 'sonner';
import { QRCodeSVG } from 'qrcode.react';
import { Html5QrcodeScanner } from 'html5-qrcode';

const Transactions = () => {
  const { transactions, members, addTransaction, setTransactions } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    member: '', 
    type: 'purchase', 
    points: '',
    amount: ''
  });

  // QR Generation State
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [qrAmount, setQrAmount] = useState('');
  const [qrPoints, setQrPoints] = useState('');
  const [generatedQR, setGeneratedQR] = useState(null);

  // Scanner State
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isProcessingScan, setIsProcessingScan] = useState(false);

  useEffect(() => {
    let scanner = null;
    if (isScannerOpen) {
      scanner = new Html5QrcodeScanner('admin-reader', { 
        qrbox: { width: 250, height: 250 }, 
        fps: 5 
      });
      
      scanner.render(
        (result) => {
          scanner.clear();
          setIsScannerOpen(false);
          handleScanResult(result);
        },
        (error) => {
          // ignore
        }
      );
    }
    
    return () => {
      if (scanner) {
        scanner.clear().catch(e => console.error(e));
      }
    };
  }, [isScannerOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const pointsStr = formData.type === 'redemption' ? `-${formData.points}` : `+${formData.points}`;
    addTransaction({
      member: formData.member,
      type: formData.type,
      points: pointsStr
    });
    toast.success('Transaction recorded successfully');
    setIsModalOpen(false);
    setFormData({ member: '', type: 'purchase', points: '', amount: '' });
  };

  const handleGenerateQR = async (e) => {
    e.preventDefault();
    if (!qrPoints || parseInt(qrPoints) <= 0) {
      toast.error('Invalid points amount');
      return;
    }

    const tx = await addTransaction({
      member: 'PENDING_QR',
      type: 'earn_code',
      points: `+${qrPoints}`
    });

    if (tx) {
      setGeneratedQR({
        action: 'earn',
        id: tx.id,
        points: parseInt(qrPoints)
      });
      toast.success('Points QR Code generated!');
    } else {
      toast.error('Failed to generate QR Code');
    }
  };

  const handleScanResult = async (result) => {
    try {
      setIsProcessingScan(true);
      const data = JSON.parse(result);
      
      if (data.action === 'claim' && data.id) {
        // Find transaction
        const { data: txData, error: txError } = await supabase
          .from('transactions')
          .select('*')
          .eq('id', data.id)
          .single();
          
        if (txError || !txData) throw new Error('Invalid voucher code.');
        
        if (txData.type === 'redemption') {
          throw new Error('This voucher has already been redeemed!');
        }
        
        if (txData.type !== 'pending_redemption') {
          throw new Error('This is not a valid voucher.');
        }

        // Fulfill voucher
        const { error: updateTxError } = await supabase
          .from('transactions')
          .update({ type: 'redemption' })
          .eq('id', data.id);
          
        if (updateTxError) throw updateTxError;
        
        // Update local state to reflect change
        setTransactions(prev => prev.map(t => 
          t.id === data.id ? { ...t, type: 'redemption' } : t
        ));
        
        toast.success(`Voucher for ${txData.member} successfully redeemed! Hand over the item.`);
      } else {
        throw new Error('Invalid QR code format for admin scanner.');
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Failed to process QR code.');
    } finally {
      setIsProcessingScan(false);
    }
  };

  return (
    <div className="transactions-container">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-description">View and manage all member activities</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary" onClick={() => setIsScannerOpen(true)}>
            <Camera size={18} /> Scan Voucher
          </button>
          <button className="btn btn-secondary" onClick={() => { setIsQRModalOpen(true); setGeneratedQR(null); setQrAmount(''); setQrPoints(''); }}>
            <QrCode size={18} /> Generate Points QR
          </button>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> Manual Entry
          </button>
        </div>
      </div>

      <div className="card members-card">
        <div className="members-toolbar">
          <div className="search-container toolbar-search">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search by member name or transaction ID..." 
              className="search-input"
            />
          </div>
          <button className="btn btn-secondary">
            <Filter size={18} /> Filters
          </button>
        </div>

        {transactions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><CreditCard size={48} color="var(--text-light)" /></div>
            <h3>No transactions yet</h3>
            <p>Record your first transaction to see it here.</p>
            <button className="btn btn-primary mt-4" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} /> Record Transaction
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="members-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Member Name</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th className="text-right">Points</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="font-medium text-muted">#{tx.id.toString().substring(0, 8)}</td>
                    <td className="font-medium">
                      {tx.member === 'PENDING_QR' ? <span className="text-amber-500 flex items-center gap-1"><QrCode size={14}/> Unclaimed QR</span> : tx.member}
                    </td>
                    <td>
                      <span className={`badge badge-${tx.type === 'purchase' ? 'primary' : tx.type.includes('redemption') ? 'danger' : 'success'}`}>
                        {tx.type === 'pending_redemption' ? 'Pending Voucher' : tx.type}
                      </span>
                    </td>
                    <td className="text-muted">{tx.date || new Date(tx.transaction_date).toLocaleDateString()}</td>
                    <td className={`text-right font-medium ${tx.points.toString().startsWith('+') ? 'text-success' : 'text-danger'}`}>
                      <div className="flex items-center justify-end gap-2">
                        {tx.points}
                        {tx.points.toString().startsWith('+') ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Manual Transaction Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2>Record Manual Transaction</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="input-group">
                <label className="input-label">Select Member</label>
                <select 
                  className="input-field" 
                  required
                  value={formData.member}
                  onChange={e => setFormData({...formData, member: e.target.value})}
                >
                  <option value="" disabled>Select a member...</option>
                  {members.map(m => (
                    <option key={m.id} value={m.name}>{m.name} ({m.email})</option>
                  ))}
                  {members.length === 0 && <option disabled>No members available. Add one first.</option>}
                </select>
              </div>
              <div className="flex gap-4">
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Transaction Type</label>
                  <select 
                    className="input-field" 
                    required
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="purchase">Purchase</option>
                    <option value="redemption">Reward Redemption</option>
                    <option value="bonus">Manual Bonus</option>
                  </select>
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Points</label>
                  <input 
                    type="number" 
                    className="input-field" 
                    required 
                    min="1"
                    value={formData.points}
                    onChange={e => setFormData({...formData, points: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={members.length === 0}>Save Transaction</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Generate Points QR Modal */}
      {isQRModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2>Generate Points QR</h2>
              <button className="close-btn" onClick={() => setIsQRModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            {!generatedQR ? (
              <form onSubmit={handleGenerateQR} className="modal-form">
                <p className="text-muted mb-4 text-sm">Enter the purchase amount to calculate points, or enter points directly. The customer can scan this QR from their app to earn the points.</p>
                
                <div className="flex gap-4">
                  <div className="input-group" style={{flex: 1}}>
                    <label className="input-label">Purchase Amount (LKR)</label>
                    <input 
                      type="number" 
                      className="input-field" 
                      placeholder="e.g. 1000"
                      value={qrAmount}
                      onChange={e => {
                        setQrAmount(e.target.value);
                        setQrPoints(Math.floor(Number(e.target.value) / 100));
                      }}
                    />
                  </div>
                  <div className="input-group" style={{flex: 1}}>
                    <label className="input-label">Points to Award</label>
                    <input 
                      type="number" 
                      className="input-field" 
                      required 
                      min="1"
                      value={qrPoints}
                      onChange={e => setQrPoints(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="modal-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setIsQRModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Generate QR Code</button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center py-6">
                <div className="p-4 bg-white border-2 border-[var(--primary)] rounded-2xl mb-6 shadow-sm">
                  <QRCodeSVG 
                    value={JSON.stringify(generatedQR)} 
                    size={240} 
                    level="M" 
                  />
                </div>
                <h3 style={{color: 'var(--primary)', marginBottom: '8px', fontSize: '24px'}}>{generatedQR.points} Points</h3>
                <p className="text-muted text-center max-w-sm">
                  Show this screen to the customer. They can scan it using the camera in their app to instantly earn points.
                </p>
                <div className="modal-actions w-full mt-6">
                  <button className="btn btn-primary w-full" onClick={() => setIsQRModalOpen(false)}>Done</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Admin Scanner Modal */}
      {isScannerOpen && (
        <div className="modal-overlay" style={{ zIndex: 1000 }}>
          <div className="modal-card" style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h2>Scan Customer Voucher</h2>
              <button className="close-btn" onClick={() => setIsScannerOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="py-4">
              <p className="text-muted text-center mb-4">Scan a customer's Reward Voucher to verify and fulfill their claim.</p>
              <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                <div id="admin-reader" className="w-full"></div>
                {isProcessingScan && (
                  <div className="p-8 text-center text-primary font-medium">
                    Processing voucher...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
