import { useState, useEffect } from 'react';
import { Save, CreditCard, Shield, Eye, EyeOff } from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';

const Settings = () => {
  const { settings, updateSettings, members, transactions } = useData();
  const [activeTab, setActiveTab] = useState('business');
  
  // Password visibility state
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Metrics calculations
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const newMembersCount = members.filter(m => {
    const date = new Date(m.join_date || m.joinDate);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  }).length;

  const monthlyPointsUsage = transactions.filter(t => {
    const date = new Date(t.transaction_date || t.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear && t.type === 'redemption';
  }).reduce((sum, t) => sum + Math.abs(parseInt(t.points) || 0), 0);

  const monthlyIncomePoints = transactions.filter(t => {
    const date = new Date(t.transaction_date || t.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear && t.type === 'purchase';
  }).reduce((sum, t) => sum + Math.abs(parseInt(t.points) || 0), 0);
  
  const monthlyIncome = monthlyIncomePoints * 100; // Assuming 1 point = Rs. 100 spent

  const [formData, setFormData] = useState({
    business_name: '',
    contact_email: '',
    website_url: '',
    brand_color: '#4f46e5',
    currency: 'LKR (Rs)',
    timezone: 'UTC+05:30 (Sri Lanka Time)'
  });

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading('Saving settings...');
    const result = await updateSettings(formData);
    
    if (result) {
      toast.success('Settings saved successfully', { id: loadingToast });
    } else {
      toast.error('Failed to save settings. Is your table set up?', { id: loadingToast });
    }
  };

  const navItemStyle = (tab) => ({
    padding: '12px 24px',
    cursor: 'pointer',
    backgroundColor: activeTab === tab ? 'var(--bg-surface-hover)' : 'transparent',
    borderRight: activeTab === tab ? '3px solid var(--primary)' : '3px solid transparent',
    fontWeight: activeTab === tab ? '500' : '400',
    color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)'
  });

  return (
    <div className="settings-container">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-description">Manage your account and platform preferences</p>
      </div>

      <div className="flex gap-6" style={{ alignItems: 'flex-start' }}>
        <div className="card" style={{ width: '250px', padding: '16px 0' }}>
          <ul className="settings-nav" style={{ listStyle: 'none' }}>
            <li style={navItemStyle('business')} onClick={() => setActiveTab('business')}>Business Profile</li>
            <li style={navItemStyle('billing')} onClick={() => setActiveTab('billing')}>Overview Metrics</li>
            <li style={navItemStyle('security')} onClick={() => setActiveTab('security')}>Security</li>
          </ul>
        </div>

        <div className="card" style={{ flex: 1, minHeight: '500px' }}>
          {activeTab === 'business' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Business Profile</h2>
              <form onSubmit={handleSubmit}>
                <div className="flex gap-4">
                  <div className="input-group" style={{ flex: 1 }}>
                    <label className="input-label">Business Name</label>
                    <input type="text" className="input-field" value={formData.business_name || ''} onChange={e => setFormData({...formData, business_name: e.target.value})} required />
                  </div>
                  <div className="input-group" style={{ flex: 1 }}>
                    <label className="input-label">Contact Email</label>
                    <input type="email" className="input-field" value={formData.contact_email || ''} onChange={e => setFormData({...formData, contact_email: e.target.value})} required />
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">Website URL</label>
                  <input type="url" className="input-field" value={formData.website_url || ''} onChange={e => setFormData({...formData, website_url: e.target.value})} />
                </div>

                <div className="input-group">
                  <label className="input-label">Brand Color (Hex)</label>
                  <div className="flex items-center gap-2">
                    <input type="color" className="input-field" style={{ width: '60px', padding: '4px' }} value={formData.brand_color || '#4f46e5'} onChange={e => setFormData({...formData, brand_color: e.target.value})} />
                    <input type="text" className="input-field" value={formData.brand_color || '#4f46e5'} onChange={e => setFormData({...formData, brand_color: e.target.value})} style={{ flex: 1 }} />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Changing this will immediately update your dashboard's primary color theme.</span>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '32px 0' }} />
                
                <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>Currency & Region</h3>
                <div className="flex gap-4">
                  <div className="input-group" style={{ flex: 1 }}>
                    <label className="input-label">Currency</label>
                    <select className="input-field" value={formData.currency || 'LKR (Rs)'} onChange={e => setFormData({...formData, currency: e.target.value})}>
                      <option>LKR (Rs)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                    </select>
                  </div>
                  <div className="input-group" style={{ flex: 1 }}>
                    <label className="input-label">Timezone</label>
                    <select className="input-field" value={formData.timezone || 'UTC+05:30 (Sri Lanka Time)'} onChange={e => setFormData({...formData, timezone: e.target.value})}>
                      <option>UTC+05:30 (Sri Lanka Time)</option>
                      <option>UTC (Coordinated Universal Time)</option>
                      <option>EST (Eastern Standard Time)</option>
                      <option>PST (Pacific Standard Time)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end mt-8">
                  <button type="submit" className="btn btn-primary">
                    <Save size={18} /> Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'billing' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Overview Metrics</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                <div className="card" style={{ padding: '20px', boxShadow: 'none' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Active Members</p>
                  <h3 style={{ fontSize: '1.5rem', marginTop: '8px' }}>{members.length}</h3>
                </div>
                
                <div className="card" style={{ padding: '20px', boxShadow: 'none' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>New Members This Month</p>
                  <h3 style={{ fontSize: '1.5rem', marginTop: '8px', color: 'var(--success)' }}>+{newMembersCount}</h3>
                </div>
                
                <div className="card" style={{ padding: '20px', boxShadow: 'none' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Monthly Point Usage</p>
                  <h3 style={{ fontSize: '1.5rem', marginTop: '8px', color: 'var(--danger)' }}>{monthlyPointsUsage.toLocaleString()} pts</h3>
                </div>
                
                <div className="card" style={{ padding: '20px', boxShadow: 'none' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Est. Monthly Income</p>
                  <h3 style={{ fontSize: '1.5rem', marginTop: '8px', color: 'var(--primary)' }}>Rs. {monthlyIncome.toLocaleString()}</h3>
                </div>
              </div>
              
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>* Income is estimated based on 1 point issued per 100 Rs spent.</p>
            </div>
          )}

          {activeTab === 'security' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Security</h2>
              
              <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '24px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>Change Password</h3>
                
                <div className="input-group">
                  <label className="input-label">Current Password</label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <input 
                      type={showCurrentPassword ? 'text' : 'password'} 
                      className="input-field" 
                      placeholder="••••••••" 
                      style={{ width: '100%', paddingRight: '40px' }}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      style={{ position: 'absolute', right: '12px', color: 'var(--text-muted)' }}
                    >
                      {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <div className="input-group">
                  <label className="input-label">New Password</label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <input 
                      type={showNewPassword ? 'text' : 'password'} 
                      className="input-field" 
                      placeholder="••••••••" 
                      style={{ width: '100%', paddingRight: '40px' }}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      style={{ position: 'absolute', right: '12px', color: 'var(--text-muted)' }}
                    >
                      {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <button className="btn btn-secondary mt-2" onClick={() => toast.success('Password updated')}>Update Password</button>
              </div>

              <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>Two-Factor Authentication (2FA)</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Add an extra layer of security to your account.</p>
                </div>
                <button className="btn btn-primary" onClick={() => toast.info('Check your email for the 2FA setup link.')}>
                  <Shield size={18} /> Enable 2FA
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
