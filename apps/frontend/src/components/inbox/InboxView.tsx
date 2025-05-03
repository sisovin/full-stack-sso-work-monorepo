import React from 'react';
import EmailCard from '../EmailCard';

const InboxView = ({ emails }) => {
  return (
    <div className="grid gap-4">
      {emails.map(email => (
        <EmailCard key={email.id} {...email} />
      ))}
    </div>
  );
};

export default InboxView;
