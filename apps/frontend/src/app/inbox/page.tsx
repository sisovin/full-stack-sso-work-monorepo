import React, { useEffect, useState } from 'react';
import api from '../../../lib/api';

const InboxPage = () => {
  const [emails, setEmails] = useState([]);

  const fetchInbox = async () => {
    try {
      const { data } = await api.get('/inbox');
      setEmails(data);
    } catch (error) {
      console.error('Error fetching inbox:', error);
    }
  };

  useEffect(() => {
    fetchInbox();
  }, []);

  return (
    <div>
      <h1>Inbox</h1>
      <ul>
        {emails.map((email) => (
          <li key={email.id}>{email.subject}</li>
        ))}
      </ul>
    </div>
  );
};

export default InboxPage;
