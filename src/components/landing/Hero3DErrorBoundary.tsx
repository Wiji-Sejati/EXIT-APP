import React from 'react';

interface Hero3DErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface Hero3DErrorBoundaryState {
  hasError: boolean;
}

export class Hero3DErrorBoundary extends React.Component<
  Hero3DErrorBoundaryProps,
  Hero3DErrorBoundaryState
> {
  constructor(props: Hero3DErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): Hero3DErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
