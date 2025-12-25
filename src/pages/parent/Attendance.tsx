import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { getStudents, getAttendance } from '@/utils/localStorage';
import { cn } from '@/lib/utils';

const ParentAttendance: React.FC = () => {
  const { schoolId, branchId, programId } = useAuth();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const students = getStudents();
  const attendance = getAttendance();

  const child = students.find(
    (s) => s.schoolId === schoolId && s.branchId === branchId && s.programId === programId
  );

  const childAttendance = child ? attendance.filter((a) => a.studentId === child.id) : [];

  // Calendar logic
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getAttendanceForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return childAttendance.find((a) => a.date === dateStr);
  };

  const navigateMonth = (direction: number) => {
    setCurrentMonth(new Date(year, month + direction, 1));
  };

  // Calculate stats
  const monthAttendance = childAttendance.filter((a) => 
    a.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)
  );
  const presentDays = monthAttendance.filter((a) => a.status === 'present').length;
  const absentDays = monthAttendance.filter((a) => a.status === 'absent').length;
  const totalDays = presentDays + absentDays;
  const attendancePercent = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
        <p className="text-muted-foreground text-sm">{child?.name}'s attendance record</p>
      </div>

      {/* Stats */}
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
          <p className="text-2xl font-bold text-primary">{attendancePercent}%</p>
          <p className="text-xs text-muted-foreground">Rate</p>
        </Card>
      </div>

      {/* Calendar */}
      <Card className="p-4">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="icon" onClick={() => navigateMonth(-1)}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h2 className="font-semibold text-foreground">
            {monthNames[month]} {year}
          </h2>
          <Button variant="ghost" size="icon" onClick={() => navigateMonth(1)}>
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map((day) => (
            <div key={day} className="text-center text-xs text-muted-foreground font-medium py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for days before month starts */}
          {Array.from({ length: startingDay }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {/* Days of the month */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const record = getAttendanceForDate(day);
            const date = new Date(year, month, day);
            const isWeekend = date.getDay() === 0 || date.getDay() === 6;
            const isToday = new Date().toDateString() === date.toDateString();
            const isFuture = date > new Date();

            return (
              <div
                key={day}
                className={cn(
                  "aspect-square flex flex-col items-center justify-center rounded-lg text-sm relative",
                  isToday && "ring-2 ring-primary",
                  isWeekend && "bg-muted/50",
                  record?.status === 'present' && "bg-success/10",
                  record?.status === 'absent' && "bg-destructive/10"
                )}
              >
                <span className={cn(
                  "font-medium",
                  isFuture && "text-muted-foreground",
                  record?.status === 'present' && "text-success",
                  record?.status === 'absent' && "text-destructive"
                )}>
                  {day}
                </span>
                {record && (
                  <div className="absolute bottom-1">
                    {record.status === 'present' ? (
                      <Check className="w-3 h-3 text-success" />
                    ) : (
                      <X className="w-3 h-3 text-destructive" />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-success/20 flex items-center justify-center">
            <Check className="w-3 h-3 text-success" />
          </div>
          <span className="text-muted-foreground">Present</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-destructive/20 flex items-center justify-center">
            <X className="w-3 h-3 text-destructive" />
          </div>
          <span className="text-muted-foreground">Absent</span>
        </div>
      </div>
    </div>
  );
};

export default ParentAttendance;
