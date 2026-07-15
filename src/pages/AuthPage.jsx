import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swords, Mail, Lock, User, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      if (isLogin) {
        // Sign In
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        
        if (error) throw error;
        navigate('/');
      } else {
        // Sign Up
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username: username || email.split('@')[0],
              full_name: username || email.split('@')[0]
            }
          }
        });
        
        if (error) throw error;
        setMessage('Sign up successful! Please check your email to confirm your account.');
        // Optionally switch to login after signup
        setTimeout(() => {
          setIsLogin(true);
          setMessage('');
        }, 3000);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Logo/Header */}
        <div className="auth-header">
          <div className="auth-header-icon">
            <Swords size={48} className="auth-icon" />
          </div>
          <h1 className="auth-title">DAILY QUEST LOG</h1>
          <p className="auth-subtitle">
            {isLogin ? 'Welcome back, adventurer!' : 'Start your journey today!'}
          </p>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="auth-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}
          
          {message && (
            <div className="auth-success">
              <span>{message}</span>
            </div>
          )}

          {!isLogin && (
            <div className="form-group">
              <label className="form-label">
                <User size={18} />
                Username (optional)
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                placeholder="Enter your username"
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">
              <Mail size={18} />
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <Lock size={18} />
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder={isLogin ? 'Enter your password' : 'Create a password (min 6 chars)'}
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="loading-dots">Loading...</span>
            ) : (
              isLogin ? 'Sign In' : 'Create Account'
            )}
          </button>

          <div className="auth-toggle">
            <span className="auth-toggle-text">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </span>
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
                setMessage('');
              }}
              className="auth-toggle-btn"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="auth-footer">
          <p>Arise and conquer your daily challenges</p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;