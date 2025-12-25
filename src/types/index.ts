export type UserRole = 'parent' | 'teacher' | 'admin';

export type SchoolId = 'tps' | 'ljdps1' | 'ljdps2';

export interface School {
  id: SchoolId;
  name: string;
  shortName: string;
  branches: Branch[];
}

export interface Branch {
  id: string;
  name: string;
  schoolId: SchoolId;
  programs: Program[];
}

export interface Program {
  id: string;
  name: string;
  branchId: string;
  schoolId: SchoolId;
}

export interface Student {
  id: string;
  studentId: string;
  name: string;
  schoolId: SchoolId;
  branchId: string;
  programId: string;
  parentMobile: string;
  parentName: string;
  dateOfBirth?: string;
  createdAt: string;
}

export interface Teacher {
  id: string;
  name: string;
  mobile: string;
  schoolId: SchoolId;
  branchId: string;
  assignedPrograms: string[];
  createdAt: string;
}

export interface Parent {
  id: string;
  name: string;
  mobile: string;
  studentIds: string[];
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent';
  markedBy: string;
  markedAt: string;
}

export interface Homework {
  id: string;
  title: string;
  description: string;
  programId: string;
  schoolId: SchoolId;
  branchId: string;
  dueDate: string;
  assignedBy: string;
  assignedByName: string;
  createdAt: string;
  type: 'academic' | 'daycare' | 'craft' | 'event';
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  schoolId: SchoolId;
  branchId?: string;
  programId?: string;
  isPinned: boolean;
  createdBy: string;
  createdByName: string;
  createdByRole: UserRole;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  role: UserRole | null;
  userId: string | null;
  schoolId: SchoolId | null;
  branchId: string | null;
  programId: string | null;
}

export interface NotificationCount {
  announcements: number;
  homework: number;
}
