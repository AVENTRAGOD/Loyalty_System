import { useState } from 'react';
import { Search, Filter, Plus, Eye, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';
import './Members.css';

const Members = () => {
  const { members, addMember } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    addMember(formData);
    toast.success('Member added successfully');
    setIsModalOpen(false);
    setFormData({ name: '', email: '', phone: '' });
  };

  return (
    <div className="members-container">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Member List</h1>
          <p className="page-description">Showing {members.length} members</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Add Member
        </button>
      </div>

      <div className="card members-card">
        <div className="members-toolbar">
          <div className="search-container toolbar-search">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, email, or ID..." 
              className="search-input"
            />
          </div>
          <button className="btn btn-secondary">
            <Filter size={18} /> Filters
          </button>
        </div>

        {members.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><Eye size={48} color="var(--text-light)" /></div>
            <h3>No members yet</h3>
            <p>Get started by adding your first loyalty member.</p>
            <button className="btn btn-primary mt-4" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} /> Add Member
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="members-table">
              <thead>
                <tr>
                  <th>Member ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Tier</th>
                  <th>Points</th>
                  <th>Join Date</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.id}>
                    <td className="font-medium">{member.id}</td>
                    <td>
                      <div className="member-name-full">
                        <span className="name">{member.name}</span>
                        <span className="email">{member.email}</span>
                      </div>
                    </td>
                    <td className="text-muted">{member.phone}</td>
                    <td>
                      <span className={`tier-badge tier-${member.tier.toLowerCase()}`}>{member.tier}</span>
                    </td>
                    <td className="font-medium">{member.points}</td>
                    <td className="text-muted">{member.joinDate}</td>
                    <td>
                      <span className={`badge badge-${member.status === 'Active' ? 'primary' : 'danger'}`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="text-right">
                      <button className="action-btn" title="View Profile">
                        <Eye size={18} /> View
                      </button>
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
              <h2>Add New Member</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input 
                  type="text" 
                  className="input-field" 
                  required 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input 
                  type="email" 
                  className="input-field" 
                  required 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Phone Number</label>
                <input 
                  type="tel" 
                  className="input-field" 
                  required 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Member</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Members;
