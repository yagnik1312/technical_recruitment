import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="container">
      <div className="text-center mt-4">
        <h1>Welcome to Recruitment Platform</h1>
        <p className="mb-4">
          Connect talented professionals with amazing opportunities
        </p>
        
        {isAuthenticated ? (
          <div className="card">
            <h2>Welcome back, {user?.name || user?.email}!</h2>
            <p>You are successfully logged in.</p>
            <div className="mt-4">
              <Link to="/profile" className="btn btn-primary">
                View Profile
              </Link>
            </div>
          </div>
        ) : (
          <div className="card">
            <h2>Get Started</h2>
            <p>Join our platform to discover new opportunities or find the perfect candidate.</p>
            <div className="mt-4">
              <Link to="/register" className="btn btn-primary">
                Create Account
              </Link>
              <Link to="/login" className="btn btn-secondary" style={{ marginLeft: '10px' }}>
                Login
              </Link>
            </div>
          </div>
        )}
        
        <div className="card mt-4">
          <h3>Features</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
            <div>
              <h4>🔐 Secure Authentication</h4>
              <p>JWT-based authentication with secure password hashing</p>
            </div>
            <div>
              <h4>👤 User Profiles</h4>
              <p>Manage your personal information and preferences</p>
            </div>
            <div>
              <h4>🚀 Modern Tech Stack</h4>
              <p>Built with React, Express.js, and PostgreSQL</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
