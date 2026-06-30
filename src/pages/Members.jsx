import { useState } from 'react';
import { Search, Filter, Plus, Eye, X, Edit2, Trash2, Save } from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';
import './Members.css';

const Members = () => {
  const { members, addMember, updateMember, deleteMember } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  // View/Edit Modal State
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addMember(formData);
    toast.success('Member added successfully');
    setIsModalOpen(false);
    setFormData({ name: '', email: '', phone: '' });
  };

  const openViewModal = (member) => {
    setSelectedMember(member);
    setEditFormData(member);
    setIsEditMode(false);
    setIsViewModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updated = await updateMember(selectedMember.id, {
      name: editFormData.name,
      email: editFormData.email,
      phone: editFormData.phone,
      tier: editFormData.tier,
      status: editFormData.status,
      points: Number(editFormData.points)
    });
    
    if (updated) {
      toast.success('Member updated successfully');
      setSelectedMember(updated);
      setIsEditMode(false);
    } else {
      toast.error('Failed to update member');
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${selectedMember.name}? This action cannot be undone.`)) {
      const success = await deleteMember(selectedMember.id);
      if (success) {
        toast.success('Member deleted');
        setIsViewModalOpen(false);
      } else {
        toast.error('Failed to delete member');
      }
    }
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
                    <td className="font-medium">{member.member_code || 'N/A'}</td>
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
                      <button className="action-btn" title="View Profile" onClick={() => openViewModal(member)}>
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

      {/* Add New Member Modal */}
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
                  placeholder="+94 7X XXX XXXX"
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

      {/* View/Edit Member Modal */}
      {isViewModalOpen && selectedMember && (
        <div className="modal-overlay">
          <div className="modal-card" style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h2>{isEditMode ? 'Edit Member Details' : 'Member Profile'}</h2>
              <button className="close-btn" onClick={() => setIsViewModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleUpdate} className="modal-form">
              <div className="flex gap-4 mb-4">
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Member Code</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={selectedMember.member_code || 'N/A'}
                    disabled
                  />
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Join Date</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={selectedMember.joinDate}
                    disabled
                  />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input 
                  type="text" 
                  className="input-field" 
                  required 
                  value={editFormData.name}
                  onChange={e => setEditFormData({...editFormData, name: e.target.value})}
                  disabled={!isEditMode}
                />
              </div>
              
              <div className="flex gap-4">
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Email Address</label>
                  <input 
                    type="email" 
                    className="input-field" 
                    required 
                    value={editFormData.email}
                    onChange={e => setEditFormData({...editFormData, email: e.target.value})}
                    disabled={!isEditMode}
                  />
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Phone Number</label>
                  <input 
                    type="tel" 
                    className="input-field" 
                    required 
                    value={editFormData.phone}
                    onChange={e => setEditFormData({...editFormData, phone: e.target.value})}
                    disabled={!isEditMode}
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Tier</label>
                  <select 
                    className="input-field"
                    value={editFormData.tier}
                    onChange={e => setEditFormData({...editFormData, tier: e.target.value})}
                    disabled={!isEditMode}
                  >
                    <option>Bronze</option>
                    <option>Silver</option>
                    <option>Gold</option>
                    <option>Platinum</option>
                  </select>
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Points</label>
                  <input 
                    type="number" 
                    className="input-field" 
                    required 
                    value={editFormData.points}
                    onChange={e => setEditFormData({...editFormData, points: e.target.value})}
                    disabled={!isEditMode}
                  />
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label className="input-label">Status</label>
                  <select 
                    className="input-field"
                    value={editFormData.status}
                    onChange={e => setEditFormData({...editFormData, status: e.target.value})}
                    disabled={!isEditMode}
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions flex justify-between items-center mt-6">
                <div>
                  {isEditMode ? (
                    <button type="button" className="btn btn-secondary text-danger" onClick={handleDelete}>
                      <Trash2 size={16} className="mr-2" /> Delete Member
                    </button>
                  ) : (
                    <button type="button" className="btn btn-secondary" onClick={() => setIsEditMode(true)}>
                      <Edit2 size={16} className="mr-2" /> Edit Profile
                    </button>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <button type="button" className="btn btn-secondary" onClick={() => setIsViewModalOpen(false)}>
                    Close
                  </button>
                  {isEditMode && (
                    <button type="submit" className="btn btn-primary">
                      <Save size={16} className="mr-2" /> Save Changes
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Members;
