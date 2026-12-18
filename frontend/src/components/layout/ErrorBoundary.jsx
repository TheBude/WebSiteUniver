import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // Foydalanuvchiga oq ekran o'rniga tiklash imkoniyati ko'rsatiladi.
    console.error('SamDU: kutilmagan xatolik', error);
  }

  handleReset = () => {
    window.location.hash = '';
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div role="alert" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '1.5rem', textAlign: 'center', fontFamily: 'Inter, "Segoe UI", sans-serif' }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Kutilmagan xatolik yuz berdi</h1>
        <p style={{ margin: 0 }}>Произошла непредвиденная ошибка · An unexpected error occurred</p>
        <button type="button" onClick={this.handleReset} style={{ padding: '0.75rem 1.5rem', borderRadius: '0.75rem', border: 0, background: '#1b254b', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
          Bosh sahifaga qaytish
        </button>
      </div>
    );
  }
}
