import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, MapPin, BookOpen, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { schools, getSchool, getBranch } from '@/data/schools';
import { SchoolId, UserRole } from '@/types';

type Step = 'school' | 'branch' | 'program';

const SelectSchool: React.FC = () => {
  const navigate = useNavigate();

  // 🔑 READ FROM SESSION (FAKE OTP FLOW)
  const role = (sessionStorage.getItem("selectedRole") as UserRole) || 'parent';

  const [step, setStep] = useState<Step>('school');
  const [selectedSchool, setSelectedSchool] = useState<SchoolId | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  const school = selectedSchool ? getSchool(selectedSchool) : null;
  const branch = selectedSchool && selectedBranch
    ? getBranch(selectedSchool, selectedBranch)
    : null;

  const handleSchoolSelect = (schoolId: SchoolId) => {
    setSelectedSchool(schoolId);
    const data = getSchool(schoolId);

    if (data?.branches.length === 1) {
      setSelectedBranch(data.branches[0].id);
      setStep('program');
    } else {
      setStep('branch');
    }
  };

  const handleBranchSelect = (branchId: string) => {
    setSelectedBranch(branchId);
    setStep('program');
  };

  const handleProgramSelect = (programId: string) => {
    if (!selectedSchool || !selectedBranch) return;

    // 💾 SAVE SELECTION
    sessionStorage.setItem("selectedSchool", selectedSchool);
    sessionStorage.setItem("selectedBranch", selectedBranch);
    sessionStorage.setItem("selectedProgram", programId);

    // 🚀 NAVIGATE BY ROLE
    if (role === 'parent') navigate('/parent');
    else if (role === 'teacher') navigate('/teacher');
    else navigate('/admin');
  };

  const handleBack = () => {
    if (step === 'program') {
      if (school?.branches.length === 1) {
        setStep('school');
        setSelectedSchool(null);
        setSelectedBranch(null);
      } else {
        setStep('branch');
        setSelectedBranch(null);
      }
    } else if (step === 'branch') {
      setStep('school');
      setSelectedSchool(null);
    } else {
      navigate(-1);
    }
  };

  const stepLabels = {
    school: 'Select School',
    branch: 'Select Branch',
    program: 'Select Program',
  };

  const stepIcons = {
    school: Building2,
    branch: MapPin,
    program: BookOpen,
  };

  const StepIcon = stepIcons[step];

  return (
    <div className="min-h-screen bg-background flex flex-col p-6">
      <button
        onClick={handleBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      <div className="flex-1 flex flex-col mt-8 max-w-sm mx-auto w-full">
        <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-6">
          <StepIcon className="w-8 h-8 text-primary" />
        </div>

        <h1 className="text-2xl font-bold mb-2">
          {stepLabels[step]}
        </h1>

        <p className="text-muted-foreground mb-8">
          {step === 'school' && 'Choose your school'}
          {step === 'branch' && `Choose branch at ${school?.shortName}`}
          {step === 'program' && `Choose program at ${branch?.name}`}
        </p>

        <div className="space-y-3">
          {step === 'school' && schools.map((s) => (
            <Card
              key={s.id}
              className="p-4 cursor-pointer hover:bg-accent"
              onClick={() => handleSchoolSelect(s.id)}
            >
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {s.branches.length} branches
                  </p>
                </div>
                <ChevronRight />
              </div>
            </Card>
          ))}

          {step === 'branch' && school?.branches.map((b) => (
            <Card
              key={b.id}
              className="p-4 cursor-pointer hover:bg-accent"
              onClick={() => handleBranchSelect(b.id)}
            >
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">{b.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {b.programs.length} programs
                  </p>
                </div>
                <ChevronRight />
              </div>
            </Card>
          ))}

          {step === 'program' && branch?.programs.map((p) => (
            <Card
              key={p.id}
              className="p-4 cursor-pointer hover:bg-accent"
              onClick={() => handleProgramSelect(p.id)}
            >
              <div className="flex justify-between">
                <p className="font-semibold">{p.name}</p>
                <ChevronRight />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SelectSchool;
