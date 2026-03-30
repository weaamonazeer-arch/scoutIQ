import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Users, TrendingUp, MapPin, Bell, Target, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold">
                <span className="text-text-main">SCOUT</span>
                <span className="text-accent-green">IQ</span>
              </h1>
            </div>
            <div className="flex space-x-4">
              <Link 
                to="/login" 
                className="px-4 py-2 text-text-main hover:text-accent-green transition-colors"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="px-4 py-2 bg-accent-green text-background font-medium rounded-lg hover:bg-opacity-90 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-text-main mb-6">
            ScoutIQ – The Smart Esports Scouting Platform
          </h2>
          <p className="text-xl text-text-muted mb-8 max-w-3xl mx-auto">
            Discover talented Counter-Strike 2 players using advanced analytics, 
            smart filtering, and comprehensive performance metrics built for professional esports clubs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="px-8 py-3 bg-accent-green text-background font-semibold rounded-lg hover:bg-opacity-90 transition-colors flex items-center justify-center"
            >
              Join as Player
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/login" 
              className="px-8 py-3 border border-accent-green text-accent-green font-semibold rounded-lg hover:bg-accent-green hover:text-background transition-colors"
            >
              Login as Club
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-text-main text-center mb-12">
            What ScoutIQ Does
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card-bg border border-border rounded-xl p-6 hover:border-accent-green transition-colors">
              <div className="w-12 h-12 bg-primary-navy rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-accent-green" />
              </div>
              <h4 className="text-xl font-semibold text-text-main mb-2">
                Cross-Game Identity
              </h4>
              <p className="text-text-muted">
                Unified player profiles across multiple esports titles (Coming Soon)
              </p>
            </div>

            <div className="bg-card-bg border border-border rounded-xl p-6 hover:border-accent-green transition-colors">
              <div className="w-12 h-12 bg-primary-navy rounded-lg flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-accent-green" />
              </div>
              <h4 className="text-xl font-semibold text-text-main mb-2">
                Club Smart Filters
              </h4>
              <p className="text-text-muted">
                Advanced filtering system to find players that match your team's exact needs
              </p>
            </div>

            <div className="bg-card-bg border border-border rounded-xl p-6 hover:border-accent-green transition-colors">
              <div className="w-12 h-12 bg-primary-navy rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-accent-green" />
              </div>
              <h4 className="text-xl font-semibold text-text-main mb-2">
                Soft Skills Metrics
              </h4>
              <p className="text-text-muted">
                Analyze player behavior, consistency, and team compatibility
              </p>
            </div>

            <div className="bg-card-bg border border-border rounded-xl p-6 hover:border-accent-green transition-colors">
              <div className="w-12 h-12 bg-primary-navy rounded-lg flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-accent-green" />
              </div>
              <h4 className="text-xl font-semibold text-text-main mb-2">
                Local Talent Discovery
              </h4>
              <p className="text-text-muted">
                Find emerging talent in your region with location-based scouting
              </p>
            </div>

            <div className="bg-card-bg border border-border rounded-xl p-6 hover:border-accent-green transition-colors">
              <div className="w-12 h-12 bg-primary-navy rounded-lg flex items-center justify-center mb-4">
                <Bell className="h-6 w-6 text-accent-green" />
              </div>
              <h4 className="text-xl font-semibold text-text-main mb-2">
                Smart Alerts
              </h4>
              <p className="text-text-muted">
                Get notified when players matching your criteria become available (Coming Soon)
              </p>
            </div>

            <div className="bg-card-bg border border-border rounded-xl p-6 hover:border-accent-green transition-colors">
              <div className="w-12 h-12 bg-primary-navy rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-accent-green" />
              </div>
              <h4 className="text-xl font-semibold text-text-main mb-2">
                Performance Analytics
              </h4>
              <p className="text-text-muted">
                Comprehensive stats and scoring system for accurate player evaluation
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card-bg">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-text-main mb-8">
            Ready to Transform Your Scouting Process?
          </h3>
          <p className="text-xl text-text-muted mb-8 max-w-2xl mx-auto">
            Join thousands of players and clubs already using ScoutIQ to discover and recruit talent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="px-8 py-3 bg-accent-green text-background font-semibold rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Start Free Trial
            </Link>
            <Link 
              to="/login" 
              className="px-8 py-3 border border-accent-green text-accent-green font-semibold rounded-lg hover:bg-accent-green hover:text-background transition-colors"
            >
              View Demo
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-card-bg py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h4 className="text-xl font-bold text-text-main mb-2">
              <span className="text-text-main">SCOUT</span>
              <span className="text-accent-green">IQ</span>
            </h4>
            <p className="text-text-muted">
              © 2024 ScoutIQ. The future of esports scouting.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
