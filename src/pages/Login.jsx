import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Eye, EyeOff } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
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
                defaultValue="admin@company.com"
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
                  defaultValue="password123"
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

            <button type="submit" className="btn btn-primary login-btn">
              Sign in
            </button>
            
            <p className="demo-hint">Demo credentials: any email/password</p>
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
              <h4>$428K</h4>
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
