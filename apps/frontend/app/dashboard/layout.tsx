import React from 'react';
import { useAuth } from '../../lib/auth';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <h1>Welcome, {user.name}</h1>
        <Button onClick={logout}>Logout</Button>
      </header>
      <main className="dashboard-content">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
