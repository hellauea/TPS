import React from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { User, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getStudents } from "@/utils/localStorage";
import { getSchool, getProgram } from "@/data/schools";

const AdminStudents: React.FC = () => {
  const students = getStudents();
  const navigate = useNavigate();
  const location = useLocation();

  const isAddPage = location.pathname.endsWith("/add");

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Students</h1>

        {!isAddPage && (
          <Button size="sm" onClick={() => navigate("add")}>
            <Plus className="w-4 h-4 mr-1" />
            Add
          </Button>
        )}
      </div>

      {/* ✅ CHILD ROUTE RENDERS HERE */}
      <Outlet />

      {!isAddPage && (
        <div className="grid gap-3">
          {students.map((student) => {
            const school = getSchool(student.schoolId);
            const program = getProgram(
              student.schoolId,
              student.branchId,
              student.programId
            );

            return (
              <Card key={student.id} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">
                      {student.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {student.studentId} • {school?.shortName} • {program?.name}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminStudents;
