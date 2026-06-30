import { useState } from 'react';
import { Megaphone, Plus, Edit2, Pause, Play, Trash2, Calendar, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';
import './Promotions.css';

const Promotions = () => {
  const { promotions, addPromotion, deletePromotion, togglePromotionStatus } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    title: '', 
    description: '', 
    type: 'Multiplier', 
    start_date: '', 
    end_date: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading('Creating promotion...');
    const result = await addPromotion(formData);
    
    if (result) {
      toast.success('Promotion created successfully', { id: loadingToast });
      setIsModalOpen(false);
      setFormData({ title: '', description: '', type: 'Multiplier', start_date: '', end_date: '' });
    } else {
      toast.error('Failed to create promotion', { id: loadingToast });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this promotion?')) {
      const success = await deletePromotion(id);
      if (success) toast.success('Promotion deleted');
      else toast.error('Failed to delete promotion');
    }
  };

  const handleToggle = async (id, status) => {
    const result = await togglePromotionStatus(id, status);
    if (result) {
      toast.success(`Promotion ${result.status.toLowerCase()}`);
    } else {
      toast.error('Failed to update promotion status');
    }
  };

  return (
    <div className="promotions-container">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Promotions</h1>
          <p className="page-description">Manage marketing campaigns and point multipliers</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Create Promotion
        </button>
      </div>

      {(!promotions || promotions.length === 0) ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon"><Megaphone size={48} color="var(--text-light)" /></div>
            <h3>No active promotions</h3>
            <p>Boost engagement by setting up double-points weekends or holiday specials.</p>
            <button className="btn btn-secondary mt-4" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} className="mr-1" /> Create Promotion
            </button>
          </div>
        </div>
      ) : (
        <div className="promotions-grid">
          {promotions.map((promo) => (
            <div key={promo.id} className="card promotion-card">
              <div className="promotion-header">
                <div>
                  <h3 className="promotion-title">{promo.title}</h3>
                  <span className={`badge ${
                    promo.status === 'Active' ? 'badge-success' : 'badge-warning'
                  }`}>
                    {promo.status}
                  </span>
                </div>
                <span className="badge category-badge">{promo.type}</span>
              </div>
              
              <p className="promotion-desc">{promo.description}</p>
              
              <div className="promotion-meta">
                <div className="meta-item">
                  <span className="meta-label flex items-center gap-1"><Calendar size={14}/> Start</span>
                  <span className="meta-value">{new Date(promo.start_date).toLocaleDateString()}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label flex items-center gap-1"><Calendar size={14}/> End</span>
                  <span className="meta-value">{new Date(promo.end_date).toLocaleDateString()}</span>
                </div>
              </div>
              
              <div className="promotion-actions">
                {/* <button className="btn btn-secondary">
                  <Edit2 size={16} className="mr-1" /> Edit
                </button> */}
                {promo.status === 'Active' ? (
                  <button className="btn btn-secondary text-warning" onClick={() => handleToggle(promo.id, promo.status)}>
                    <Pause size={16} className="mr-1" /> Pause
                  </button>
                ) : (
                  <button className="btn btn-secondary text-success" onClick={() => handleToggle(promo.id, promo.status)}>
                    <Play size={16} className="mr-1" /> Start
                  </button>
                )}
                <button className="btn btn-secondary text-danger" title="Delete" onClick={() => handleDelete(promo.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2>Create New Promotion</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="input-group">
                <label className="input-label">Promotion Title</label>
                <input 
                  type="text" 
                  className="input-field" 
                  required 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. Summer Double Points"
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
                  placeholder="e.g. Earn 2x points on all iced beverages"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Type</label>
                <select 
                  className="input-field"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                >
                  <option>Multiplier</option>
                  <option>Bonus</option>
                  <option>Reward</option>
                </select>
              </div>
              <div className="flex gap-4">
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Start Date</label>
                  <input 
                    type="date" 
                    className="input-field" 
                    required 
                    value={formData.start_date}
                    onChange={e => setFormData({...formData, start_date: e.target.value})}
                  />
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">End Date</label>
                  <input 
                    type="date" 
                    className="input-field" 
                    required 
                    value={formData.end_date}
                    onChange={e => setFormData({...formData, end_date: e.target.value})}
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Promotion</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Promotions;
