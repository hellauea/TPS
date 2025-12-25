import { School, SchoolId } from '@/types';

export const schools: School[] = [
  {
    id: 'tps',
    name: 'Twinkling Petals',
    shortName: 'TPS',
    branches: [
      {
        id: 'tps-main',
        name: 'Main Branch',
        schoolId: 'tps',
        programs: [
          { id: 'tps-playgroup', name: 'Playgroup', branchId: 'tps-main', schoolId: 'tps' },
          { id: 'tps-nursery', name: 'Nursery', branchId: 'tps-main', schoolId: 'tps' },
          { id: 'tps-lkg', name: 'LKG', branchId: 'tps-main', schoolId: 'tps' },
          { id: 'tps-ukg', name: 'UKG', branchId: 'tps-main', schoolId: 'tps' },
          { id: 'tps-daycare', name: 'Day Care', branchId: 'tps-main', schoolId: 'tps' },
        ],
      },
    ],
  },
  {
    id: 'ljdps1',
    name: 'Little Junior DPS - Branch 1',
    shortName: 'LJ DPS 1',
    branches: [
      {
        id: 'ljdps1-main',
        name: 'Branch 1',
        schoolId: 'ljdps1',
        programs: [
          { id: 'ljdps1-preschool', name: 'Preschool', branchId: 'ljdps1-main', schoolId: 'ljdps1' },
          { id: 'ljdps1-m1', name: 'Montessori 1', branchId: 'ljdps1-main', schoolId: 'ljdps1' },
          { id: 'ljdps1-m2', name: 'Montessori 2', branchId: 'ljdps1-main', schoolId: 'ljdps1' },
          { id: 'ljdps1-m3', name: 'Montessori 3', branchId: 'ljdps1-main', schoolId: 'ljdps1' },
          { id: 'ljdps1-daycare', name: 'Day Care', branchId: 'ljdps1-main', schoolId: 'ljdps1' },
        ],
      },
    ],
  },
  {
    id: 'ljdps2',
    name: 'Little Junior DPS - Branch 2',
    shortName: 'LJ DPS 2',
    branches: [
      {
        id: 'ljdps2-main',
        name: 'Branch 2',
        schoolId: 'ljdps2',
        programs: [
          { id: 'ljdps2-preschool', name: 'Preschool', branchId: 'ljdps2-main', schoolId: 'ljdps2' },
          { id: 'ljdps2-m1', name: 'Montessori 1', branchId: 'ljdps2-main', schoolId: 'ljdps2' },
          { id: 'ljdps2-m2', name: 'Montessori 2', branchId: 'ljdps2-main', schoolId: 'ljdps2' },
          { id: 'ljdps2-m3', name: 'Montessori 3', branchId: 'ljdps2-main', schoolId: 'ljdps2' },
          { id: 'ljdps2-daycare', name: 'Day Care', branchId: 'ljdps2-main', schoolId: 'ljdps2' },
        ],
      },
    ],
  },
];

export const getSchool = (id: SchoolId): School | undefined => {
  return schools.find((s) => s.id === id);
};

export const getBranch = (schoolId: SchoolId, branchId: string) => {
  const school = getSchool(schoolId);
  return school?.branches.find((b) => b.id === branchId);
};

export const getProgram = (schoolId: SchoolId, branchId: string, programId: string) => {
  const branch = getBranch(schoolId, branchId);
  return branch?.programs.find((p) => p.id === programId);
};
