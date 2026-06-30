import { useState } from 'react';
import { Plus, CheckCircle, AlertTriangle, XCircle, Package, X, Gift } from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';
import './Rewards.css';

const Rewards = () => {
  const { rewards, addReward } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    title: '', 
    description: '', 
    points: '', 
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=400&q=80'
  });

  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading('Creating reward...');
    const result = await addReward({
      ...formData,
      points: Number(formData.points)
    }, imageFile);
    
    if (result) {
      toast.success('Reward created successfully', { id: loadingToast });
      setIsModalOpen(false);
      setFormData({ title: '', description: '', points: '', category: 'Beverages', image: formData.image });
      setImageFile(null);
    } else {
      toast.error('Failed to create reward', { id: loadingToast });
    }
  };

  // Calculate dynamic stats
  const total = rewards.length;
  const available = rewards.filter(r => r.status === 'Available').length;
  const limited = rewards.filter(r => r.status === 'Limited').length;
  const outOfStock = rewards.filter(r => r.status === 'Out of Stock').length;

  const summaryStats = [
    { title: 'Total Rewards', value: total, icon: <Package size={24} color="var(--primary)" /> },
    { title: 'Available', value: available, icon: <CheckCircle size={24} color="var(--success)" />, valueColor: 'text-success' },
    { title: 'Limited Stock', value: limited, icon: <AlertTriangle size={24} color="var(--warning)" />, valueColor: 'text-warning' },
    { title: 'Out of Stock', value: outOfStock, icon: <XCircle size={24} color="var(--danger)" />, valueColor: 'text-danger' },
  ];

  return (
    <div className="rewards-container">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Rewards Management</h1>
          <p className="page-description">Create and manage rewards for your loyalty program</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Create Reward
        </button>
      </div>

      <div className="rewards-summary">
        {summaryStats.map((stat, idx) => (
          <div key={idx} className="card summary-card">
            <h3 className="summary-title">{stat.title}</h3>
            <div className={`summary-value ${stat.valueColor || ''}`}>
              {stat.value}
            </div>
            <div className="summary-icon">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {rewards.length === 0 ? (
        <div className="empty-state card">
          <div className="empty-icon"><Gift size={48} color="var(--text-light)" /></div>
          <h3>No rewards available</h3>
          <p>Create your first reward to incentivize your customers.</p>
          <button className="btn btn-primary mt-4" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> Create Reward
          </button>
        </div>
      ) : (
        <div className="rewards-grid">
          {rewards.map((reward) => (
            <div key={reward.id} className="card reward-card">
              <div className="reward-image-container">
                <img src={reward.image} alt={reward.title} className="reward-image" />
                <div className="reward-badge-container">
                  <span className={`badge ${
                    reward.status === 'Available' ? 'badge-success' : 
                    reward.status === 'Limited' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {reward.status === 'Available' ? <CheckCircle size={12} className="mr-1"/> : 
                     reward.status === 'Limited' ? <AlertTriangle size={12} className="mr-1"/> : 
                     <XCircle size={12} className="mr-1"/>}
                    {reward.status}
                  </span>
                </div>
              </div>
              
              <div className="reward-content">
                <h3 className="reward-title">{reward.title}</h3>
                <p className="reward-desc">{reward.description}</p>
                
                <div className="reward-footer">
                  <div className="reward-points">
                    <span className="points-value">{reward.points}</span>
                    <span className="points-label">Points Required</span>
                  </div>
                  <span className="badge category-badge">{reward.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2>Create New Reward</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="input-group">
                <label className="input-label">Reward Title</label>
                <input 
                  type="text" 
                  className="input-field" 
                  required 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. Free Coffee"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Description</label>
                <input 
                  type="text" 
                  className="input-field" 
                  required 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="e.g. Redeem for any size coffee"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Reward Image</label>
                <input 
                  type="file" 
                  accept="image/*"
                  className="input-field" 
                  onChange={e => {
                    if (e.target.files && e.target.files[0]) {
                      setImageFile(e.target.files[0]);
                    }
                  }}
                  style={{ padding: '8px' }}
                />
                <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '4px' }}>
                  Leave empty to use a default placeholder
                </p>
              </div>
              <div className="flex gap-4">
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Points Required</label>
                  <input 
                    type="number" 
                    className="input-field" 
                    required 
                    min="1"
                    value={formData.points}
                    onChange={e => setFormData({...formData, points: e.target.value})}
                  />
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Category</label>
                  <select 
                    className="input-field"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                  >
                    <option>Beverages</option>
                    <option>Discounts</option>
                    <option>Services</option>
                    <option>Merchandise</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Reward</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rewards;
