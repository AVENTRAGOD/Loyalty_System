import { Award, Shield, Star, Crown } from 'lucide-react';
import { useData } from '../context/DataContext';

const Tiers = () => {
  const { members } = useData();

  const getTierCount = (tierName) => members.filter(m => m.tier === tierName).length;

  return (
    <div className="tiers-container">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Membership Tiers</h1>
          <p className="page-description">Configure the requirements and benefits for each tier</p>
        </div>
      </div>

      <div className="rewards-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="card text-center" style={{ borderTop: '4px solid #d97706' }}>
          <div className="flex justify-center mb-4"><Award size={40} color="#d97706" /></div>
          <h2>Bronze</h2>
          <p className="text-muted mt-2">Entry Level</p>
          <h3 className="mt-4">0+ Points</h3>
          <p className="text-sm text-muted mt-4">{getTierCount('Bronze')} Members</p>
          <ul className="mt-6 text-left text-sm" style={{ listStylePosition: 'inside', lineHeight: '2' }}>
            <li>1x Points Earning</li>
            <li>Basic Rewards</li>
          </ul>
        </div>
        
        <div className="card text-center" style={{ borderTop: '4px solid #94a3b8' }}>
          <div className="flex justify-center mb-4"><Shield size={40} color="#94a3b8" /></div>
          <h2>Silver</h2>
          <p className="text-muted mt-2">Mid Level</p>
          <h3 className="mt-4">1,000+ Points</h3>
          <p className="text-sm text-muted mt-4">{getTierCount('Silver')} Members</p>
          <ul className="mt-6 text-left text-sm" style={{ listStylePosition: 'inside', lineHeight: '2' }}>
            <li>1.25x Points Earning</li>
            <li>Birthday Bonus</li>
          </ul>
        </div>

        <div className="card text-center" style={{ borderTop: '4px solid #eab308' }}>
          <div className="flex justify-center mb-4"><Star size={40} color="#eab308" /></div>
          <h2>Gold</h2>
          <p className="text-muted mt-2">Premium Level</p>
          <h3 className="mt-4">5,000+ Points</h3>
          <p className="text-sm text-muted mt-4">{getTierCount('Gold')} Members</p>
          <ul className="mt-6 text-left text-sm" style={{ listStylePosition: 'inside', lineHeight: '2' }}>
            <li>1.5x Points Earning</li>
            <li>Free Merchandise</li>
            <li>Priority Support</li>
          </ul>
        </div>

        <div className="card text-center" style={{ borderTop: '4px solid #64748b' }}>
          <div className="flex justify-center mb-4"><Crown size={40} color="#64748b" /></div>
          <h2>Platinum</h2>
          <p className="text-muted mt-2">VIP Level</p>
          <h3 className="mt-4">10,000+ Points</h3>
          <p className="text-sm text-muted mt-4">{getTierCount('Platinum')} Members</p>
          <ul className="mt-6 text-left text-sm" style={{ listStylePosition: 'inside', lineHeight: '2' }}>
            <li>2x Points Earning</li>
            <li>VIP Events Access</li>
            <li>Dedicated Manager</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Tiers;
