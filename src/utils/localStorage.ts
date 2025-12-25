import { AuthState, Student, Teacher, Parent, AttendanceRecord, Homework, Announcement } from '@/types';

const KEYS = {
  AUTH: 'tps_auth',
  STUDENTS: 'tps_students',
  TEACHERS: 'tps_teachers',
  PARENTS: 'tps_parents',
  ATTENDANCE: 'tps_attendance',
  HOMEWORK: 'tps_homework',
  ANNOUNCEMENTS: 'tps_announcements',
  LAST_VIEWED: 'tps_last_viewed',
};

// Auth
export const getAuth = (): AuthState => {
  const data = localStorage.getItem(KEYS.AUTH);
  return data
    ? JSON.parse(data)
    : { isAuthenticated: false, role: null, userId: null, schoolId: null, branchId: null, programId: null };
};

export const setAuth = (auth: AuthState): void => {
  localStorage.setItem(KEYS.AUTH, JSON.stringify(auth));
};

export const clearAuth = (): void => {
  localStorage.removeItem(KEYS.AUTH);
};

// Students
export const getStudents = (): Student[] => {
  const data = localStorage.getItem(KEYS.STUDENTS);
  return data ? JSON.parse(data) : [];
};

export const setStudents = (students: Student[]): void => {
  localStorage.setItem(KEYS.STUDENTS, JSON.stringify(students));
};

export const addStudent = (student: Student): void => {
  const students = getStudents();
  students.push(student);
  setStudents(students);
};

export const updateStudent = (id: string, updates: Partial<Student>): void => {
  const students = getStudents();
  const index = students.findIndex((s) => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updates };
    setStudents(students);
  }
};

export const deleteStudent = (id: string): void => {
  const students = getStudents().filter((s) => s.id !== id);
  setStudents(students);
};

// Teachers
export const getTeachers = (): Teacher[] => {
  const data = localStorage.getItem(KEYS.TEACHERS);
  return data ? JSON.parse(data) : [];
};

export const setTeachers = (teachers: Teacher[]): void => {
  localStorage.setItem(KEYS.TEACHERS, JSON.stringify(teachers));
};

export const addTeacher = (teacher: Teacher): void => {
  const teachers = getTeachers();
  teachers.push(teacher);
  setTeachers(teachers);
};

export const updateTeacher = (id: string, updates: Partial<Teacher>): void => {
  const teachers = getTeachers();
  const index = teachers.findIndex((t) => t.id === id);
  if (index !== -1) {
    teachers[index] = { ...teachers[index], ...updates };
    setTeachers(teachers);
  }
};

export const deleteTeacher = (id: string): void => {
  const teachers = getTeachers().filter((t) => t.id !== id);
  setTeachers(teachers);
};

// Parents
export const getParents = (): Parent[] => {
  const data = localStorage.getItem(KEYS.PARENTS);
  return data ? JSON.parse(data) : [];
};

export const setParents = (parents: Parent[]): void => {
  localStorage.setItem(KEYS.PARENTS, JSON.stringify(parents));
};

// Attendance
export const getAttendance = (): AttendanceRecord[] => {
  const data = localStorage.getItem(KEYS.ATTENDANCE);
  return data ? JSON.parse(data) : [];
};

export const setAttendance = (records: AttendanceRecord[]): void => {
  localStorage.setItem(KEYS.ATTENDANCE, JSON.stringify(records));
};

export const addAttendanceRecords = (records: AttendanceRecord[]): void => {
  const existing = getAttendance();
  // Remove existing records for the same date/student combo
  const filtered = existing.filter(
    (e) => !records.some((r) => r.studentId === e.studentId && r.date === e.date)
  );
  setAttendance([...filtered, ...records]);
};

// Homework
export const getHomework = (): Homework[] => {
  const data = localStorage.getItem(KEYS.HOMEWORK);
  return data ? JSON.parse(data) : [];
};

export const setHomework = (homework: Homework[]): void => {
  localStorage.setItem(KEYS.HOMEWORK, JSON.stringify(homework));
};

export const addHomework = (hw: Homework): void => {
  const homework = getHomework();
  homework.push(hw);
  setHomework(homework);
};

// Announcements
export const getAnnouncements = (): Announcement[] => {
  const data = localStorage.getItem(KEYS.ANNOUNCEMENTS);
  return data ? JSON.parse(data) : [];
};

export const setAnnouncements = (announcements: Announcement[]): void => {
  localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
};

export const addAnnouncement = (announcement: Announcement): void => {
  const announcements = getAnnouncements();
  announcements.unshift(announcement);
  setAnnouncements(announcements);
};

// Last Viewed (for notification badges)
export const getLastViewed = (): Record<string, string> => {
  const data = localStorage.getItem(KEYS.LAST_VIEWED);
  return data ? JSON.parse(data) : {};
};

export const setLastViewed = (key: string, timestamp: string): void => {
  const lastViewed = getLastViewed();
  lastViewed[key] = timestamp;
  localStorage.setItem(KEYS.LAST_VIEWED, JSON.stringify(lastViewed));
};

// Generate unique student ID
export const generateStudentId = (schoolId: string): string => {
  const prefix = schoolId.toUpperCase().slice(0, 3);
  const year = new Date().getFullYear().toString().slice(-2);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}${year}${random}`;
};

// Generate unique ID
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
