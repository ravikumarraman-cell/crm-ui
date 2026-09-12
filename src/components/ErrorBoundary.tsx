import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught CRM Error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div
          style={{
            padding: '2rem',
            margin: '2rem auto',
            maxWidth: '600px',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          }}
        >
          <AlertTriangle size={36} style={{ color: '#ef4444', margin: '0 auto 1rem' }} />
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
            CRM Interface Notice
          </h2>
          <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '1.5rem' }}>
            {this.state.error?.message || 'An unexpected rendering error occurred in the workspace.'}
          </p>
          <button
            type="button"
            className="oneness-btn-primary"
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={14} /> Reload Workspace
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
