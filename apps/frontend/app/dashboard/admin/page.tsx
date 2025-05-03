import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../lib/auth';
import { ROLES_KEY } from '../../../../backend/src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import api from '../../../lib/api';

const AdminPage = () => {
  const { user } = useAuth();
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    const fetchGmailData = async () => {
      const { data } = await api.get('/gmail/resources');
      setEmails(data);
    };

    fetchGmailData();
  }, []);

  if (!user) {
    return <div>Loading...</div>;
  }

  const hasAdminRole = user.roles.includes(Role.ADMIN);

  if (!hasAdminRole) {
    return <div>Access Denied</div>;
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user.name}</p>
      <div className="emails">
        <h2>Your Emails</h2>
        <ul>
          {emails.map((email, index) => (
            <li key={index}>{email.subject}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminPage;
