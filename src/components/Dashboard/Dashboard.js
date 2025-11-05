import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import { signOut, getConfigKey } from '../../auth';
import './Dashboard.css';

class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      config: ''
    };
  }

  componentDidMount() {
    const cfg = getConfigKey() || '';
    this.setState({ config: cfg });
  }

  logout = () => {
    signOut();
    this.props.history.replace('/auth');
  };

  render() {
    const { config } = this.state;
    const preview = config ? (config.length > 200 ? `${config.slice(0, 200)}...` : config) : '';
    return (
      <div className="page-wrap">
        <header className="topbar">
          <h2 className="brand">StackGuard</h2>
          <div>
            <button className="btn" onClick={this.logout}>Sign Out</button>
          </div>
        </header>

        <main className="container">
          <h1 className="page-title">Dashboard Page</h1>
          <p className="muted">You accessed the dashboard after providing a valid configuration key.</p>

          <section className="card preview-card">
            <h3 className="card-title">Configuration key preview</h3>
            <textarea readOnly className="preview-textarea" rows="6" value={preview} />
            <div className="meta">Stored key length: {config ? config.length : 0}</div>
          </section>
        </main>
      </div>
    );
  }
}

export default withRouter(Dashboard);
