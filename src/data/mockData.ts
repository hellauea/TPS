import { Student, Teacher, Parent, AttendanceRecord, Homework, Announcement } from '@/types';
import {
  getStudents,
  setStudents,
  getTeachers,
  setTeachers,
  getParents,
  setParents,
  getAttendance,
  setAttendance,
  getHomework,
  setHomework,
  getAnnouncements,
  setAnnouncements,
} from '@/utils/localStorage';

const INIT_KEY = 'tps_initialized';

export const initializeMockData = (): void => {
  if (localStorage.getItem(INIT_KEY)) return;

  // Mock Students
  const students: Student[] = [
    {
      id: 's1',
      studentId: 'TPS25001',
      name: 'Aarav Sharma',
      schoolId: 'tps',
      branchId: 'tps-main',
      programId: 'tps-nursery',
      parentMobile: '9876543210',
      parentName: 'Rahul Sharma',
      createdAt: new Date().toISOString(),
    },
    {
      id: 's2',
      studentId: 'TPS25002',
      name: 'Ananya Gupta',
      schoolId: 'tps',
      branchId: 'tps-main',
      programId: 'tps-nursery',
      parentMobile: '9876543211',
      parentName: 'Priya Gupta',
      createdAt: new Date().toISOString(),
    },
    {
      id: 's3',
      studentId: 'TPS25003',
      name: 'Vihaan Patel',
      schoolId: 'tps',
      branchId: 'tps-main',
      programId: 'tps-lkg',
      parentMobile: '9876543212',
      parentName: 'Amit Patel',
      createdAt: new Date().toISOString(),
    },
    {
      id: 's4',
      studentId: 'LJD25001',
      name: 'Ishaan Reddy',
      schoolId: 'ljdps1',
      branchId: 'ljdps1-main',
      programId: 'ljdps1-m1',
      parentMobile: '9876543213',
      parentName: 'Sanjay Reddy',
      createdAt: new Date().toISOString(),
    },
    {
      id: 's5',
      studentId: 'LJD25002',
      name: 'Saanvi Kumar',
      schoolId: 'ljdps1',
      branchId: 'ljdps1-main',
      programId: 'ljdps1-m1',
      parentMobile: '9876543214',
      parentName: 'Meera Kumar',
      createdAt: new Date().toISOString(),
    },
  ];

  // Mock Teachers
  const teachers: Teacher[] = [
    {
      id: 't1',
      name: 'Ms. Kavitha Menon',
      mobile: '9988776655',
      schoolId: 'tps',
      branchId: 'tps-main',
      assignedPrograms: ['tps-nursery', 'tps-lkg'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 't2',
      name: 'Ms. Sunita Verma',
      mobile: '9988776656',
      schoolId: 'tps',
      branchId: 'tps-main',
      assignedPrograms: ['tps-ukg', 'tps-playgroup'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 't3',
      name: 'Ms. Deepa Iyer',
      mobile: '9988776657',
      schoolId: 'ljdps1',
      branchId: 'ljdps1-main',
      assignedPrograms: ['ljdps1-m1', 'ljdps1-m2'],
      createdAt: new Date().toISOString(),
    },
  ];

  // Mock Parents
  const parents: Parent[] = [
    { id: 'p1', name: 'Rahul Sharma', mobile: '9876543210', studentIds: ['s1'], createdAt: new Date().toISOString() },
    { id: 'p2', name: 'Priya Gupta', mobile: '9876543211', studentIds: ['s2'], createdAt: new Date().toISOString() },
    { id: 'p3', name: 'Amit Patel', mobile: '9876543212', studentIds: ['s3'], createdAt: new Date().toISOString() },
    { id: 'p4', name: 'Sanjay Reddy', mobile: '9876543213', studentIds: ['s4'], createdAt: new Date().toISOString() },
    { id: 'p5', name: 'Meera Kumar', mobile: '9876543214', studentIds: ['s5'], createdAt: new Date().toISOString() },
  ];

  // Mock Attendance (last 7 days)
  const attendance: AttendanceRecord[] = [];
  const today = new Date();
  students.forEach((student) => {
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        attendance.push({
          id: `a-${student.id}-${i}`,
          studentId: student.id,
          date: date.toISOString().split('T')[0],
          status: Math.random() > 0.15 ? 'present' : 'absent',
          markedBy: 't1',
          markedAt: date.toISOString(),
        });
      }
    }
  });

  // Mock Homework
  const homework: Homework[] = [
    {
      id: 'hw1',
      title: 'Color the Animals',
      description: 'Complete the animal coloring worksheet. Color each animal with appropriate colors.',
      programId: 'tps-nursery',
      schoolId: 'tps',
      branchId: 'tps-main',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignedBy: 't1',
      assignedByName: 'Ms. Kavitha Menon',
      createdAt: new Date().toISOString(),
      type: 'academic',
    },
    {
      id: 'hw2',
      title: 'Learn ABC Song',
      description: 'Practice the ABC song at home. Parents please help your child memorize the alphabet.',
      programId: 'tps-nursery',
      schoolId: 'tps',
      branchId: 'tps-main',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignedBy: 't1',
      assignedByName: 'Ms. Kavitha Menon',
      createdAt: new Date().toISOString(),
      type: 'academic',
    },
    {
      id: 'hw3',
      title: 'Paper Craft - Butterfly',
      description: 'Create a colorful butterfly using the craft paper provided. Bring it to school on Monday.',
      programId: 'tps-lkg',
      schoolId: 'tps',
      branchId: 'tps-main',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignedBy: 't1',
      assignedByName: 'Ms. Kavitha Menon',
      createdAt: new Date().toISOString(),
      type: 'craft',
    },
    {
      id: 'hw4',
      title: 'Sensory Play Activity',
      description: 'Explore different textures at home - cotton, sand, water. Share your experience tomorrow.',
      programId: 'ljdps1-m1',
      schoolId: 'ljdps1',
      branchId: 'ljdps1-main',
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignedBy: 't3',
      assignedByName: 'Ms. Deepa Iyer',
      createdAt: new Date().toISOString(),
      type: 'daycare',
    },
  ];

  // Mock Announcements
  const announcements: Announcement[] = [
    {
      id: 'ann1',
      title: 'Annual Day Celebration',
      message: 'Dear Parents, We are excited to announce our Annual Day celebration on 15th January. All students are requested to participate. More details will follow soon.',
      schoolId: 'tps',
      isPinned: true,
      createdBy: 'admin',
      createdByName: 'School Admin',
      createdByRole: 'admin',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'ann2',
      title: 'Holiday Notice - Republic Day',
      message: 'The school will remain closed on 26th January for Republic Day. Regular classes will resume on 27th January.',
      schoolId: 'tps',
      isPinned: false,
      createdBy: 'admin',
      createdByName: 'School Admin',
      createdByRole: 'admin',
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'ann3',
      title: 'Parent-Teacher Meeting',
      message: 'PTM scheduled for Saturday, 20th January from 10 AM to 1 PM. Please confirm your attendance.',
      schoolId: 'tps',
      branchId: 'tps-main',
      programId: 'tps-nursery',
      isPinned: false,
      createdBy: 't1',
      createdByName: 'Ms. Kavitha Menon',
      createdByRole: 'teacher',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'ann4',
      title: 'New Activity Room',
      message: 'We are happy to announce that our new activity room is now open. Children will enjoy various creative activities.',
      schoolId: 'ljdps1',
      isPinned: true,
      createdBy: 'admin',
      createdByName: 'School Admin',
      createdByRole: 'admin',
      createdAt: new Date().toISOString(),
    },
  ];

  setStudents(students);
  setTeachers(teachers);
  setParents(parents);
  setAttendance(attendance);
  setHomework(homework);
  setAnnouncements(announcements);
  localStorage.setItem(INIT_KEY, 'true');
};
