import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Search, 
  Filter, 
  Building, 
  LogOut, 
  Menu, 
  X,
  Star,
  TrendingUp,
  User,
  MapPin,
  Target
} from 'lucide-react';
import axios from 'axios';

const ClubDashboard = () => {
  const { user, logout } = useAuth();
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    minSkillScore: '',
    minConsistency: '',
    minADR: '',
    role: '',
    country: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  useEffect(() => {
    fetchPlayers();
  }, [search, filters, pagination.page]);

  const fetchPlayers = async () => {
    setLoading(true);
    try {
      const params = {
        search,
        page: pagination.page,
        ...Object.fromEntries(
          Object.entries(filters).filter(([_, value]) => value !== '')
        )
      };
      
      const response = await axios.get('/api/club/players', { params });
      setPlayers(response.data.players);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Failed to fetch players:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setPagination({ ...pagination, page: 1 });
  };

  const addToShortlist = async (playerId) => {
    try {
      await axios.post('/api/club/shortlist', { playerId });
      alert('Player added to shortlist!');
    } catch (error) {
      alert('Failed to add to shortlist: ' + (error.response?.data?.error || 'Unknown error'));
    }
  };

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
                to="/club/dashboard"
                className="flex items-center space-x-3 text-accent-green hover:text-accent-green transition-colors"
              >
                <Search className="h-5 w-5" />
                <span>Scouting</span>
              </Link>
              <Link
                to="/club/shortlist"
                className="flex items-center space-x-3 text-text-main hover:text-accent-green transition-colors"
              >
                <Star className="h-5 w-5" />
                <span>Shortlist</span>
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
                  <span className="text-text-main">Club Dashboard</span>
                </div>
              </div>
            </div>
          </header>

          <main className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-text-main mb-2">Player Scouting</h1>
              <p className="text-text-muted">Discover and evaluate talented players</p>
            </div>

            <div className="mb-6 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-muted" />
                    <input
                      type="text"
                      placeholder="Search by nickname, Steam ID, or country..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-card-bg border border-border rounded-lg text-text-main placeholder-text-muted focus:outline-none focus:border-accent-green"
                    />
                  </div>
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-4 py-3 bg-card-bg border border-border rounded-lg text-text-main hover:border-accent-green transition-colors flex items-center"
                >
                  <Filter className="h-5 w-5 mr-2" />
                  Filters
                </button>
              </div>

              {showFilters && (
                <div className="bg-card-bg border border-border rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">Min Skill Score</label>
                      <input
                        type="number"
                        placeholder="0"
                        value={filters.minSkillScore}
                        onChange={(e) => handleFilterChange('minSkillScore', e.target.value)}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-main focus:outline-none focus:border-accent-green"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">Min Consistency</label>
                      <input
                        type="number"
                        placeholder="0"
                        value={filters.minConsistency}
                        onChange={(e) => handleFilterChange('minConsistency', e.target.value)}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-main focus:outline-none focus:border-accent-green"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">Min ADR</label>
                      <input
                        type="number"
                        placeholder="0"
                        value={filters.minADR}
                        onChange={(e) => handleFilterChange('minADR', e.target.value)}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-main focus:outline-none focus:border-accent-green"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">Role</label>
                      <select
                        value={filters.role}
                        onChange={(e) => handleFilterChange('role', e.target.value)}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-main focus:outline-none focus:border-accent-green"
                      >
                        <option value="">All Roles</option>
                        <option value="Entry">Entry</option>
                        <option value="Support">Support</option>
                        <option value="AWPer">AWPer</option>
                        <option value="IGL">IGL</option>
                        <option value="Lurker">Lurker</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">Country</label>
                      <input
                        type="text"
                        placeholder="Country"
                        value={filters.country}
                        onChange={(e) => handleFilterChange('country', e.target.value)}
                        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-main focus:outline-none focus:border-accent-green"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="text-text-main">Loading players...</div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                  {players.map((player) => (
                    <div key={player.id} className="bg-card-bg border border-border rounded-xl p-6 hover:border-accent-green transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-text-main">{player.nickname}</h3>
                          <div className="flex items-center text-text-muted text-sm mt-1">
                            <MapPin className="h-4 w-4 mr-1" />
                            {player.country}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-accent-green">
                            {player.avgStats.skillScore.toFixed(1)}
                          </div>
                          <div className="text-xs text-text-muted">Skill Score</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-text-muted">Consistency</p>
                          <p className="text-sm font-medium text-text-main">
                            {player.avgStats.consistencyScore.toFixed(1)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-text-muted">Discipline</p>
                          <p className="text-sm font-medium text-text-main">
                            {player.avgStats.disciplineScore.toFixed(1)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-text-muted">ADR</p>
                          <p className="text-sm font-medium text-text-main">
                            {player.avgStats.adr.toFixed(1)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-text-muted">K/D Ratio</p>
                          <p className="text-sm font-medium text-text-main">
                            {player.avgStats.kdRatio.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-text-muted">
                          <Target className="h-4 w-4 mr-1" />
                          {player.role}
                        </div>
                        <div className="flex space-x-2">
                          <Link
                            to={`/club/player/${player.id}`}
                            className="px-3 py-1 text-sm bg-primary-navy text-text-main rounded hover:bg-opacity-80 transition-colors"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => addToShortlist(player.id)}
                            className="px-3 py-1 text-sm bg-accent-green text-background rounded hover:bg-opacity-90 transition-colors"
                          >
                            <Star className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {pagination.pages > 1 && (
                  <div className="flex justify-center space-x-2">
                    <button
                      onClick={() => setPagination({ ...pagination, page: Math.max(1, pagination.page - 1) })}
                      disabled={pagination.page === 1}
                      className="px-4 py-2 bg-card-bg border border-border rounded-lg text-text-main hover:border-accent-green disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <span className="px-4 py-2 text-text-main">
                      Page {pagination.page} of {pagination.pages}
                    </span>
                    <button
                      onClick={() => setPagination({ ...pagination, page: Math.min(pagination.pages, pagination.page + 1) })}
                      disabled={pagination.page === pagination.pages}
                      className="px-4 py-2 bg-card-bg border border-border rounded-lg text-text-main hover:border-accent-green disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ClubDashboard;
