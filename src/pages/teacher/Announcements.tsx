import React, { useState } from 'react';
import { Plus, Bell, Send, Pin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { getAnnouncements, addAnnouncement, generateId, getTeachers } from '@/utils/localStorage';
import { getProgram } from '@/data/schools';
import { Announcement } from '@/types';

const TeacherAnnouncements: React.FC = () => {
  const { schoolId, branchId, programId, userId } = useAuth();
  const { toast } = useToast();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const allAnnouncements = getAnnouncements();
  const teachers = getTeachers();
  const program = schoolId && branchId && programId ? getProgram(schoolId, branchId, programId) : null;
  const teacher = teachers.find((t) => t.id === userId) || teachers[0];

  const announcements = allAnnouncements.filter(
    (a) => a.schoolId === schoolId && (!a.programId || a.programId === programId)
  );

  const sortedAnnouncements = [...announcements].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !message || !schoolId || !programId) {
      toast({
        title: 'Error',
        description: 'Please fill all fields',
        variant: 'destructive',
      });
      return;
    }

    const newAnnouncement: Announcement = {
      id: generateId(),
      title,
      message,
      schoolId,
      branchId: branchId || undefined,
      programId,
      isPinned: false,
      createdBy: userId || 'teacher',
      createdByName: teacher?.name || 'Teacher',
      createdByRole: 'teacher',
      createdAt: new Date().toISOString(),
    };

    addAnnouncement(newAnnouncement);

    toast({
      title: 'Announcement Sent',
      description: 'Parents have been notified',
    });

    setTitle('');
    setMessage('');
    setIsDialogOpen(false);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Announcements</h1>
          <p className="text-muted-foreground text-sm">{program?.name}</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-1" />
              New
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm mx-4">
            <DialogHeader>
              <DialogTitle>Send Announcement</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="text-sm font-medium text-foreground">Title</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., PTM Notice"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Message</label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your announcement..."
                  className="mt-1"
                  rows={4}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                This will be sent to all parents in {program?.name}
              </p>
              <Button type="submit" className="w-full">
                <Send className="w-4 h-4 mr-2" />
                Send Announcement
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Announcements List */}
      {sortedAnnouncements.length === 0 ? (
        <Card className="p-8 text-center">
          <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No announcements yet</p>
          <Button className="mt-4" onClick={() => setIsDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Send First Announcement
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {sortedAnnouncements.map((announcement) => (
            <Card
              key={announcement.id}
              className={`p-4 ${announcement.isPinned ? 'border-warning/50 bg-warning/5' : ''}`}
            >
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  {announcement.isPinned && (
                    <Pin className="w-4 h-4 text-warning shrink-0" />
                  )}
                  <h3 className="font-semibold text-foreground flex-1">{announcement.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{announcement.message}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                  <span>By {announcement.createdByName}</span>
                  <span>{formatDate(announcement.createdAt)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherAnnouncements;
