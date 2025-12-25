import React, { useState } from 'react';
import { Check, X, Save, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { getStudents, getAttendance, addAttendanceRecords, generateId } from '@/utils/localStorage';
import { getProgram } from '@/data/schools';
import { AttendanceRecord } from '@/types';
import { cn } from '@/lib/utils';

const TeacherAttendance: React.FC = () => {
  const { schoolId, branchId, programId, userId } = useAuth();
  const { toast } = useToast();

  const students = getStudents();
  const existingAttendance = getAttendance();
  const program = schoolId && branchId && programId ? getProgram(schoolId, branchId, programId) : null;

  const programStudents = students.filter(
    (s) => s.schoolId === schoolId && s.branchId === branchId && s.programId === programId
  );

  const today = new Date().toISOString().split('T')[0];

  // Initialize attendance state from existing records or default to present
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent'>>(() => {
    const initial: Record<string, 'present' | 'absent'> = {};
    programStudents.forEach((student) => {
      const existing = existingAttendance.find(
        (a) => a.studentId === student.id && a.date === today
      );
      initial[student.id] = existing?.status || 'present';
    });
    return initial;
  });

  const [isSaving, setIsSaving] = useState(false);

  const toggleAttendance = (studentId: string) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === 'present' ? 'absent' : 'present',
    }));
  };

  const handleSave = () => {
    setIsSaving(true);

    const records: AttendanceRecord[] = programStudents.map((student) => ({
      id: generateId(),
      studentId: student.id,
      date: today,
      status: attendance[student.id],
      markedBy: userId || 'teacher',
      markedAt: new Date().toISOString(),
    }));

    addAttendanceRecords(records);

    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: 'Attendance Saved',
        description: `Marked attendance for ${programStudents.length} students`,
      });
    }, 500);
  };

  const presentCount = Object.values(attendance).filter((s) => s === 'present').length;
  const absentCount = Object.values(attendance).filter((s) => s === 'absent').length;

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Mark Attendance</h1>
        <p className="text-muted-foreground text-sm">
          {program?.name} • {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-3 text-center bg-success/10">
          <p className="text-2xl font-bold text-success">{presentCount}</p>
          <p className="text-xs text-muted-foreground">Present</p>
        </Card>
        <Card className="p-3 text-center bg-destructive/10">
          <p className="text-2xl font-bold text-destructive">{absentCount}</p>
          <p className="text-xs text-muted-foreground">Absent</p>
        </Card>
      </div>

      {/* Info Note */}
      {absentCount > 0 && (
        <Card className="p-3 bg-warning/10 border-warning/30">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            <p className="text-sm text-warning">
              Parents of absent students will be notified automatically
            </p>
          </div>
        </Card>
      )}

      {/* Student List */}
      <div className="space-y-2">
        {programStudents.map((student) => {
          const isPresent = attendance[student.id] === 'present';
          
          return (
            <Card
              key={student.id}
              className={cn(
                "p-4 transition-colors",
                isPresent ? "bg-success/5" : "bg-destructive/5"
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                    isPresent ? "bg-success/20" : "bg-destructive/20"
                  )}>
                    {isPresent ? (
                      <Check className="w-5 h-5 text-success" />
                    ) : (
                      <X className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground truncate">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.studentId}</p>
                  </div>
                </div>
                <Switch
                  checked={isPresent}
                  onCheckedChange={() => toggleAttendance(student.id)}
                />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Save Button */}
      <div className="sticky bottom-20 pt-4">
        <Button
          onClick={handleSave}
          className="w-full h-14 text-base font-semibold"
          disabled={isSaving}
        >
          <Save className="w-5 h-5 mr-2" />
          {isSaving ? 'Saving...' : 'Save Attendance'}
        </Button>
      </div>
    </div>
  );
};

export default TeacherAttendance;
