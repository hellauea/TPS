import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, BookOpen, Bell, LogOut, User, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { getStudents, getAttendance, getHomework, getAnnouncements } from '@/utils/localStorage';
import { getSchool, getBranch, getProgram } from '@/data/schools';

const ParentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { logout, schoolId, branchId, programId, userId } = useAuth();

  const students = getStudents();
  const attendance = getAttendance();
  const homework = getHomework();
  const announcements = getAnnouncements();

  // Find child for this parent
  const child = students.find(
    (s) => s.schoolId === schoolId && s.branchId === branchId && s.programId === programId
  );

  const school = schoolId ? getSchool(schoolId) : null;
  const branch = schoolId && branchId ? getBranch(schoolId, branchId) : null;
  const program = schoolId && branchId && programId ? getProgram(schoolId, branchId, programId) : null;

  // Get recent attendance for child
  const childAttendance = child ? attendance.filter((a) => a.studentId === child.id) : [];
  const today = new Date().toISOString().split('T')[0];
  const todayAttendance = childAttendance.find((a) => a.date === today);
  
  // Count present/absent this month
  const thisMonth = new Date().toISOString().slice(0, 7);
  const monthAttendance = childAttendance.filter((a) => a.date.startsWith(thisMonth));
  const presentDays = monthAttendance.filter((a) => a.status === 'present').length;
  const absentDays = monthAttendance.filter((a) => a.status === 'absent').length;

  // Pending homework
  const pendingHomework = homework.filter(
    (h) => h.programId === programId && new Date(h.dueDate) >= new Date()
  );

  // Recent announcements
  const recentAnnouncements = announcements.filter(
    (a) => a.schoolId === schoolId && (!a.programId || a.programId === programId)
  ).slice(0, 3);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hello, Parent!</h1>
          <p className="text-muted-foreground text-sm">{school?.shortName} • {program?.name}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={handleLogout}>
          <LogOut className="w-5 h-5" />
        </Button>
      </div>

      {/* Child Card */}
      <Card className="p-4 bg-primary text-primary-foreground">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <User className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-lg">{child?.name || 'Student'}</h2>
            <p className="text-primary-foreground/80 text-sm">
              ID: {child?.studentId || 'N/A'}
            </p>
          </div>
          {todayAttendance && (
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
              todayAttendance.status === 'present' 
                ? 'bg-green-500/20 text-green-100' 
                : 'bg-red-500/20 text-red-100'
            }`}>
              {todayAttendance.status === 'present' ? 'Present Today' : 'Absent Today'}
            </div>
          )}
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-success">{presentDays}</p>
          <p className="text-xs text-muted-foreground">Present</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-destructive">{absentDays}</p>
          <p className="text-xs text-muted-foreground">Absent</p>
        </Card>
        <Card className="p-3 text-center">
          <p className="text-2xl font-bold text-primary">{pendingHomework.length}</p>
          <p className="text-xs text-muted-foreground">Homework</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Quick Actions</h3>
        
        <Card 
          className="p-4 cursor-pointer hover:bg-accent transition-colors"
          onClick={() => navigate('/parent/attendance')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Attendance</p>
              <p className="text-sm text-muted-foreground">View attendance history</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>

        <Card 
          className="p-4 cursor-pointer hover:bg-accent transition-colors"
          onClick={() => navigate('/parent/homework')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Homework</p>
              <p className="text-sm text-muted-foreground">{pendingHomework.length} pending assignments</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>

        <Card 
          className="p-4 cursor-pointer hover:bg-accent transition-colors"
          onClick={() => navigate('/parent/announcements')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Announcements</p>
              <p className="text-sm text-muted-foreground">{recentAnnouncements.length} recent updates</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>
      </div>

      {/* Recent Announcements Preview */}
      {recentAnnouncements.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Latest Updates</h3>
          {recentAnnouncements.slice(0, 2).map((announcement) => (
            <Card key={announcement.id} className="p-4">
              <div className="flex items-start gap-3">
                {announcement.isPinned && (
                  <span className="px-2 py-0.5 bg-warning/10 text-warning text-xs font-medium rounded">
                    Pinned
                  </span>
                )}
                <div className="flex-1">
                  <p className="font-medium text-foreground">{announcement.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                    {announcement.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new Date(announcement.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ParentDashboard;
