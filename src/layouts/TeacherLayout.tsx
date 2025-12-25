import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import TeacherBottomNav from '@/components/teacher/BottomNav';

const TeacherLayout: React.FC = () => {
  const role = sessionStorage.getItem("selectedRole");

  // 🚫 Not logged in → go to login
  if (!role) {
    return <Navigate to="/login?role=teacher" replace />;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Outlet />
      <TeacherBottomNav />
    </div>
  );
};

export default TeacherLayout;
