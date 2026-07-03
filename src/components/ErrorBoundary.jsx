import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h1>Something went wrong</h1>
          <p>Please refresh the page.</p>
          <button type="button" onClick={() => window.location.assign('/')}>
            Back to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
