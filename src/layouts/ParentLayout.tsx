import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import ParentBottomNav from '@/components/parent/BottomNav';

const ParentLayout: React.FC = () => {
  const role = sessionStorage.getItem("selectedRole");

  // 🚫 Not logged in → go to login
  if (!role) {
    return <Navigate to="/login?role=parent" replace />;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Outlet />
      <ParentBottomNav />
    </div>
  );
};

export default ParentLayout;
