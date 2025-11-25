
import React from 'react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

const AdminLink = () => {
  const navigate = useNavigate();
  const isAdminPage = window.location.pathname === '/rtu-admin-panel';
  const isRtuAdminPage = window.location.pathname === '/rtu-admin-panel';

  return (
    <Button 
      variant="outline" 
      onClick={() => {
        if (isAdminPage || isRtuAdminPage) {
          navigate('/');
        } else {
          // This button is no longer used in the main UI
          navigate('/admin');
        }
      }}
      className="ml-4"
    >
      {(isAdminPage || isRtuAdminPage) ? 'View Timetable' : 'Admin Panel'}
    </Button>
  );
};

export default AdminLink;
