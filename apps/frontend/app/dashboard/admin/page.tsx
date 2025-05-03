import React from 'react';
import { useAuth } from '../../../lib/auth';
import { ROLES_KEY } from '../../../../backend/src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

const AdminPage = () => {
  const { user } = useAuth();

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
    </div>
  );
};

export default AdminPage;
