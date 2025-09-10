import React, { useState } from 'react';
import axios from 'axios';

const RegistrationForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please fill in all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      //const response = await axios.post('http://localhost:5000/api/participants/register', formData);
      const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

        const response = await axios.post(
            `${API_BASE}/api/participants/register`,
        formData
);

      if (response.data.success) {
        onSuccess(response.data.participant);
        setFormData({ name: '', email: '' });
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError(
        err.response?.data?.error || 'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-header">
          <h2>📝 Event Registration</h2>
          <p>Register for the event and get your QR code for the event</p>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
          <div className="input-group">
            <label htmlFor="name" className="input-label">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="input-field"
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label htmlFor="email" className="input-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="input-field"
              disabled={loading}
            />
          </div>

          {error && (
            <div className="error-message">
              ❌ {error}
            </div>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Registering...
              </>
            ) : (
              '🎯 Register Now'
            )}
          </button>
        </form>

        <div className="form-footer">
          <p>
            🔒 Your information is secure and will only be used for event attendance tracking.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;