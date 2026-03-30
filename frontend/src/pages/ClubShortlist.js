import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Star, 
  Search, 
  LogOut, 
  Menu, 
  X,
  Trash2,
  Edit,
  User,
  Target
} from 'lucide-react';
import axios from 'axios';

const ClubShortlist = () => {
  const { user, logout } = useAuth();
  const [shortlist, setShortlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    fetchShortlist();
  }, []);

  const fetchShortlist = async () => {
    try {
      const response = await axios.get('/api/club/shortlist');
      setShortlist(response.data.shortlist);
    } catch (error) {
      console.error('Failed to fetch shortlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromShortlist = async (playerId) => {
    if (window.confirm('Are you sure you want to remove this player from your shortlist?')) {
      try {
        await axios.delete(`/api/club/shortlist/${playerId}`);
        setShortlist(shortlist.filter(item => item.player.id !== playerId));
      } catch (error) {
        alert('Failed to remove from shortlist: ' + (error.response?.data?.error || 'Unknown error'));
      }
    }
  };

  const updateNote = async (playerId, note) => {
    try {
      await axios.post('/api/club/shortlist', { playerId, note });
      setShortlist(shortlist.map(item => 
        item.player.id === playerId ? { ...item, note } : item
      ));
      setEditingNote(null);
      setNoteText('');
    } catch (error) {
      alert('Failed to update note: ' + (error.response?.data?.error || 'Unknown error'));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-text-main">Loading shortlist...</div>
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
                to="/club/dashboard"
                className="flex items-center space-x-3 text-text-main hover:text-accent-green transition-colors"
              >
                <Search className="h-5 w-5" />
                <span>Scouting</span>
              </Link>
              <Link
                to="/club/shortlist"
                className="flex items-center space-x-3 text-accent-green hover:text-accent-green transition-colors"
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
                  <span className="text-text-main">My Shortlist ({shortlist.length})</span>
                </div>
              </div>
            </div>
          </header>

          <main className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-text-main mb-2">Player Shortlist</h1>
              <p className="text-text-muted">Manage your saved players and notes</p>
            </div>

            {shortlist.length === 0 ? (
              <div className="bg-card-bg border border-border rounded-xl p-12 text-center">
                <Star className="h-16 w-16 text-text-muted mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-main mb-2">No players in shortlist</h3>
                <p className="text-text-muted mb-6">
                  Start adding players to your shortlist from the scouting dashboard
                </p>
                <Link
                  to="/club/dashboard"
                  className="px-6 py-3 bg-accent-green text-background font-medium rounded-lg hover:bg-opacity-90 transition-colors inline-flex items-center"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Start Scouting
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {shortlist.map((item) => (
                  <div key={item.id} className="bg-card-bg border border-border rounded-xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-text-main">{item.player.nickname}</h3>
                        <div className="flex items-center text-text-muted text-sm mt-1">
                          <User className="h-4 w-4 mr-1" />
                          {item.player.fullName} • {item.player.country}
                        </div>
                        <div className="flex items-center text-text-muted text-sm mt-1">
                          <Target className="h-4 w-4 mr-1" />
                          {item.player.role}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Link
                          to={`/club/player/${item.player.id}`}
                          className="px-3 py-1 text-sm bg-primary-navy text-text-main rounded hover:bg-opacity-80 transition-colors"
                        >
                          View
                        </Link>
                        <button
                          onClick={() => removeFromShortlist(item.player.id)}
                          className="p-1 text-sm text-danger hover:bg-danger hover:bg-opacity-10 rounded transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-text-muted">Skill</p>
                        <p className="text-sm font-semibold text-accent-green">
                          {item.player.avgStats.skillScore.toFixed(1)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted">Consistency</p>
                        <p className="text-sm font-semibold text-text-main">
                          {item.player.avgStats.consistencyScore.toFixed(1)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted">Discipline</p>
                        <p className="text-sm font-semibold text-text-main">
                          {item.player.avgStats.disciplineScore.toFixed(1)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-text-muted">ADR</p>
                        <p className="text-sm font-semibold text-text-main">
                          {item.player.avgStats.adr.toFixed(1)}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium text-text-main">Notes</h4>
                        {editingNote !== item.player.id && (
                          <button
                            onClick={() => {
                              setEditingNote(item.player.id);
                              setNoteText(item.note || '');
                            }}
                            className="text-xs text-accent-green hover:text-accent-green hover:underline"
                          >
                            <Edit className="h-3 w-3 inline mr-1" />
                            Edit
                          </button>
                        )}
                      </div>
                      
                      {editingNote === item.player.id ? (
                        <div className="space-y-2">
                          <textarea
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-main text-sm focus:outline-none focus:border-accent-green resize-none"
                            rows="3"
                            placeholder="Add your notes about this player..."
                          />
                          <div className="flex space-x-2">
                            <button
                              onClick={() => updateNote(item.player.id, noteText)}
                              className="px-3 py-1 text-xs bg-accent-green text-background rounded hover:bg-opacity-90 transition-colors"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => {
                                setEditingNote(null);
                                setNoteText('');
                              }}
                              className="px-3 py-1 text-xs bg-card-bg border border-border text-text-main rounded hover:border-accent-green transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-sm text-text-muted min-h-[3rem]">
                          {item.note || (
                            <span className="italic">No notes added yet. Click Edit to add notes.</span>
                          )}
                        </div>
                      )}
                    </div>

                    {item.player.lastMatchDate && (
                      <div className="mt-4 text-xs text-text-muted">
                        Last active: {new Date(item.player.lastMatchDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ClubShortlist;
