import { useState } from 'react';
import { Search, Filter, Plus, ArrowUpRight, ArrowDownRight, CreditCard, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';

const Transactions = () => {
  const { transactions, members, addTransaction } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    member: '', 
    type: 'purchase', 
    points: '',
    amount: ''
  });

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

  return (
    <div className="transactions-container">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-description">View and manage all member activities</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Record Transaction
        </button>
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
                    <td className="font-medium">{tx.member}</td>
                    <td>
                      <span className={`badge badge-${tx.type === 'purchase' ? 'primary' : tx.type === 'redemption' ? 'danger' : 'success'}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="text-muted">{tx.date}</td>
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

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2>Record Transaction</h2>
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
    </div>
  );
};

export default Transactions;
