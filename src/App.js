import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import AuthForm from './components/AuthForm/AuthForm';
import ConfigPage from './components/ConfigPage/ConfigPage';
import Dashboard from './components/Dashboard/Dashboard';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';


class App extends Component {
  render() {
    return (
      <Router>
        <Switch>
          <Route exact path="/" render={() => <Redirect to="/auth" />} />
          <Route path="/auth" component={AuthForm} />
          <ProtectedRoute path="/config" component={ConfigPage} requireConfig={false} />
          <ProtectedRoute path="/dashboard" component={Dashboard} requireConfig={true} />
          <Route render={() => <div style={{ padding: 40 }}>404 — Not found</div>} />
        </Switch>
      </Router>
    );
  }
}

export default App;
