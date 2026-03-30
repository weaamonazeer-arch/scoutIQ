import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Eye, EyeOff, UserPlus, Users, Building } from 'lucide-react';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: 'PLAYER',
    nickname: '',
    fullName: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    const result = await register({
      email: formData.email,
      password: formData.password,
      role: formData.role,
      nickname: formData.role === 'PLAYER' ? formData.nickname : undefined,
      fullName: formData.role === 'PLAYER' ? formData.fullName : undefined
    });
    
    if (result.success) {
      navigate(formData.role === 'CLUB' ? '/club/dashboard' : '/player/dashboard');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-text-main mb-2">
            <span className="text-text-main">SCOUT</span>
            <span className="text-accent-green">IQ</span>
          </h1>
          <p className="text-text-muted">Join the future of esports scouting</p>
        </div>

        <div className="bg-card-bg border border-border rounded-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-main mb-2">
                I want to join as
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'PLAYER' })}
                  className={`p-4 border rounded-lg transition-colors ${
                    formData.role === 'PLAYER'
                      ? 'border-accent-green bg-accent-green bg-opacity-10'
                      : 'border-border hover:border-accent-green'
                  }`}
                >
                  <Users className={`h-6 w-6 mx-auto mb-2 ${
                    formData.role === 'PLAYER' ? 'text-accent-green' : 'text-text-muted'
                  }`} />
                  <div className={`text-sm font-medium ${
                    formData.role === 'PLAYER' ? 'text-accent-green' : 'text-text-main'
                  }`}>
                    Player
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'CLUB' })}
                  className={`p-4 border rounded-lg transition-colors ${
                    formData.role === 'CLUB'
                      ? 'border-accent-green bg-accent-green bg-opacity-10'
                      : 'border-border hover:border-accent-green'
                  }`}
                >
                  <Building className={`h-6 w-6 mx-auto mb-2 ${
                    formData.role === 'CLUB' ? 'text-accent-green' : 'text-text-muted'
                  }`} />
                  <div className={`text-sm font-medium ${
                    formData.role === 'CLUB' ? 'text-accent-green' : 'text-text-main'
                  }`}>
                    Club/Scout
                  </div>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                placeholder="Enter your email"
                required
              />
            </div>

            {formData.role === 'PLAYER' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-text-main mb-2">
                    Nickname
                  </label>
                  <input
                    type="text"
                    name="nickname"
                    value={formData.nickname}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    placeholder="Your in-game nickname"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-main mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    placeholder="Your full name"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-text-main mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green pr-12"
                  placeholder="Create a password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-muted hover:text-accent-green"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                placeholder="Confirm your password"
                required
              />
            </div>

            {error && (
              <div className="bg-danger bg-opacity-10 border border-danger text-danger px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-accent-green text-background font-semibold rounded-lg hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-background"></div>
              ) : (
                <>
                  <UserPlus className="h-5 w-5 mr-2" />
                  Create Account
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-text-muted">
              Already have an account?{' '}
              <Link to="/login" className="text-accent-green hover:text-accent-green hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
