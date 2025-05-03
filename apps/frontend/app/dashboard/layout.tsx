import React, { useEffect, useState } from 'react';
import { useAuth } from '../../lib/auth';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import api from '../../lib/api';
import { fetchInbox } from '../inbox/page';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    fetchInbox().then(data => setEmails(data));
  }, []);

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
        <div className="emails">
          <h2>Your Emails</h2>
          <ul>
            {emails.map((email, index) => (
              <li key={index}>{email.subject}</li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
