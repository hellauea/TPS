import React from 'react';
import { Pin, Bell } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { getAnnouncements, setLastViewed } from '@/utils/localStorage';

const ParentAnnouncements: React.FC = () => {
  const { schoolId, branchId, programId } = useAuth();

  React.useEffect(() => {
    setLastViewed('announcements', new Date().toISOString());
  }, []);

  const allAnnouncements = getAnnouncements();
  
  // Filter announcements for this school/branch/program
  const announcements = allAnnouncements.filter((a) => {
    if (a.schoolId !== schoolId) return false;
    if (a.branchId && a.branchId !== branchId) return false;
    if (a.programId && a.programId !== programId) return false;
    return true;
  });

  // Sort: pinned first, then by date
  const sortedAnnouncements = [...announcements].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      const hours = Math.floor(diff / (1000 * 60 * 60));
      if (hours === 0) {
        const minutes = Math.floor(diff / (1000 * 60));
        return `${minutes}m ago`;
      }
      return `${hours}h ago`;
    }
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge variant="default" className="text-xs">School</Badge>;
      case 'teacher':
        return <Badge variant="secondary" className="text-xs">Teacher</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Announcements</h1>
        <p className="text-muted-foreground text-sm">{announcements.length} updates</p>
      </div>

      {/* Announcements List */}
      {sortedAnnouncements.length === 0 ? (
        <Card className="p-8 text-center">
          <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No announcements yet</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {sortedAnnouncements.map((announcement) => (
            <Card
              key={announcement.id}
              className={`p-4 ${announcement.isPinned ? 'border-warning/50 bg-warning/5' : ''}`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {announcement.isPinned && (
                      <Pin className="w-4 h-4 text-warning" />
                    )}
                    <h3 className="font-semibold text-foreground">{announcement.title}</h3>
                  </div>
                  {getRoleBadge(announcement.createdByRole)}
                </div>

                <p className="text-sm text-muted-foreground">
                  {announcement.message}
                </p>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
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

export default ParentAnnouncements;
