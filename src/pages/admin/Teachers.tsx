import React from 'react';
import { GraduationCap, Plus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getTeachers } from '@/utils/localStorage';
import { getSchool } from '@/data/schools';

const AdminTeachers: React.FC = () => {
  const teachers = getTeachers();

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Teachers</h1>
        <Button size="sm"><Plus className="w-4 h-4 mr-1" />Add</Button>
      </div>
      <div className="grid gap-3">
        {teachers.map((teacher) => {
          const school = getSchool(teacher.schoolId);
          return (
            <Card key={teacher.id} className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{teacher.name}</p>
                  <p className="text-xs text-muted-foreground">{school?.shortName} • {teacher.assignedPrograms.length} programs</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AdminTeachers;
