import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, BookOpen, Bell, LogOut, GraduationCap, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { getStudents, getTeachers, getHomework, getAnnouncements } from '@/utils/localStorage';
import { getSchool, getProgram } from '@/data/schools';

const TeacherDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { logout, schoolId, branchId, programId, userId } = useAuth();

  const students = getStudents();
  const teachers = getTeachers();
  const homework = getHomework();
  const announcements = getAnnouncements();

  const teacher = teachers.find((t) => t.id === userId) || teachers[0];
  const school = schoolId ? getSchool(schoolId) : null;
  const program = schoolId && branchId && programId ? getProgram(schoolId, branchId, programId) : null;

  // Students in this program
  const programStudents = students.filter(
    (s) => s.schoolId === schoolId && s.branchId === branchId && s.programId === programId
  );

  // Today's date
  const today = new Date().toISOString().split('T')[0];

  // Recent homework assigned by this teacher
  const teacherHomework = homework.filter((h) => h.programId === programId);

  // Recent announcements
  const teacherAnnouncements = announcements.filter(
    (a) => a.schoolId === schoolId && (!a.programId || a.programId === programId)
  );

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hello, Teacher!</h1>
          <p className="text-muted-foreground text-sm">{school?.shortName} • {program?.name}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={handleLogout}>
          <LogOut className="w-5 h-5" />
        </Button>
      </div>

      {/* Teacher Card */}
      <Card className="p-4 bg-primary text-primary-foreground">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-lg">{teacher?.name || 'Teacher'}</h2>
            <p className="text-primary-foreground/80 text-sm">
              {program?.name} • {programStudents.length} students
            </p>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-primary">{programStudents.length}</p>
          <p className="text-xs text-muted-foreground">Students</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-success">{teacherHomework.length}</p>
          <p className="text-xs text-muted-foreground">Homework</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-warning">{teacherAnnouncements.length}</p>
          <p className="text-xs text-muted-foreground">Updates</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Quick Actions</h3>
        
        <Card 
          className="p-4 cursor-pointer hover:bg-accent transition-colors"
          onClick={() => navigate('/teacher/students')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Student List</p>
              <p className="text-sm text-muted-foreground">{programStudents.length} students enrolled</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>

        <Card 
          className="p-4 cursor-pointer hover:bg-accent transition-colors"
          onClick={() => navigate('/teacher/attendance')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Mark Attendance</p>
              <p className="text-sm text-muted-foreground">Today: {new Date().toLocaleDateString()}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>

        <Card 
          className="p-4 cursor-pointer hover:bg-accent transition-colors"
          onClick={() => navigate('/teacher/homework')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Assign Homework</p>
              <p className="text-sm text-muted-foreground">Create new assignments</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>

        <Card 
          className="p-4 cursor-pointer hover:bg-accent transition-colors"
          onClick={() => navigate('/teacher/announcements')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Announcements</p>
              <p className="text-sm text-muted-foreground">Send updates to parents</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TeacherDashboard;
