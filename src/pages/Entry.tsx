import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, GraduationCap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserRole } from '@/types';

const Entry: React.FC = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: UserRole) => {
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
            <span className="text-3xl font-bold text-primary-foreground">TPS</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">TPS Connect</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Twinkling Petals & Little Junior DPS
          </p>
        </div>

        {/* Role Selection */}
        <div className="space-y-4">
          <p className="text-center text-sm text-muted-foreground mb-6">
            Select your role to continue
          </p>

          <Button
            variant="outline"
            className="w-full h-16 justify-start gap-4 text-left hover:bg-accent hover:border-primary transition-all"
            onClick={() => handleRoleSelect('parent')}
          >
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Parent</p>
              <p className="text-xs text-muted-foreground">View your child's updates</p>
            </div>
          </Button>

          <Button
            variant="outline"
            className="w-full h-16 justify-start gap-4 text-left hover:bg-accent hover:border-primary transition-all"
            onClick={() => handleRoleSelect('teacher')}
          >
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Teacher</p>
              <p className="text-xs text-muted-foreground">Manage your class</p>
            </div>
          </Button>

          <Button
            variant="outline"
            className="w-full h-16 justify-start gap-4 text-left hover:bg-accent hover:border-primary transition-all"
            onClick={() => handleRoleSelect('admin')}
          >
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Admin</p>
              <p className="text-xs text-muted-foreground">School administration</p>
            </div>
          </Button>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-12">
          School Communication App
        </p>
      </div>
    </div>
  );
};

export default Entry;
