export type AcademicLevel = 'PhD' | 'DSc';

export type AcademicTitle = 'Dotsent' | 'Professor' | 'Akademik';

export interface Teacher {
  id: string;
  fullName: string;
  academicLevel: AcademicLevel;
  academicTitle?: AcademicTitle; // Optional academic title
  subjectId?: string; // Optional subject ID to indicate teacher's major
}

export interface Group {
  id: string;
  name: string;
}

export interface Room {
  id: string;
  name: string;
  buildingNumber: 'A' | 'B' | 'C';
  floor: number; // Added floor property
}

export type SubjectType = 'Ijtimoiy fanlar' | 'Tabiiy Fanlar' | 'Pedagogika' | 'Tarix' | 'Sanat' | 'Iqtisodiyot' | 'Filosofiya' | 'Muhandislik' | 'IT' | 'Biznes' | 'Tibbiyot' | 'computer-science' | 'science' | 'literature' | 'history' | 'math' | 'arts' | 'economics' | 'philosophy' | 'medicine' | 'business' | 'engineering';

export type LessonType = 'Ma\'ruza' | 'Seminar' | 'Labaratoriya' | 'Amaliy';

export interface Subject {
  id: string;
  name: string;
  type: SubjectType;
  lessonType?: LessonType;
}

export interface ClassSession {
  id: string;
  subject: Subject;
  groups: Group[]; // Changed from single group to array of groups
  teachers: Teacher[]; // Changed from single teacher to array of teachers
  rooms: Room[]; // Changed from single room to array of rooms
  startTime: string; // Format: HH:MM
  endTime: string; // Format: HH:MM
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  weekPattern?: number[]; // Array of week numbers this session occurs (e.g., [1,3,5] for odd weeks)
  startDate?: string; // Optional start date for this session
  endDate?: string; // Optional end date for this session
  isRecurring: boolean; // Whether this is a recurring session or one-time event
  
  // For backward compatibility
  group?: Group;
  teacher?: Teacher;
  room?: Room;
}

export interface BuildingInfo {
  number: 'A' | 'B' | 'C';
  name: string;
}

export interface FilterOptions {
  buildingNumber: string | null;
  roomId: string | null;
  teacherId: string | null;
  groupId: string | null;
  searchTerm: string;
}

// Admin interfaces
export interface AdminTabItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface AdminFormProps<T> {
  item?: T;
  onSave: (item: T) => void;
  onCancel: () => void;
}
