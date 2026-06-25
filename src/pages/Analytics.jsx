import { LineChart as LineChartIcon } from 'lucide-react';

const Analytics = () => {
  return (
    <div className="analytics-container">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-description">Deep dive into customer retention and points economy</p>
        </div>
        <select className="input-field" style={{ width: '200px' }}>
          <option>Last 30 Days</option>
          <option>This Quarter</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="card" style={{ height: '60vh' }}>
        <div className="empty-state" style={{ height: '100%' }}>
          <div className="empty-icon"><LineChartIcon size={48} color="var(--text-light)" /></div>
          <h3>More data needed</h3>
          <p>Advanced analytics require at least 30 days of consistent transactional data to generate accurate forecasts.</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
