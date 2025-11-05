import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import { signIn, signUp, isAuthenticated } from '../../auth';
import './AuthForm.css';

class AuthForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      mode: 'signin', // 'signin' | 'signup'
      email: '',
      password: '',
      errors: {}
    };
  }

  componentDidMount() {
    if (isAuthenticated()) {
      this.props.history.replace('/config');
    }
  }

  toggleMode = () => {
    this.setState(prev => ({ mode: prev.mode === 'signin' ? 'signup' : 'signin', errors: {} }));
  };

  onChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  validate = () => {
    const errs = {};
    const { email, password } = this.state;
    if (!email) errs.email = 'Email required';
    // simple email-ish check
    if (email && !/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Invalid email';
    if (!password) errs.password = 'Password required';
    if (password && password.length < 6) errs.password = 'Minimum 6 characters';
    return errs;
  };

  onSubmit = (e) => {
    e.preventDefault();
    const errors = this.validate();
    if (Object.keys(errors).length) {
      this.setState({ errors });
      return;
    }
    const { email, password, mode } = this.state;
    if (mode === 'signin') signIn(email, password);
    else signUp(email, password);
    this.props.history.replace('/config');
  };

  render() {
    const { mode, email, password, errors } = this.state;
    return (
      <div className="auth-center">
        <div className="auth-card">
          <h1 className="auth-title">{mode === 'signin' ? 'Sign In' : 'Sign Up'}</h1>

          <form className="auth-form" onSubmit={this.onSubmit} noValidate>
            <label className="field">
              <span className="label-text">Email</span>
              <input
                type="email"
                name="email"
                value={email}
                onChange={this.onChange}
                className="input"
                placeholder="you@example.com"
              />
              {errors.email && <div className="error">{errors.email}</div>}
            </label>

            <label className="field">
              <span className="label-text">Password</span>
              <input
                type="password"
                name="password"
                value={password}
                onChange={this.onChange}
                className="input"
                placeholder="Minimum 6 characters"
              />
              {errors.password && <div className="error">{errors.password}</div>}
            </label>

            <div className="actions">
              <button type="submit" className="btn primary">
                {mode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </div>
          </form>

          <div className="toggle">
            <span>{mode === 'signin' ? 'New here?' : 'Already have an account?'}</span>
            <button className="link-btn" onClick={this.toggleMode} type="button">
              {mode === 'signin' ? 'Sign Up' : 'Sign In'}
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(AuthForm);
