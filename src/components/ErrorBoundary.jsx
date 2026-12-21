import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('UrbanBuild error boundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen w-full bg-primary text-white flex items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-5">
            <h1 className="font-primary font-bold uppercase text-2xl sm:text-3xl">
              Une erreur inattendue est survenue
            </h1>
            <p className="text-white/75 text-sm leading-relaxed">
              Rechargez la page pour reprendre votre navigation sur UrbanBuild.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-accent text-primary font-bold uppercase tracking-wider text-sm cursor-pointer"
            >
              Recharger le site
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
