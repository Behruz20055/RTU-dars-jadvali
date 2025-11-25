import { Teacher, Group, Room, Subject, ClassSession, BuildingInfo } from '../types';


// Buildings
export const buildings: BuildingInfo[] = [
  { number: 'A', name: 'Renessans ta\'lim universiteti Asosiy bino' },
  { number: 'B', name: 'Renessans ta\'lim universiteti Filologiya fakulteti' },
  { number: 'C', name: 'Renessans ta\'lim universiteti Pedagogika fakulteti' }
];

// Teachers
export const teachers: Teacher[] = [
  { id: 't1', fullName: 'Shokirov Subhonjon', academicLevel: 'PhD' },
  { id: 't2', fullName: 'Kurbonova Firuza', academicLevel: 'PhD', academicTitle: 'Professor' },
  { id: 't3', fullName: 'Polvonov Farrux', academicLevel: 'PhD' },
  { id: 't4', fullName: 'Yovqochev Shahzod', academicLevel: 'PhD', academicTitle: 'Professor' },
  { id: 't5', fullName: 'Yusupov Hasan', academicLevel: 'PhD', academicTitle: 'Dotsent' },
  { id: 't6', fullName: 'Raximov Utkir', academicLevel: 'PhD', academicTitle: 'Dotsent' },
  { id: 't7', fullName: 'Narziyev Zoxidjon', academicLevel: 'PhD', academicTitle: 'Professor' },
  { id: 't8', fullName: 'Saidov Temur', academicLevel: 'PhD' },
  { id: 't9', fullName: 'Axmedov Baxtiyor', academicLevel: 'PhD' },
  { id: 't10', fullName: 'Tursunova Maxsuda', academicLevel: 'PhD', academicTitle: 'Professor' },
  { id: 't11', fullName: 'Tursunova Maxsuda', academicLevel: 'PhD' },
  { id: 't12', fullName: 'Sattorova Xikmat', academicLevel: 'PhD', academicTitle: 'Dotsent' },
  { id: 't13', fullName: 'Zebo Bunyodovna', academicLevel: 'PhD' },
  { id: 't1746865673747', fullName: 'Bekmirzayev Behruz', academicLevel: 'PhD', subjectId: 's16' }
];

// Groups
export const groups: Group[] = [
  { id: 'g1', name: 'Sun\'niy intellekt 49-24' },
  { id: 'g2', name: 'Kompyuter injiniring 50-23' },
  { id: 'g3', name: 'Moliya 20-22' },
  { id: 'g4', name: 'Dizayn 56-25' },
  { id: 'g5', name: 'Sport faoliyati ' },
  { id: 'g6', name: 'Bugalteriya' },
  { id: 'g7', name: 'Lingvistika ingliz tili' },
  { id: 'g8', name: 'Lingvistika rus tili' },
  { id: 'g9', name: 'Kiberxafzsizlik' },
  { id: 'g10', name: 'Tarix' },
  { id: 'g11', name: 'Boshlangich talim' }
];

// Rooms
export const rooms: Room[] = [
  { id: 'r101', name: '101', buildingNumber: 'A', floor: 1 },
  { id: 'r102', name: '102', buildingNumber: 'A', floor: 1 },
  { id: 'r103', name: '103', buildingNumber: 'A', floor: 1 },
  { id: 'r104', name: '104', buildingNumber: 'A', floor: 1 },
  { id: 'r105', name: '105', buildingNumber: 'A', floor: 1 },
  { id: 'r201', name: '201', buildingNumber: 'B', floor: 2 },
  { id: 'r202', name: '202', buildingNumber: 'B', floor: 2 },
  { id: 'r203', name: '203', buildingNumber: 'B', floor: 2 },
  { id: 'r204', name: '204', buildingNumber: 'B', floor: 2 },
  { id: 'r205', name: '205', buildingNumber: 'B', floor: 2 },
  { id: 'r301', name: '301', buildingNumber: 'C', floor: 3 },
  { id: 'r302', name: '302', buildingNumber: 'C', floor: 3 },
  { id: 'r303', name: '303', buildingNumber: 'C', floor: 3 },
  { id: 'r304', name: '304', buildingNumber: 'C', floor: 3 },
  { id: 'r305', name: '305', buildingNumber: 'C', floor: 3 }
];

// Subjects
export const subjects: Subject[] = [
  { id: 's1', name: 'Introduction to Computer Science', type: 'computer-science' },
  { id: 's2', name: 'Biology Fundamentals', type: 'science' },
  { id: 's3', name: 'English Literature', type: 'literature' },
  { id: 's4', name: 'World History', type: 'history' },
  { id: 's5', name: 'Calculus II', type: 'math' },
  { id: 's6', name: 'Contemporary Arts', type: 'arts' },
  { id: 's7', name: 'Macroeconomics', type: 'economics' },
  { id: 's8', name: 'Ethics and Philosophy', type: 'philosophy' },
  { id: 's9', name: 'Medical Biology', type: 'medicine' },
  { id: 's10', name: 'Marketing Strategy', type: 'business' },
  { id: 's11', name: 'Software Engineering', type: 'engineering' },
  { id: 's12', name: 'Database Systems', type: 'computer-science' },
  { id: 's13', name: 'Physics I', type: 'science' },
  { id: 's14', name: 'Creative Writing', type: 'literature' },
  { id: 's15', name: 'Business Finance', type: 'business' },
  { id: 's16', name: 'Dasturlash', type: 'computer-science' }
];


// Time slots
const timeSlots = [
  { start: '08:30', end: '09:50' },
  { start: '10:00', end: '11:20' },
  { start: '11:30', end: '12:50' },
  { start: '13:30', end: '14:50' },
  { start: '15:00', end: '16:20' },
  { start: '16:30', end: '17:50' },
  { start: '18:00', end: '19:20' },
  { start: '19:30', end: '20:50' },
];


// Generate class sessions
export const generateClassSessions = (): ClassSession[] => {
  const classSessions: ClassSession[] = [];
  let idCounter = 1;

  // We'll generate classes for Monday (1) through Saturday (6)
  for (let day = 1; day <= 6; day++) {
    // For each room
    rooms.forEach(room => {
      // Randomly assign 2-4 time slots per room per day
      // For Saturday, have fewer classes (1-2 per room)
      const numSlots = day === 6 
        ? Math.floor(Math.random() * 2) + 1 // 1-2 slots for Saturday
        : Math.floor(Math.random() * 3) + 2; // 2-4 slots for weekdays
      
      const availableSlots = [...timeSlots];
      
      // Shuffle available time slots to randomize
      availableSlots.sort(() => Math.random() - 0.5);
      
      // Take the first numSlots time slots
      const selectedSlots = availableSlots.slice(0, numSlots);
      
      selectedSlots.forEach(slot => {
        // Randomly select subject, teacher, and group
        const subject = subjects[Math.floor(Math.random() * subjects.length)];
        const teacher = teachers[Math.floor(Math.random() * teachers.length)];
        const group = groups[Math.floor(Math.random() * groups.length)];
        
        // Randomly decide if this is a recurring session or has a specific pattern
        const isRecurring = Math.random() > 0.3; // 70% chance of being recurring
        
        // For some sessions, create a week pattern (e.g., every other week)
        const hasWeekPattern = Math.random() > 0.7; // 30% chance of having a week pattern
        const weekPattern = hasWeekPattern 
          ? (Math.random() > 0.5 
              ? [1, 3, 5, 7, 9, 11, 13, 15] // Odd weeks
              : [2, 4, 6, 8, 10, 12, 14, 16]) // Even weeks
          : undefined;
        
        classSessions.push({
          id: `cs${idCounter++}`,
          subject,
          groups: [group],
          teachers: [teacher],
          rooms: [room],
          startTime: slot.start,
          endTime: slot.end,
          dayOfWeek: day,
          weekPattern,
          isRecurring
        });
      });
    });
  }
  
  return classSessions;
};

// Pre-generate class sessions so they're consistent between renders
export const classSessions = generateClassSessions();


// Function to get current active classes based on a simulated time
export const getCurrentClasses = (hour: number, minute: number, dayOfWeek: number) => {
  const currentTimeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
  
  return classSessions.filter(session => {
    return (
      session.dayOfWeek === dayOfWeek &&
      session.startTime <= currentTimeString &&
      session.endTime > currentTimeString
    );
  });
};

// Function to find available rooms based on current time
export const getAvailableRooms = (hour: number, minute: number, dayOfWeek: number) => {
  const occupiedRoomIds = getCurrentClasses(hour, minute, dayOfWeek).map(session => session.room.id);
  return rooms.filter(room => !occupiedRoomIds.includes(room.id));
};