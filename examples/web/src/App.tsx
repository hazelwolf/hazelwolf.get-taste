import type React from 'react';
import { Layout } from './components/Layout';
import { ToastContainer } from './components/ui';
import { AppProvider, useApp } from './context/AppContext';
import { AuthPage } from './pages/AuthPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { HomePage } from './pages/HomePage';
import { MyTripsPage } from './pages/MyTripsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SearchPage } from './pages/SearchPage';
import { EmptyDemoPage, ErrorDemoPage } from './pages/StatusPages';
import { TripDetailPage } from './pages/TripDetailPage';
import { TripFormPage } from './pages/TripFormPage';

const RouterView: React.FC = () => {
  const { path, toasts, dismissToast } = useApp();

  let page: React.ReactNode;
  let showSidebar = true;

  if (path === '/') {
    page = <HomePage />;
  } else if (path === '/search') {
    page = <SearchPage />;
  } else if (path.startsWith('/destinations/')) {
    showSidebar = false;
    page = <DestinationDetailPage id={path.replace('/destinations/', '')} />;
  } else if (path === '/trips') {
    page = <MyTripsPage />;
  } else if (path === '/trips/new') {
    showSidebar = false;
    page = <TripFormPage />;
  } else if (path.startsWith('/trips/') && path.endsWith('/edit')) {
    showSidebar = false;
    const id = path.slice('/trips/'.length, -'/edit'.length);
    page = <TripFormPage editId={id} />;
  } else if (path.startsWith('/trips/')) {
    showSidebar = false;
    page = <TripDetailPage id={path.replace('/trips/', '')} />;
  } else if (path === '/signin') {
    showSidebar = false;
    page = <AuthPage mode="signin" />;
  } else if (path === '/signup') {
    showSidebar = false;
    page = <AuthPage mode="signup" />;
  } else if (path === '/profile') {
    showSidebar = false;
    page = <ProfilePage />;
  } else if (path === '/empty') {
    showSidebar = false;
    page = <EmptyDemoPage />;
  } else if (path === '/error') {
    showSidebar = false;
    page = <ErrorDemoPage code="500" />;
  } else if (path === '/components') {
    showSidebar = false;
    page = <ComponentsPage />;
  } else {
    showSidebar = false;
    page = <ErrorDemoPage code="404" />;
  }

  return (
    <>
      <Layout showSidebar={showSidebar}>{page}</Layout>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
};

export default function App() {
  return (
    <AppProvider>
      <RouterView />
    </AppProvider>
  );
}
