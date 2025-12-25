import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addStudent } from "@/utils/localStorage";
import { schools } from "@/data/schools";

const AddStudent: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [parentMobile, setParentMobile] = useState("");
  const [schoolId, setSchoolId] = useState("");
  const [branchId, setBranchId] = useState("");
  const [programId, setProgramId] = useState("");

  const selectedSchool = schools.find(s => s.id === schoolId);
  const selectedBranch = selectedSchool?.branches.find(b => b.id === branchId);

  const handleSave = () => {
    if (!name || !schoolId || !branchId || !programId || !parentMobile) return;

    addStudent({
      id: crypto.randomUUID(),
      name,
      studentId: `TPS${Date.now()}`,
      schoolId,
      branchId,
      programId,
      parentMobile, // 🔥 THIS LINKS TO PARENT
    });

    navigate("/admin/students");
  };

  return (
    <div className="max-w-lg">
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold">Add Student</h2>
          <p className="text-sm text-muted-foreground">
            Student will be visible to the linked parent
          </p>
        </div>

        {/* Student Name */}
        <div className="space-y-2">
          <Label>Student Name</Label>
          <Input
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Parent Mobile */}
        <div className="space-y-2">
          <Label>Parent Mobile Number</Label>
          <Input
            placeholder="+91XXXXXXXXXX"
            value={parentMobile}
            onChange={(e) => setParentMobile(e.target.value)}
          />
        </div>

        {/* School */}
        <div className="space-y-2">
          <Label>School</Label>
          <select
            className="w-full rounded-md border px-3 py-2"
            value={schoolId}
            onChange={(e) => {
              setSchoolId(e.target.value);
              setBranchId("");
              setProgramId("");
            }}
          >
            <option value="">Select school</option>
            {schools.map(s => (
              <option key={s.id} value={s.id}>{s.shortName}</option>
            ))}
          </select>
        </div>

        {/* Branch */}
        {selectedSchool && (
          <div className="space-y-2">
            <Label>Branch</Label>
            <select
              className="w-full rounded-md border px-3 py-2"
              value={branchId}
              onChange={(e) => {
                setBranchId(e.target.value);
                setProgramId("");
              }}
            >
              <option value="">Select branch</option>
              {selectedSchool.branches.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        )}

        {/* Program */}
        {selectedBranch && (
          <div className="space-y-2">
            <Label>Program</Label>
            <select
              className="w-full rounded-md border px-3 py-2"
              value={programId}
              onChange={(e) => setProgramId(e.target.value)}
            >
              <option value="">Select program</option>
              {selectedBranch.programs.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => navigate("/admin/students")}
          >
            Cancel
          </Button>
          <Button
            className="flex-1"
            onClick={handleSave}
          >
            Save Student
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AddStudent;
