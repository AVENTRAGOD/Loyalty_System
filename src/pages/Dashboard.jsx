import { 
  Users, 
  UserCheck, 
  Coins, 
  Gift, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  LineChart as LineChartIcon,
  Package
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { useData } from '../context/DataContext';
import './Dashboard.css';

const COLORS = ['#d97706', '#94a3b8', '#eab308', '#64748b']; // Bronze, Silver, Gold, Platinum

const StatCard = ({ title, value, icon, trend, trendValue }) => (
  <div className="card stat-card">
    <div className="stat-header">
      <h3 className="stat-title">{title}</h3>
      <div className="stat-icon">{icon}</div>
    </div>
    <div className="stat-value">{value}</div>
    <div className={`stat-trend ${trend === 'up' ? 'text-success' : trend === 'neutral' ? 'text-muted' : 'text-danger'}`}>
      {trend === 'up' ? <TrendingUp size={16} /> : trend === 'down' ? <TrendingDown size={16} /> : null}
      <span>{trendValue}</span>
    </div>
  </div>
);

const EmptyChartState = ({ message }) => (
  <div className="empty-state" style={{ padding: '40px', height: '100%' }}>
    <div className="empty-icon"><LineChartIcon size={32} color="var(--border)" /></div>
    <p style={{ marginTop: '12px', color: 'var(--text-muted)' }}>{message}</p>
  </div>
);

const Dashboard = () => {
  const { members, transactions, rewards } = useData();

  // Dynamic KPI Calculations
  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.status === 'Active').length;
  
  const pointsIssued = transactions
    .filter(t => t.type === 'purchase' || t.type === 'bonus')
    .reduce((acc, curr) => acc + Number(curr.points.replace('+', '')), 0);
    
  const rewardsRedeemed = transactions.filter(t => t.type === 'redemption').length;
  
  // Calculate Tier Distribution Data
  const tierCounts = members.reduce((acc, member) => {
    acc[member.tier] = (acc[member.tier] || 0) + 1;
    return acc;
  }, {});
  
  const tierData = [
    { name: 'Bronze', value: tierCounts['Bronze'] || 0 },
    { name: 'Silver', value: tierCounts['Silver'] || 0 },
    { name: 'Gold', value: tierCounts['Gold'] || 0 },
    { name: 'Platinum', value: tierCounts['Platinum'] || 0 },
  ].filter(t => t.value > 0);

  // Growth Data (Group by Month)
  const currentMonth = new Date().toLocaleString('default', { month: 'short' });
  const growthData = totalMembers > 0 ? [
    { name: 'Prev', members: 0 },
    { name: currentMonth, members: totalMembers }
  ] : [];

  // Recent Members (Top 5)
  const recentMembers = [...members].reverse().slice(0, 5);
  
  // Recent Transactions (Top 5)
  const recentTransactions = [...transactions].reverse().slice(0, 5);

  return (
    <div className="dashboard-container">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-description">Welcome back! Here's what's happening with your loyalty program.</p>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Total Members" 
          value={totalMembers.toLocaleString()} 
          icon={<Users size={20} color="var(--primary)" />} 
          trend={totalMembers > 0 ? "up" : "neutral"} 
          trendValue={totalMembers > 0 ? "+100% all time" : "No data"} 
        />
        <StatCard 
          title="Active Members" 
          value={activeMembers.toLocaleString()} 
          icon={<UserCheck size={20} color="var(--secondary)" />} 
          trend={activeMembers > 0 ? "up" : "neutral"}
          trendValue={activeMembers > 0 ? "Currently active" : "No data"} 
        />
        <StatCard 
          title="Points Issued" 
          value={pointsIssued.toLocaleString()} 
          icon={<Coins size={20} color="var(--accent)" />} 
          trend={pointsIssued > 0 ? "up" : "neutral"}
          trendValue="All time" 
        />
        <StatCard 
          title="Rewards Redeemed" 
          value={rewardsRedeemed.toLocaleString()} 
          icon={<Gift size={20} color="var(--warning)" />} 
          trend={rewardsRedeemed > 0 ? "up" : "neutral"}
          trendValue="All time" 
        />
        <StatCard 
          title="Total Rewards Built" 
          value={rewards.length} 
          icon={<Package size={20} color="var(--success)" />} 
          trend="neutral"
          trendValue="Available in catalog" 
        />
      </div>

      <div className="charts-grid-main">
        <div className="card chart-card">
          <div className="chart-header">
            <h3>Membership Growth</h3>
            <p>Total members over time</p>
          </div>
          <div className="chart-body">
            {totalMembers === 0 ? (
              <EmptyChartState message="Add members to see growth data" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--text-muted)'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-muted)'}} />
                  <Tooltip contentStyle={{borderRadius: '8px', border: '1px solid var(--border)'}} />
                  <Line type="monotone" dataKey="members" stroke="var(--primary)" strokeWidth={3} dot={{r: 4, fill: 'var(--primary)'}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="card chart-card">
          <div className="chart-header">
            <h3>Membership Tier Distribution</h3>
            <p>Current member distribution across tiers</p>
          </div>
          <div className="chart-body pie-chart-container">
            {totalMembers === 0 ? (
              <EmptyChartState message="Add members to see tier distribution" />
            ) : (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={tierData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {tierData.map((entry, index) => {
                        const colors = {'Bronze': '#d97706', 'Silver': '#94a3b8', 'Gold': '#eab308', 'Platinum': '#64748b'};
                        return <Cell key={`cell-${index}`} fill={colors[entry.name]} />;
                      })}
                    </Pie>
                    <Tooltip contentStyle={{borderRadius: '8px', border: '1px solid var(--border)'}} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pie-legend">
                  {tierData.map((entry) => {
                    const colors = {'Bronze': '#d97706', 'Silver': '#94a3b8', 'Gold': '#eab308', 'Platinum': '#64748b'};
                    return (
                      <div key={entry.name} className="legend-item">
                        <span className="legend-color" style={{backgroundColor: colors[entry.name]}}></span>
                        <span className="legend-label">{entry.name}</span>
                        <span className="legend-value">{entry.value}</span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="tables-grid">
        <div className="card table-card">
          <div className="chart-header">
            <h3>Recent Members</h3>
            <p>Latest member registrations</p>
          </div>
          <div className="table-container">
            {recentMembers.length === 0 ? (
              <EmptyChartState message="No members registered yet." />
            ) : (
              <table className="dashboard-table">
                <tbody>
                  {recentMembers.map((member, i) => (
                    <tr key={i}>
                      <td>
                        <div className="member-info-compact">
                          <div className="member-avatar-compact">{member.name.substring(0, 2).toUpperCase()}</div>
                          <div>
                            <div className="member-name-compact">{member.name}</div>
                            <div className="member-email-compact">{member.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-right">
                        <span className={`tier-badge tier-${member.tier.toLowerCase()}`}>{member.tier}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="card table-card">
          <div className="chart-header">
            <h3>Recent Transactions</h3>
            <p>Latest member activities</p>
          </div>
          <div className="table-container">
            {recentTransactions.length === 0 ? (
              <EmptyChartState message="No recent transactions." />
            ) : (
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Type</th>
                    <th className="text-right">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((tx, i) => (
                    <tr key={i}>
                      <td className="font-medium">{tx.member}</td>
                      <td>
                        <span className={`badge badge-${tx.type === 'purchase' ? 'primary' : tx.type === 'redemption' ? 'danger' : 'success'}`}>
                          {tx.type}
                        </span>
                      </td>
                      <td className={`text-right font-medium ${tx.points.toString().startsWith('+') ? 'text-success' : 'text-danger'}`}>
                        {tx.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
