import React from 'react';
import { Bell, Pin } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { getAnnouncements } from '@/utils/localStorage';

const AdminAnnouncements: React.FC = () => {
  const announcements = getAnnouncements();

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-foreground">Announcements</h1>
      <div className="space-y-3">
        {announcements.map((a) => (
          <Card key={a.id} className={`p-4 ${a.isPinned ? 'border-warning/50' : ''}`}>
            <div className="flex items-start gap-2">
              {a.isPinned && <Pin className="w-4 h-4 text-warning" />}
              <div className="flex-1">
                <p className="font-medium text-foreground">{a.title}</p>
                <p className="text-sm text-muted-foreground line-clamp-2">{a.message}</p>
                <p className="text-xs text-muted-foreground mt-2">By {a.createdByName} • {new Date(a.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminAnnouncements;
