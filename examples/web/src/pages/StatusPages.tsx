import type React from 'react';
import { useState } from 'react';
import { EmptyState, ErrorState } from '../components/ui';
import { useApp } from '../context/AppContext';

export const EmptyDemoPage: React.FC = () => {
  const { navigate } = useApp();
  return (
    <EmptyState
      title="No saved trips yet"
      description="Your itinerary workspace is clean and ready. Add your first destination or create a multi-day trip to get started."
      actionLabel="Explore Destinations"
      onAction={() => navigate('/')}
    />
  );
};

export const ErrorDemoPage: React.FC<{ code?: string }> = ({ code = '500' }) => {
  const { pushToast } = useApp();
  const [retrying, setRetrying] = useState(false);

  const onRetry = () => {
    setRetrying(true);
    window.setTimeout(() => {
      setRetrying(false);
      pushToast('info', 'Retry complete', 'Connected back to local sample data.');
    }, 800);
  };

  return (
    <ErrorState
      code={code}
      title={code === '404' ? 'Page not found' : 'Something went wrong'}
      description={
        code === '404'
          ? 'The screen you tried to open does not exist in Wayfarer.'
          : 'We could not refresh live itinerary pricing right now. Check your connection or try again.'
      }
      onRetry={onRetry}
      retryLoading={retrying}
    />
  );
};
