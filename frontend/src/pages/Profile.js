import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { userAPI } from '../services/api';
import ProtectedRoute from '../components/ProtectedRoute';

const Profile = () => {
  const { user: authUser, logout } = useAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await userAPI.getProfile();
        setUser(response.user);
      } catch (error) {
        console.error('Error fetching profile:', error);
        setError('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="container">
          <div className="text-center mt-4">
            <p>Loading profile...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="container">
        <div style={{ maxWidth: '600px', margin: '50px auto' }}>
          <div className="card">
            <h2 className="text-center mb-4">User Profile</h2>
            
            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            {user && (
              <div>
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: '#007bff',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    margin: '0 auto 15px'
                  }}>
                    {user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                  </div>
                  <h3>{user.name || 'No name provided'}</h3>
                  <p style={{ color: '#666' }}>{user.email}</p>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h4>Account Information</h4>
                  <div style={{ 
                    backgroundColor: '#f8f9fa', 
                    padding: '15px', 
                    borderRadius: '6px',
                    marginTop: '10px'
                  }}>
                    <div style={{ marginBottom: '10px' }}>
                      <strong>User ID:</strong> {user.id}
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                      <strong>Email:</strong> {user.email}
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                      <strong>Name:</strong> {user.name || 'Not provided'}
                    </div>
                    <div>
                      <strong>Member since:</strong> {formatDate(user.createdAt)}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <button 
                    className="btn btn-danger" 
                    onClick={logout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="card mt-4">
            <h4>Account Actions</h4>
            <p>This is a prototype platform. In a full implementation, you would have options to:</p>
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>Update your profile information</li>
              <li>Change your password</li>
              <li>Upload a profile picture</li>
              <li>Manage notification preferences</li>
              <li>View application history (for candidates)</li>
              <li>Manage job postings (for recruiters)</li>
            </ul>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Profile;
