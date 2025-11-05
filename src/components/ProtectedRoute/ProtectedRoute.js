import React, { Component } from 'react';
import { Route, Redirect } from 'react-router-dom';
import { isAuthenticated, hasConfigKey } from '../../auth';
import './ProtectedRoute.css';

class ProtectedRoute extends Component {
  /**
   * props:
   *  - component: Component to render
   *  - requireConfig: boolean (default false) — if true, route requires valid config key
   *  - rest: route path/other props
   */
  renderRoute = (routeProps) => {
    const { component: ComponentProp, requireConfig } = this.props;

    // not signed in -> go to auth
    if (!isAuthenticated()) {
      return <Redirect to={{ pathname: '/auth', state: { from: routeProps.location } }} />;
    }

    // requires config but not set -> go to config
    if (requireConfig && !hasConfigKey()) {
      return <Redirect to={{ pathname: '/config', state: { from: routeProps.location } }} />;
    }

    // allowed
    return <ComponentProp {...routeProps} />;
  };

  render() {
    const { component, requireConfig, ...rest } = this.props;
    return <Route {...rest} render={this.renderRoute} />;
  }
}

ProtectedRoute.defaultProps = {
  requireConfig: false
};

export default ProtectedRoute;
