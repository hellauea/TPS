import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { initializeMockData } from "@/data/mockData";

import Entry from "./pages/Entry";
import Login from "./pages/Login";
import OTPVerify from "./pages/OTPVerify";
import SelectSchool from "./pages/SelectSchool";
import NotFound from "./pages/NotFound";

import ParentLayout from "./layouts/ParentLayout";
import ParentDashboard from "./pages/parent/Dashboard";
import ParentAttendance from "./pages/parent/Attendance";
import ParentHomework from "./pages/parent/Homework";
import ParentAnnouncements from "./pages/parent/Announcements";

import TeacherLayout from "./layouts/TeacherLayout";
import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherStudents from "./pages/teacher/Students";
import TeacherAttendance from "./pages/teacher/Attendance";
import TeacherHomework from "./pages/teacher/Homework";
import TeacherAnnouncements from "./pages/teacher/Announcements";

import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminSchools from "./pages/admin/Schools";
import AdminStudents from "./pages/admin/Students";
import AddStudent from "./pages/admin/AddStudent";
import AdminTeachers from "./pages/admin/Teachers";
import AdminAnnouncements from "./pages/admin/Announcements";

const queryClient = new QueryClient();

const AppContent = () => {
  useEffect(() => {
    initializeMockData();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<OTPVerify />} />
      <Route path="/select-school" element={<SelectSchool />} />

      {/* Parent */}
      <Route path="/parent" element={<ParentLayout />}>
        <Route index element={<ParentDashboard />} />
        <Route path="attendance" element={<ParentAttendance />} />
        <Route path="homework" element={<ParentHomework />} />
        <Route path="announcements" element={<ParentAnnouncements />} />
      </Route>

      {/* Teacher */}
      <Route path="/teacher" element={<TeacherLayout />}>
        <Route index element={<TeacherDashboard />} />
        <Route path="students" element={<TeacherStudents />} />
        <Route path="attendance" element={<TeacherAttendance />} />
        <Route path="homework" element={<TeacherHomework />} />
        <Route path="announcements" element={<TeacherAnnouncements />} />
      </Route>

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout />}>
  <Route index element={<AdminDashboard />} />
  <Route path="schools" element={<AdminSchools />} />

  {/* ✅ FIXED STUDENTS ROUTING */}
  <Route path="students">
    <Route index element={<AdminStudents />} />
    <Route path="add" element={<AddStudent />} />
  </Route>

  <Route path="teachers" element={<AdminTeachers />} />
  <Route path="announcements" element={<AdminAnnouncements />} />
</Route>


      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
