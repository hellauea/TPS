import React from 'react';
import { Building2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { schools } from '@/data/schools';
import { getStudents, getTeachers } from '@/utils/localStorage';

const AdminSchools: React.FC = () => {
  const students = getStudents();
  const teachers = getTeachers();

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-foreground">Schools</h1>
      <div className="grid gap-4">
        {schools.map((school) => {
          const schoolStudents = students.filter((s) => s.schoolId === school.id).length;
          const schoolTeachers = teachers.filter((t) => t.schoolId === school.id).length;
          return (
            <Card key={school.id} className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{school.name}</h3>
                  <p className="text-sm text-muted-foreground">{school.branches.length} branch(es)</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {school.branches[0]?.programs.map((p) => (
                      <span key={p.id} className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded">
                        {p.name}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">
                    {schoolStudents} students • {schoolTeachers} teachers
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AdminSchools;
