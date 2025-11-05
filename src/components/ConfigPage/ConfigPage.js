import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import { setConfigKey, getConfigKey } from '../../auth';
import './ConfigPage.css';

class ConfigPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      key: '',
      error: ''
    };
  }

  componentDidMount() {
    // prefill if a key already exists
    const existing = getConfigKey();
    if (existing) {
      this.setState({ key: existing });
    }
  }

  onChange = (e) => {
    this.setState({ key: e.target.value, error: '' });
  };

  validate = (value) => {
    const len = value.length;
    if (len < 100) return 'Configuration key must be at least 100 characters.';
    if (len > 1000) return 'Configuration key must be at most 1000 characters.';
    return '';
  };

  onSubmit = (e) => {
    e.preventDefault();
    const { key } = this.state;
    const err = this.validate(key);
    if (err) {
      this.setState({ error: err });
      return;
    }
    setConfigKey(key);
    // go to dashboard after saving
    this.props.history.replace('/dashboard');
  };

  fillDemo = () => {
    const filler = 'x'.repeat(160); // demo 160 chars
    this.setState({ key: filler, error: '' });
  };

  render() {
    const { key, error } = this.state;
    return (
      <div className="config-center">
        <div className="config-card">
          <h1 className="config-title">Configuration</h1>
          <p className="config-desc">Enter your configuration key (100–1000 characters).</p>

          <form className="config-form" onSubmit={this.onSubmit} noValidate>
            <label className="config-field">
              <span className="config-label">Configuration Key</span>
              <textarea
                name="key"
                className="config-textarea"
                rows="8"
                value={key}
                onChange={this.onChange}
                placeholder="Paste configuration key here..."
              />
            </label>

            {error && <div className="config-error">{error}</div>}

            <div className="config-actions">
              <button type="submit" className="btn primary">Save & Continue</button>
              <button type="button" className="btn" onClick={this.fillDemo}>Fill Demo Key</button>
            </div>

            <div className="config-meta">Length: {key.length} chars</div>
          </form>
        </div>
      </div>
    );
  }
}

export default withRouter(ConfigPage);
