import React from "react";
import "./ErrorBoundary.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    window.location.href = import.meta.env.BASE_URL || "/";
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const errorMessage =
        this.state.error?.stack ||
        this.state.error?.message ||
        this.state.error?.toString() ||
        "Unknown error";

      const componentStack = this.state.errorInfo?.componentStack || "";

      return (
        <div className="error__wrapper">
          <div className="error__card">
            <div className="error__icon">⚠️</div>
            <h1 className="error__title">Something Went Wrong</h1>
            <p className="error__subtitle">
              The page crashed. The error details are shown below.
            </p>

            <div className="error__details">
              <p className="error__summary">Error Details</p>
              <div className="error__stack">
                <p className="error__message">{errorMessage}</p>
                {componentStack && (
                  <pre className="error__trace">{componentStack}</pre>
                )}
              </div>
            </div>

            <div className="error__actions">
              <button
                type="button"
                className="error__btn error__btn--primary"
                onClick={this.handleReset}
              >
                Go Back Home
              </button>
              <button
                type="button"
                className="error__btn error__btn--secondary"
                onClick={this.handleReload}
              >
                Refresh Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
