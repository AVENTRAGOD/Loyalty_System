import { Megaphone, Plus } from 'lucide-react';

const Promotions = () => {
  return (
    <div className="promotions-container">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Promotions</h1>
          <p className="page-description">Manage marketing campaigns and point multipliers</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> Create Promotion
        </button>
      </div>

      <div className="card">
        <div className="empty-state">
          <div className="empty-icon"><Megaphone size={48} color="var(--text-light)" /></div>
          <h3>No active promotions</h3>
          <p>Boost engagement by setting up double-points weekends or holiday specials.</p>
          <button className="btn btn-secondary mt-4">
            View Promotion Templates
          </button>
        </div>
      </div>
    </div>
  );
};

export default Promotions;
