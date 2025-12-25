import React from 'react';
import { User, Phone } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { getStudents } from '@/utils/localStorage';
import { getProgram } from '@/data/schools';

const TeacherStudents: React.FC = () => {
  const { schoolId, branchId, programId } = useAuth();

  const students = getStudents();
  const program = schoolId && branchId && programId ? getProgram(schoolId, branchId, programId) : null;

  const programStudents = students.filter(
    (s) => s.schoolId === schoolId && s.branchId === branchId && s.programId === programId
  );

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Students</h1>
        <p className="text-muted-foreground text-sm">{program?.name} • {programStudents.length} students</p>
      </div>

      {/* Student List */}
      {programStudents.length === 0 ? (
        <Card className="p-8 text-center">
          <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No students enrolled yet</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {programStudents.map((student) => (
            <Card key={student.id} className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground">{student.name}</h3>
                  <p className="text-sm text-muted-foreground">ID: {student.studentId}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>Parent: {student.parentName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Phone className="w-4 h-4" />
                  <span>+91 {student.parentMobile}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherStudents;
