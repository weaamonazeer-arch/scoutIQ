import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Upload, 
  TrendingUp, 
  Target, 
  Activity, 
  BarChart3,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import api from '../api/axios';

const PlayerDashboard = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProfile();
    fetchAnalytics();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/api/player/profile');
      setProfile(response.data);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/api/player/analytics');
      setAnalytics(response.data.analytics);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    }
  };

  const handleDemoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('demo', file);

    setUploading(true);
    try {
      await api.post('/api/demo/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      await fetchProfile();
      await fetchAnalytics();
      
      alert('Demo uploaded and processed successfully!');
    } catch (error) {
      alert('Failed to upload demo: ' + (error.response?.data?.error || 'Unknown error'));
    } finally {
      setUploading(false);
      e.target.value = '';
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
                <BarChart3 className="h-5 w-5" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/player/profile"
                className="flex items-center space-x-3 text-text-main hover:text-accent-green transition-colors"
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
                  <span className="text-text-main">Welcome, {profile?.player?.nickname || user.email}</span>
                </div>
              </div>
            </div>
          </header>

          <main className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-text-main mb-2">Player Dashboard</h1>
              <p className="text-text-muted">Track your performance and upload match demos</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-card-bg border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Target className="h-8 w-8 text-accent-green" />
                  <span className="text-2xl font-bold text-text-main">
                    {profile?.averageStats?.skillScore?.toFixed(1) || '0'}
                  </span>
                </div>
                <p className="text-text-muted">Skill Score</p>
              </div>

              <div className="bg-card-bg border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="h-8 w-8 text-info" />
                  <span className="text-2xl font-bold text-text-main">
                    {profile?.averageStats?.consistencyScore?.toFixed(1) || '0'}
                  </span>
                </div>
                <p className="text-text-muted">Consistency</p>
              </div>

              <div className="bg-card-bg border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="h-8 w-8 text-warning" />
                  <span className="text-2xl font-bold text-text-main">
                    {profile?.averageStats?.disciplineScore?.toFixed(1) || '0'}
                  </span>
                </div>
                <p className="text-text-muted">Discipline</p>
              </div>

              <div className="bg-card-bg border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <BarChart3 className="h-8 w-8 text-accent-green" />
                  <span className="text-2xl font-bold text-text-main">
                    {profile?.totalMatches || '0'}
                  </span>
                </div>
                <p className="text-text-muted">Total Matches</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-card-bg border border-border rounded-xl p-6">
                <h2 className="text-xl font-semibold text-text-main mb-4">Upload Demo</h2>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-muted mb-4">
                    Upload your CS2 demo file (.dem) to analyze your performance
                  </p>
                  <label className="cursor-pointer">
                    <span className="px-4 py-2 bg-accent-green text-background font-medium rounded-lg hover:bg-opacity-90 transition-colors inline-block">
                      {uploading ? 'Processing...' : 'Choose File'}
                    </span>
                    <input
                      type="file"
                      accept=".dem"
                      onChange={handleDemoUpload}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>
                </div>
              </div>

              <div className="bg-card-bg border border-border rounded-xl p-6">
                <h2 className="text-xl font-semibold text-text-main mb-4">Recent Performance</h2>
                <div className="space-y-3">
                  {profile?.matches?.slice(0, 5).map((match, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <div>
                        <p className="text-text-main font-medium">
                          K/D: {match.kills}/{match.deaths}
                        </p>
                        <p className="text-text-muted text-sm">
                          ADR: {match.adr.toFixed(1)} | HS: {match.headshotPercent.toFixed(1)}%
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-accent-green font-semibold">
                          {match.skillScore.toFixed(1)}
                        </p>
                        <p className="text-text-muted text-xs">
                          {new Date(match.matchDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-card-bg border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold text-text-main mb-4">Performance Trends</h2>
              <div className="h-64 flex items-center justify-center text-text-muted">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                  <p>Charts will be displayed here with Recharts integration</p>
                  <p className="text-sm">Showing last {analytics.length} matches</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default PlayerDashboard;
