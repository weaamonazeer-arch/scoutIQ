import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  ArrowLeft, 
  Star, 
  Download, 
  FileText, 
  TrendingUp, 
  Target,
  Activity,
  BarChart3,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import axios from 'axios';

const PlayerReport = () => {
  const { user, logout } = useAuth();
  const { id } = useParams();
  const [playerData, setPlayerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchPlayerReport();
  }, [id]);

  const fetchPlayerReport = async () => {
    try {
      const response = await axios.get(`/api/club/player/${id}`);
      setPlayerData(response.data);
    } catch (error) {
      console.error('Failed to fetch player report:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToShortlist = async () => {
    try {
      await axios.post('/api/club/shortlist', { playerId: id });
      alert('Player added to shortlist!');
    } catch (error) {
      alert('Failed to add to shortlist: ' + (error.response?.data?.error || 'Unknown error'));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-text-main">Loading player report...</div>
      </div>
    );
  }

  if (!playerData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-text-main">Player not found</div>
      </div>
    );
  }

  const { player, stats, recentMatches } = playerData;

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
                className="flex items-center space-x-3 text-text-main hover:text-accent-green transition-colors"
              >
                <Target className="h-5 w-5" />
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
                <div className="flex items-center space-x-4">
                  <Link to="/club/dashboard" className="text-text-muted hover:text-text-main">
                    <ArrowLeft className="h-5 w-5" />
                  </Link>
                  <span className="text-text-main">Player Report</span>
                </div>
              </div>
            </div>
          </header>

          <main className="p-6">
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-text-main mb-2">{player.nickname}</h1>
                  <p className="text-text-muted">{player.fullName} • {player.country} • {player.role}</p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={addToShortlist}
                    className="px-4 py-2 bg-accent-green text-background font-medium rounded-lg hover:bg-opacity-90 transition-colors flex items-center"
                  >
                    <Star className="h-4 w-4 mr-2" />
                    Add to Shortlist
                  </button>
                  <button className="px-4 py-2 bg-card-bg border border-border text-text-main rounded-lg hover:border-accent-green transition-colors flex items-center">
                    <FileText className="h-4 w-4 mr-2" />
                    Export PDF
                  </button>
                  <button className="px-4 py-2 bg-card-bg border border-border text-text-main rounded-lg hover:border-accent-green transition-colors flex items-center">
                    <Download className="h-4 w-4 mr-2" />
                    Download CSV
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-card-bg border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Target className="h-8 w-8 text-accent-green" />
                  <span className="text-2xl font-bold text-text-main">
                    {stats.averages.skillScore?.toFixed(1) || '0'}
                  </span>
                </div>
                <p className="text-text-muted">Skill Score</p>
              </div>

              <div className="bg-card-bg border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="h-8 w-8 text-info" />
                  <span className="text-2xl font-bold text-text-main">
                    {stats.averages.consistencyScore?.toFixed(1) || '0'}
                  </span>
                </div>
                <p className="text-text-muted">Consistency</p>
              </div>

              <div className="bg-card-bg border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="h-8 w-8 text-warning" />
                  <span className="text-2xl font-bold text-text-main">
                    {stats.averages.disciplineScore?.toFixed(1) || '0'}
                  </span>
                </div>
                <p className="text-text-muted">Discipline</p>
              </div>

              <div className="bg-card-bg border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <BarChart3 className="h-8 w-8 text-accent-green" />
                  <span className="text-2xl font-bold text-text-main">
                    {stats.totalMatches || '0'}
                  </span>
                </div>
                <p className="text-text-muted">Total Matches</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-card-bg border border-border rounded-xl p-6">
                <h2 className="text-xl font-semibold text-text-main mb-4">Performance Metrics</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Average ADR</span>
                    <span className="text-text-main font-semibold">
                      {stats.averages.adr?.toFixed(1) || '0'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">K/D Ratio</span>
                    <span className="text-text-main font-semibold">
                      {stats.averages.deaths > 0 ? 
                        (stats.averages.kills / stats.averages.deaths).toFixed(2) : 
                        stats.averages.kills?.toFixed(2) || '0'
                      }
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Headshot %</span>
                    <span className="text-text-main font-semibold">
                      {stats.averages.headshotPercent?.toFixed(1) || '0'}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Win Rate</span>
                    <span className="text-text-main font-semibold">
                      {((stats.averages.winRate || 0) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Clutch Win Rate</span>
                    <span className="text-text-main font-semibold">
                      {((stats.averages.clutchWinRate || 0) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Utility Damage</span>
                    <span className="text-text-main font-semibold">
                      {stats.averages.utilityDamage?.toFixed(1) || '0'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-card-bg border border-border rounded-xl p-6">
                <h2 className="text-xl font-semibold text-text-main mb-4">Soft Skills</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Quit Rate</span>
                    <span className="text-text-main font-semibold">
                      {((stats.averages.quitRate || 0) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Tilt Index</span>
                    <span className="text-text-main font-semibold">
                      {stats.averages.tiltIndex?.toFixed(2) || '0'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Improvement Score</span>
                    <span className="text-text-main font-semibold">
                      {stats.averages.improvementScore?.toFixed(1) || '0'}
                    </span>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-primary-navy rounded-lg">
                  <h3 className="text-sm font-semibold text-accent-green mb-2">Analysis</h3>
                  <p className="text-xs text-text-muted">
                    Player shows {stats.averages.consistencyScore > 70 ? 'high' : 'moderate'} consistency 
                    with {stats.averages.disciplineScore > 70 ? 'excellent' : 'good'} discipline. 
                    {stats.averages.quitRate < 0.1 ? ' Low quit rate indicates reliability.' : ' Consider monitoring quit rate.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card-bg border border-border rounded-xl p-6">
              <h2 className="text-xl font-semibold text-text-main mb-4">Recent Matches (Last 10)</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-text-muted">Date</th>
                      <th className="text-left py-3 px-4 text-text-muted">K/D/A</th>
                      <th className="text-left py-3 px-4 text-text-muted">ADR</th>
                      <th className="text-left py-3 px-4 text-text-muted">HS%</th>
                      <th className="text-left py-3 px-4 text-text-muted">Skill</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentMatches.map((match, index) => (
                      <tr key={index} className="border-b border-border">
                        <td className="py-3 px-4 text-text-main">
                          {new Date(match.matchDate).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 text-text-main">
                          {match.kills}/{match.deaths}/{match.assists}
                        </td>
                        <td className="py-3 px-4 text-text-main">{match.adr.toFixed(1)}</td>
                        <td className="py-3 px-4 text-text-main">{match.headshotPercent.toFixed(1)}%</td>
                        <td className="py-3 px-4">
                          <span className="text-accent-green font-semibold">
                            {match.skillScore.toFixed(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default PlayerReport;
