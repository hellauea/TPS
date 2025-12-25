import React from 'react';
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import { Home, Calendar, BookOpen, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getAnnouncements, getHomework, getLastViewed } from '@/utils/localStorage';
import { useAuth } from '@/contexts/AuthContext';

const ParentBottomNav: React.FC = () => {
  const location = useLocation();
  const { programId } = useAuth();
  
  // Calculate notification counts
  const lastViewed = getLastViewed();
  const announcements = getAnnouncements();
  const homework = getHomework();
  
  const unreadAnnouncements = announcements.filter(
    (a) => (!a.programId || a.programId === programId) && 
    new Date(a.createdAt) > new Date(lastViewed['announcements'] || 0)
  ).length;
  
  const newHomework = homework.filter(
    (h) => h.programId === programId && 
    new Date(h.createdAt) > new Date(lastViewed['homework'] || 0)
  ).length;

  const navItems = [
    { path: '/parent', icon: Home, label: 'Home', badge: 0 },
    { path: '/parent/attendance', icon: Calendar, label: 'Attendance', badge: 0 },
    { path: '/parent/homework', icon: BookOpen, label: 'Homework', badge: newHomework },
    { path: '/parent/announcements', icon: Bell, label: 'Updates', badge: unreadAnnouncements },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-bottom z-50">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <RouterNavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-colors relative",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className="relative">
                <Icon className={cn("w-6 h-6", isActive && "stroke-[2.5]")} />
                {item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </div>
              <span className={cn("text-[10px] mt-1", isActive && "font-semibold")}>
                {item.label}
              </span>
            </RouterNavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default ParentBottomNav;
