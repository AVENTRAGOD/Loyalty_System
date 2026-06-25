import { Save } from 'lucide-react';

const Settings = () => {
  return (
    <div className="settings-container">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-description">Manage your account and platform preferences</p>
      </div>

      <div className="flex gap-6" style={{ alignItems: 'flex-start' }}>
        <div className="card" style={{ width: '250px', padding: '16px 0' }}>
          <ul className="settings-nav" style={{ listStyle: 'none' }}>
            <li style={{ padding: '12px 24px', backgroundColor: 'var(--bg-surface-hover)', borderRight: '3px solid var(--primary)', fontWeight: '500', color: 'var(--primary)' }}>Business Profile</li>
            <li style={{ padding: '12px 24px', cursor: 'pointer' }} className="text-muted hover:text-main">Billing & Plans</li>
            <li style={{ padding: '12px 24px', cursor: 'pointer' }} className="text-muted hover:text-main">Integrations</li>
            <li style={{ padding: '12px 24px', cursor: 'pointer' }} className="text-muted hover:text-main">Security</li>
          </ul>
        </div>

        <div className="card" style={{ flex: 1 }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Business Profile</h2>
          
          <form onSubmit={e => e.preventDefault()}>
            <div className="flex gap-4">
              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label">Business Name</label>
                <input type="text" className="input-field" defaultValue="Auram Studio" />
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label">Contact Email</label>
                <input type="email" className="input-field" defaultValue="admin@auramstudio.com" />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Website URL</label>
              <input type="url" className="input-field" defaultValue="https://auramstudio.com" />
            </div>

            <div className="input-group">
              <label className="input-label">Brand Color (Hex)</label>
              <div className="flex items-center gap-2">
                <input type="color" className="input-field" style={{ width: '60px', padding: '4px' }} defaultValue="#4f46e5" />
                <input type="text" className="input-field" defaultValue="#4f46e5" style={{ flex: 1 }} />
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '32px 0' }} />
            
            <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>Currency & Region</h3>
            <div className="flex gap-4">
              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label">Currency</label>
                <select className="input-field">
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                </select>
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label">Timezone</label>
                <select className="input-field">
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
      </div>
    </div>
  );
};

export default Settings;
