import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '../supabaseClient';
import './Login.css';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('admins')
        .select('*')
        .eq('email', email)
        .eq('password', password);
        
      if (error) throw error;
      
      if (data && data.length > 0) {
        toast.success('Logged in successfully!');
        navigate('/dashboard');
      } else {
        toast.error('Invalid email or password');
      }
    } catch (err) {
      console.error('Login error:', err);
      toast.error('An error occurred while connecting to the database');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form-section">
        <div className="login-header">
          <div className="login-logo">
            <Award size={28} color="white" />
          </div>
          <h1>LoyaltyHub</h1>
          <p className="subtitle">Sign in to your account to continue</p>
        </div>

        <div className="login-card">
          <h2>Welcome back</h2>
          <p>Enter your credentials to access your dashboard</p>

          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <label className="input-label">Email</label>
              <input 
                type="email" 
                className="input-field" 
                placeholder="you@company.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            
            <div className="input-group">
              <label className="input-label">Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="input-field" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password">Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>

      <div className="login-illustration-section">
        <div className="illustration-card">
          <div className="illustration-badge">
            <span>✨</span> Modern Loyalty Management
          </div>
          <h2>Build lasting customer relationships</h2>
          <p>
            Manage memberships, rewards, and customer engagement all in one powerful platform. 
            Perfect for gyms, cafes, salons, and retail stores.
          </p>
          
          <div className="illustration-stats">
            <div className="stat">
              <h4>2,711+</h4>
              <span>Active Members</span>
            </div>
            <div className="stat">
              <h4>93.5%</h4>
              <span>Retention Rate</span>
            </div>
            <div className="stat">
              <h4>Rs. 428K</h4>
              <span>Monthly Revenue</span>
            </div>
            <div className="stat">
              <h4>1,247</h4>
              <span>Rewards Redeemed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
