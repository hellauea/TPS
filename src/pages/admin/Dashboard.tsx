import React from 'react';
import { Building2, Users, GraduationCap, Bell } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { getStudents, getTeachers, getAnnouncements } from '@/utils/localStorage';
import { schools } from '@/data/schools';

const AdminDashboard: React.FC = () => {
  const students = getStudents();
  const teachers = getTeachers();
  const announcements = getAnnouncements();

  const stats = [
    { label: 'Schools', value: schools.length, icon: Building2, color: 'text-primary' },
    { label: 'Students', value: students.length, icon: Users, color: 'text-success' },
    { label: 'Teachers', value: teachers.length, icon: GraduationCap, color: 'text-warning' },
    { label: 'Announcements', value: announcements.length, icon: Bell, color: 'text-accent-foreground' },
  ];

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-accent flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h2 className="font-semibold text-foreground mb-4">Schools Overview</h2>
        <div className="space-y-3">
          {schools.map((school) => {
            const schoolStudents = students.filter((s) => s.schoolId === school.id).length;
            const schoolTeachers = teachers.filter((t) => t.schoolId === school.id).length;
            return (
              <div key={school.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{school.name}</p>
                  <p className="text-xs text-muted-foreground">{school.branches[0]?.programs.length} programs</p>
                </div>
                <div className="text-right text-sm">
                  <p className="text-foreground">{schoolStudents} students</p>
                  <p className="text-muted-foreground">{schoolTeachers} teachers</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;
