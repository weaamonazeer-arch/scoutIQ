import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { User, LogOut, Menu, X, Save, Upload } from 'lucide-react';
import axios from 'axios';

const PlayerProfile = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState({
    nickname: '',
    fullName: '',
    age: '',
    nationality: '',
    country: '',
    city: '',
    role: '',
    steamId: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/player/profile');
      const player = response.data.player;
      setProfile({
        nickname: player.nickname || '',
        fullName: player.fullName || '',
        age: player.age || '',
        nationality: player.nationality || '',
        country: player.country || '',
        city: player.city || '',
        role: player.role || '',
        steamId: player.steamId || ''
      });
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      await axios.put('/api/player/profile', profile);
      alert('Profile updated successfully!');
    } catch (error) {
      alert('Failed to update profile: ' + (error.response?.data?.error || 'Unknown error'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-text-main">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-card-bg border-r border-border transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
          <div className="flex items-center justify-between h-16 px-6 border-b border-border">
            <h2 className="text-xl font-bold text-accent-green">SCOUT<span className="text-text-main">IQ</span></h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-text-muted hover:text-text-main"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <nav className="p-6">
            <div className="space-y-4">
              <Link
                to="/player/dashboard"
                className="flex items-center space-x-3 text-text-main hover:text-accent-green transition-colors"
              >
                <Upload className="h-5 w-5" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/player/profile"
                className="flex items-center space-x-3 text-accent-green hover:text-accent-green transition-colors"
              >
                <User className="h-5 w-5" />
                <span>Profile</span>
              </Link>
              <button
                onClick={logout}
                className="flex items-center space-x-3 text-text-main hover:text-accent-green transition-colors w-full"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </nav>
        </div>

        <div className="flex-1 lg:ml-0">
          <header className="bg-card-bg border-b border-border">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden text-text-muted hover:text-text-main"
                >
                  <Menu className="h-5 w-5" />
                </button>
                
                <div className="flex items-center space-x-4">
                  <span className="text-text-main">Player Profile</span>
                </div>
              </div>
            </div>
          </header>

          <main className="p-6">
            <div className="max-w-2xl mx-auto">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-text-main mb-2">Edit Profile</h1>
                <p className="text-text-muted">Update your player information</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      Nickname *
                    </label>
                    <input
                      type="text"
                      name="nickname"
                      value={profile.nickname}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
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
                      value={profile.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={profile.age}
                      onChange={handleChange}
                      min="12"
                      max="50"
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      Nationality
                    </label>
                    <input
                      type="text"
                      name="nationality"
                      value={profile.nationality}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      Country
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={profile.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={profile.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      Preferred Role
                    </label>
                    <select
                      name="role"
                      value={profile.role}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main focus:outline-none focus:border-accent-green"
                    >
                      <option value="">Select Role</option>
                      <option value="Entry">Entry</option>
                      <option value="Support">Support</option>
                      <option value="AWPer">AWPer</option>
                      <option value="IGL">IGL</option>
                      <option value="Lurker">Lurker</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      Steam ID
                    </label>
                    <input
                      type="text"
                      name="steamId"
                      value={profile.steamId}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-3 bg-accent-green text-background font-semibold rounded-lg hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {saving ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-background"></div>
                  ) : (
                    <>
                      <Save className="h-5 w-5 mr-2" />
                      Save Changes
                    </>
                  )}
                </button>
              </form>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default PlayerProfile;
