import { StrictMode, Component } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import LearningApp from './learning/LearningApp'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '24px', margin: '24px', color: '#721c24', backgroundColor: '#f8d7da', border: '1px solid #f5c6cb', borderRadius: '8px', fontFamily: 'system-ui, sans-serif' }}>
          <h2 style={{ marginTop: 0 }}>React Render Error</h2>
          <p><strong>Message:</strong> {this.state.error?.message || this.state.error?.toString()}</p>
          {this.state.error?.stack && (
            <div>
              <strong>Stack Trace:</strong>
              <pre style={{ overflowX: 'auto', background: 'rgba(0,0,0,0.05)', padding: '12px', borderRadius: '4px', fontSize: '12px' }}>
                {this.state.error.stack}
              </pre>
            </div>
          )}
          <button 
            onClick={() => window.location.reload()} 
            style={{ marginTop: '12px', padding: '8px 16px', background: '#721c24', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Reload Page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <LearningApp />
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
)
