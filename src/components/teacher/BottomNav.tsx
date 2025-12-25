import React from 'react';
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import { Home, Users, Calendar, BookOpen, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

const TeacherBottomNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/teacher', icon: Home, label: 'Home' },
    { path: '/teacher/students', icon: Users, label: 'Students' },
    { path: '/teacher/attendance', icon: Calendar, label: 'Attendance' },
    { path: '/teacher/homework', icon: BookOpen, label: 'Homework' },
    { path: '/teacher/announcements', icon: Bell, label: 'Updates' },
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
                "flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive && "stroke-[2.5]")} />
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

export default TeacherBottomNav;
