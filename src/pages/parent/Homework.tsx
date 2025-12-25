import React from 'react';
import { Calendar, User, BookOpen, Palette, PartyPopper, Baby } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { getHomework, setLastViewed } from '@/utils/localStorage';
import { cn } from '@/lib/utils';

const ParentHomework: React.FC = () => {
  const { programId } = useAuth();

  React.useEffect(() => {
    setLastViewed('homework', new Date().toISOString());
  }, []);

  const allHomework = getHomework();
  const homework = allHomework.filter((h) => h.programId === programId);

  // Sort by due date
  const sortedHomework = [...homework].sort(
    (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'academic':
        return BookOpen;
      case 'craft':
        return Palette;
      case 'event':
        return PartyPopper;
      case 'daycare':
        return Baby;
      default:
        return BookOpen;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'academic':
        return 'bg-primary/10 text-primary';
      case 'craft':
        return 'bg-warning/10 text-warning';
      case 'event':
        return 'bg-success/10 text-success';
      case 'daycare':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getDueDateStatus = (dueDate: string) => {
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diff < 0) return { label: 'Overdue', color: 'destructive' as const };
    if (diff === 0) return { label: 'Due Today', color: 'destructive' as const };
    if (diff === 1) return { label: 'Due Tomorrow', color: 'default' as const };
    if (diff <= 3) return { label: `Due in ${diff} days`, color: 'secondary' as const };
    return { label: new Date(dueDate).toLocaleDateString(), color: 'outline' as const };
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Homework</h1>
        <p className="text-muted-foreground text-sm">{sortedHomework.length} assignments</p>
      </div>

      {/* Homework List */}
      {sortedHomework.length === 0 ? (
        <Card className="p-8 text-center">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No homework assigned yet</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {sortedHomework.map((hw) => {
            const TypeIcon = getTypeIcon(hw.type);
            const dueStatus = getDueDateStatus(hw.dueDate);

            return (
              <Card key={hw.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    getTypeColor(hw.type)
                  )}>
                    <TypeIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-foreground">{hw.title}</h3>
                      <Badge variant={dueStatus.color} className="shrink-0 text-xs">
                        {dueStatus.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {hw.description}
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{hw.assignedByName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>Due: {new Date(hw.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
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

export default ParentHomework;
