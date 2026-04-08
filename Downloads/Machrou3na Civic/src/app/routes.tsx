import { createBrowserRouter } from 'react-router';
import { Home } from './pages/Home';
import { ProjectList } from './pages/ProjectList';
import { ProjectDetail } from './pages/ProjectDetail';
import { SubmitProject } from './pages/SubmitProject';
import { AdminDashboard } from './pages/AdminDashboard';
import { TransparencyDashboard } from './pages/TransparencyDashboard';
import { Header } from './components/Header';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><Home /></Layout>,
  },
  {
    path: '/projects',
    element: <Layout><ProjectList /></Layout>,
  },
  {
    path: '/projects/:id',
    element: <Layout><ProjectDetail /></Layout>,
  },
  {
    path: '/submit',
    element: <Layout><SubmitProject /></Layout>,
  },
  {
    path: '/admin',
    element: <Layout><AdminDashboard /></Layout>,
  },
  {
    path: '/transparency',
    element: <Layout><TransparencyDashboard /></Layout>,
  },
]);