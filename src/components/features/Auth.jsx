import { useState, useEffect } from 'react';
import { LogIn, UserPlus, User, Key, Mail, RefreshCw } from 'lucide-react';
import { register } from '../../service/authService';
import useAuth from '../../hooks/useAuth';

const Auth = ({ onLogin }) => {
  const [view, setView] = useState('login'); // 'login' or 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'ADMIN'
  });

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError(null);
        setSuccess(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await register(formData);
      if (result.success) {
        setSuccess('Registration successful! Please login.');
        setView('login');
      } else {
        throw new Error(result.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await login(formData.username, formData.password);
      if (result.success) {
        onLogin(result.data.user);
      } else {
        throw new Error(result.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-forest-900 mb-3 tracking-tight">
          {view === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-forest-900/40 font-medium text-sm px-8">
          {view === 'login' 
            ? 'Sign in to access the ChaiCode React Explorer' 
            : 'Join the community and start building data interfaces'}
        </p>
      </div>

      <div className="card-freeapi shadow-freeapi-lg bg-beige-100/30">
        <form onSubmit={view === 'login' ? handleLogin : handleRegister} className="flex flex-col gap-5">
          {view === 'register' && (
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-forest-900/40 uppercase tracking-widest px-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-900/30" size={18} />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-beige-50 border border-forest-900/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-forest-500/30 transition-colors"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-forest-900/40 uppercase tracking-widest px-1">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-900/30" size={18} />
              <input
                type="text"
                name="username"
                required
                placeholder="johndoe"
                className="w-full bg-beige-50 border border-forest-900/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-forest-500/30 transition-colors"
                value={formData.username}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-forest-900/40 uppercase tracking-widest px-1">Password</label>
            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-900/30" size={18} />
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                className="w-full bg-beige-50 border border-forest-900/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-forest-500/30 transition-colors"
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-freeapi-primary mt-4 flex items-center justify-center gap-2"
          >
            {loading ? <RefreshCw size={18} className="animate-spin" /> : (view === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />)}
            {view === 'login' ? 'Sign In' : 'Register Now'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setView(view === 'login' ? 'register' : 'login')}
            className="text-xs font-bold text-forest-500 uppercase tracking-widest hover:text-forest-900 transition-colors"
          >
            {view === 'login' ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
          </button>
        </div>
      </div>

      <div className="mt-6 min-h-[40px]">
        {error && (
          <div className="p-3 bg-red-50 border border-red-500/20 text-red-600 rounded-xl text-xs font-medium text-center">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 bg-forest-50 border border-forest-500/20 text-forest-600 rounded-xl text-xs font-medium text-center">
            {success}
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
