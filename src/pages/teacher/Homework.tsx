import React, { useState } from 'react';
import { Plus, BookOpen, Calendar, Send } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { getHomework, addHomework, generateId, getTeachers } from '@/utils/localStorage';
import { getProgram } from '@/data/schools';
import { Homework } from '@/types';

const TeacherHomework: React.FC = () => {
  const { schoolId, branchId, programId, userId } = useAuth();
  const { toast } = useToast();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [type, setType] = useState<'academic' | 'daycare' | 'craft' | 'event'>('academic');

  const allHomework = getHomework();
  const teachers = getTeachers();
  const program = schoolId && branchId && programId ? getProgram(schoolId, branchId, programId) : null;
  const teacher = teachers.find((t) => t.id === userId) || teachers[0];

  const homework = allHomework.filter((h) => h.programId === programId);
  const sortedHomework = [...homework].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !dueDate || !schoolId || !branchId || !programId) {
      toast({
        title: 'Error',
        description: 'Please fill all fields',
        variant: 'destructive',
      });
      return;
    }

    const newHomework: Homework = {
      id: generateId(),
      title,
      description,
      programId,
      schoolId,
      branchId,
      dueDate,
      assignedBy: userId || 'teacher',
      assignedByName: teacher?.name || 'Teacher',
      createdAt: new Date().toISOString(),
      type,
    };

    addHomework(newHomework);

    toast({
      title: 'Homework Assigned',
      description: 'Parents have been notified',
    });

    setTitle('');
    setDescription('');
    setDueDate('');
    setType('academic');
    setIsDialogOpen(false);
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Homework</h1>
          <p className="text-muted-foreground text-sm">{program?.name}</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm mx-4">
            <DialogHeader>
              <DialogTitle>Assign Homework</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="text-sm font-medium text-foreground">Title</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Color the shapes"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Description</label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detailed instructions..."
                  className="mt-1"
                  rows={3}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Type</label>
                <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="academic">Academic</SelectItem>
                    <SelectItem value="craft">Craft</SelectItem>
                    <SelectItem value="daycare">Day Care</SelectItem>
                    <SelectItem value="event">Event</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Due Date</label>
                <Input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  min={minDate}
                  className="mt-1"
                />
              </div>
              <Button type="submit" className="w-full">
                <Send className="w-4 h-4 mr-2" />
                Assign Homework
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Homework List */}
      {sortedHomework.length === 0 ? (
        <Card className="p-8 text-center">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No homework assigned yet</p>
          <Button className="mt-4" onClick={() => setIsDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Assign First Homework
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {sortedHomework.map((hw) => (
            <Card key={hw.id} className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground">{hw.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                    {hw.description}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <span className="px-2 py-0.5 bg-accent rounded capitalize">{hw.type}</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Due: {new Date(hw.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherHomework;
