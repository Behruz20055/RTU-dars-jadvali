
import React, { createContext, useState, useContext, useEffect, ReactNode, useRef } from 'react';
import { buildings as initialBuildings, classSessions as initialClassSessions, groups as initialGroups, rooms as initialRooms, subjects as initialSubjects, teachers as initialTeachers } from '../data/sampleData';
import { BuildingInfo, ClassSession, Group, Room, Subject, Teacher } from '../types';

interface DataContextType {
  buildings: BuildingInfo[];
  groups: Group[];
  teachers: Teacher[];
  rooms: Room[];
  subjects: Subject[];
  classSessions: ClassSession[];
  
  // CRUD operations
  addBuilding: (building: BuildingInfo) => void;
  updateBuilding: (id: string, building: BuildingInfo) => void;
  deleteBuilding: (id: string) => void;
  deleteBulkBuildings: (ids: string[]) => void;
  
  addGroup: (group: Group) => void;
  updateGroup: (id: string, group: Group) => void;
  deleteGroup: (id: string) => void;
  deleteBulkGroups: (ids: string[]) => void;
  
  addTeacher: (teacher: Teacher) => void;
  updateTeacher: (id: string, teacher: Teacher) => void;
  deleteTeacher: (id: string) => void;
  deleteBulkTeachers: (ids: string[]) => void;
  
  addRoom: (room: Room) => void;
  updateRoom: (id: string, room: Room) => void;
  deleteRoom: (id: string) => void;
  deleteBulkRooms: (ids: string[]) => void;
  
  addSubject: (subject: Subject) => void;
  updateSubject: (id: string, subject: Subject) => void;
  deleteSubject: (id: string) => void;
  deleteBulkSubjects: (ids: string[]) => void;
  
  addClassSession: (session: ClassSession) => void;
  updateClassSession: (id: string, session: ClassSession) => void;
  deleteClassSession: (id: string) => void;
  deleteBulkClassSessions: (ids: string[]) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider = ({ children }: DataProviderProps) => {
  // Initialize state with localStorage data or fall back to sample data
  const [buildings, setBuildings] = useState<BuildingInfo[]>(() => {
    try {
      const storedBuildings = localStorage.getItem('buildings');
      return storedBuildings ? JSON.parse(storedBuildings) : initialBuildings;
    } catch (error) {
      console.error('Error loading buildings from localStorage:', error);
      return initialBuildings;
    }
  });

  const [groups, setGroups] = useState<Group[]>(() => {
    try {
      const storedGroups = localStorage.getItem('groups');
      return storedGroups ? JSON.parse(storedGroups) : initialGroups;
    } catch (error) {
      console.error('Error loading groups from localStorage:', error);
      return initialGroups;
    }
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    try {
      const storedTeachers = localStorage.getItem('teachers');
      return storedTeachers ? JSON.parse(storedTeachers) : initialTeachers;
    } catch (error) {
      console.error('Error loading teachers from localStorage:', error);
      return initialTeachers;
    }
  });

  const [rooms, setRooms] = useState<Room[]>(() => {
    try {
      const storedRooms = localStorage.getItem('rooms');
      return storedRooms ? JSON.parse(storedRooms) : initialRooms;
    } catch (error) {
      console.error('Error loading rooms from localStorage:', error);
      return initialRooms;
    }
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    try {
      const storedSubjects = localStorage.getItem('subjects');
      return storedSubjects ? JSON.parse(storedSubjects) : initialSubjects;
    } catch (error) {
      console.error('Error loading subjects from localStorage:', error);
      return initialSubjects;
    }
  });

  const [classSessions, setClassSessions] = useState<ClassSession[]>(() => {
    try {
      const storedClassSessions = localStorage.getItem('classSessions');
      return storedClassSessions ? JSON.parse(storedClassSessions) : initialClassSessions;
    } catch (error) {
      console.error('Error loading classSessions from localStorage:', error);
      return initialClassSessions;
    }
  });

  // Helper function to generate sample data file content
  const generateSampleDataFile = (): string => {
    // Format a value as a string for code generation
    const formatValue = (value: any): string => {
      if (typeof value === 'string') {
        // Escape single quotes in strings
        return `'${value.replace(/'/g, "\\'")}'`;
      } else if (typeof value === 'object' && value !== null) {
        // Handle objects recursively
        if (Array.isArray(value)) {
          return `[${value.map(item => formatValue(item)).join(', ')}]`;
        } else {
          const entries = Object.entries(value)
            .map(([key, val]) => `${key}: ${formatValue(val)}`)
            .join(', ');
          return `{ ${entries} }`;
        }
      } else {
        // For numbers, booleans, null, etc.
        return String(value);
      }
    };

    // Generate buildings code
    const buildingsCode = buildings
      .map(building => `  { number: ${building.number}, name: ${formatValue(building.name)} }`)
      .join(',\n');

    // Generate teachers code
    const teachersCode = teachers
      .map(teacher => {
        const teacherProps = [
          `id: ${formatValue(teacher.id)}`,
          `fullName: ${formatValue(teacher.fullName)}`,
          `academicLevel: ${formatValue(teacher.academicLevel)}`
        ];
        
        if (teacher.subjectId) {
          teacherProps.push(`subjectId: ${formatValue(teacher.subjectId)}`);
        }
        
        return `  { ${teacherProps.join(', ')} }`;
      })
      .join(',\n');

    // Generate groups code
    const groupsCode = groups
      .map(group => `  { id: ${formatValue(group.id)}, name: ${formatValue(group.name)} }`)
      .join(',\n');

    // Generate rooms code
    const roomsCode = rooms
      .map(room => {
        return `  { id: ${formatValue(room.id)}, name: ${formatValue(room.name)}, buildingNumber: ${room.buildingNumber}, floor: ${room.floor} }`;
      })
      .join(',\n');

    // Generate subjects code
    const subjectsCode = subjects
      .map(subject => {
        const subjectProps = [
          `id: ${formatValue(subject.id)}`,
          `name: ${formatValue(subject.name)}`,
          `type: ${formatValue(subject.type)}`
        ];
        
        return `  { ${subjectProps.join(', ')} }`;
      })
      .join(',\n');

    // Assemble the file content
    return `import { Teacher, Group, Room, Subject, ClassSession, BuildingInfo } from '../types';\n\n` +
      `// Buildings\nexport const buildings: BuildingInfo[] = [\n${buildingsCode}\n];\n\n` +
      `// Teachers\nexport const teachers: Teacher[] = [\n${teachersCode}\n];\n\n` +
      `// Groups\nexport const groups: Group[] = [\n${groupsCode}\n];\n\n` +
      `// Rooms\nexport const rooms: Room[] = [\n${roomsCode}\n];\n\n` +
      `// Subjects\nexport const subjects: Subject[] = [\n${subjectsCode}\n];\n\n` +
      `// Time slots\nconst timeSlots = [\n` +
      `  { start: '08:30', end: '09:50' },\n` +
      `  { start: '10:00', end: '11:20' },\n` +
      `  { start: '11:30', end: '12:50' },\n` +
      `  { start: '13:30', end: '14:50' },\n` +
      `  { start: '15:00', end: '16:20' },\n` +
      `  { start: '16:30', end: '17:50' },\n` +
      `  { start: '18:00', end: '19:20' },\n` +
      `  { start: '19:30', end: '20:50' },\n` +
      `];\n\n` +
      `// Generate class sessions\nexport const generateClassSessions = (): ClassSession[] => {\n` +
      `  const classSessions: ClassSession[] = [];\n` +
      `  let idCounter = 1;\n\n` +
      `  // We'll generate classes for Monday (1) through Saturday (6)\n` +
      `  for (let day = 1; day <= 6; day++) {\n` +
      `    // For each room\n` +
      `    rooms.forEach(room => {\n` +
      `      // Randomly assign 2-4 time slots per room per day\n` +
      `      // For Saturday, have fewer classes (1-2 per room)\n` +
      `      const numSlots = day === 6 \n` +
      `        ? Math.floor(Math.random() * 2) + 1 // 1-2 slots for Saturday\n` +
      `        : Math.floor(Math.random() * 3) + 2; // 2-4 slots for weekdays\n` +
      `      \n` +
      `      const availableSlots = [...timeSlots];\n` +
      `      \n` +
      `      // Shuffle available time slots to randomize\n` +
      `      availableSlots.sort(() => Math.random() - 0.5);\n` +
      `      \n` +
      `      // Take the first numSlots time slots\n` +
      `      const selectedSlots = availableSlots.slice(0, numSlots);\n` +
      `      \n` +
      `      selectedSlots.forEach(slot => {\n` +
      `        // Randomly select subject, teacher, and group\n` +
      `        const subject = subjects[Math.floor(Math.random() * subjects.length)];\n` +
      `        const teacher = teachers[Math.floor(Math.random() * teachers.length)];\n` +
      `        const group = groups[Math.floor(Math.random() * groups.length)];\n` +
      `        \n` +
      `        classSessions.push({\n` +
      `          id: \`cs\${idCounter++}\`,\n` +
      `          subject,\n` +
      `          group,\n` +
      `          teacher,\n` +
      `          room,\n` +
      `          startTime: slot.start,\n` +
      `          endTime: slot.end,\n` +
      `          dayOfWeek: day\n` +
      `        });\n` +
      `      });\n` +
      `    });\n` +
      `  }\n` +
      `  \n` +
      `  return classSessions;\n` +
      `};\n\n` +
      `// Pre-generate class sessions so they're consistent between renders\n` +
      `export const classSessions = generateClassSessions();\n\n` +
      `// Function to get current active classes based on a simulated time\n` +
      `export const getCurrentClasses = (hour: number, minute: number, dayOfWeek: number) => {\n` +
      `  const currentTimeString = \`\${hour.toString().padStart(2, '0')}:\${minute.toString().padStart(2, '0')}\`;\n` +
      `  \n` +
      `  return classSessions.filter(session => {\n` +
      `    return (\n` +
      `      session.dayOfWeek === dayOfWeek &&\n` +
      `      session.startTime <= currentTimeString &&\n` +
      `      session.endTime > currentTimeString\n` +
      `    );\n` +
      `  });\n` +
      `};\n\n` +
      `// Function to find available rooms based on current time\n` +
      `export const getAvailableRooms = (hour: number, minute: number, dayOfWeek: number) => {\n` +
      `  const occupiedRoomIds = getCurrentClasses(hour, minute, dayOfWeek).map(session => session.room.id);\n` +
      `  return rooms.filter(room => !occupiedRoomIds.includes(room.id));\n` +
      `};`;
  };

  // Function to download the updated sampleData.ts file
  const downloadSampleDataFile = () => {
    const fileContent = generateSampleDataFile();
    const blob = new Blob([fileContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sampleData.ts';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log('sampleData.ts file generated and downloaded');
  };

  // Track if this is the initial load
  const isInitialLoadRef = useRef<boolean>(true);
  
  // Track the previous state to detect actual changes
  const prevStateRef = useRef<{
    buildings: BuildingInfo[];
    teachers: Teacher[];
    groups: Group[];
    rooms: Room[];
    subjects: Subject[];
  }>({ buildings: [], teachers: [], groups: [], rooms: [], subjects: [] });
  
  // Function to update the sampleData.ts file via the backend API immediately
  const updateSampleDataFile = async () => {
    // Don't update on initial load
    if (isInitialLoadRef.current) {
      isInitialLoadRef.current = false;
      // Store initial state
      prevStateRef.current = {
        buildings: [...buildings],
        teachers: [...teachers],
        groups: [...groups],
        rooms: [...rooms],
        subjects: [...subjects]
      };
      return;
    }
    
    try {
      console.log('Updating sampleData.ts file...');
      const response = await fetch('http://localhost:3001/api/update-sample-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          buildings,
          teachers,
          groups,
          rooms,
          subjects
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        console.log('sampleData.ts file updated successfully');
      } else {
        console.error('Failed to update sampleData.ts file:', result.message);
      }
      
      // Update previous state reference
      prevStateRef.current = {
        buildings: [...buildings],
        teachers: [...teachers],
        groups: [...groups],
        rooms: [...rooms],
        subjects: [...subjects]
      };
    } catch (error) {
      console.error('Error updating sampleData.ts file:', error);
    }
  };

  // Function to check if data has actually changed
  const hasDataChanged = () => {
    // If it's the initial load, we don't consider it a change
    if (isInitialLoadRef.current) return false;
    
    // Check if any of the arrays have changed in length
    if (buildings.length !== prevStateRef.current.buildings.length ||
        teachers.length !== prevStateRef.current.teachers.length ||
        groups.length !== prevStateRef.current.groups.length ||
        rooms.length !== prevStateRef.current.rooms.length ||
        subjects.length !== prevStateRef.current.subjects.length) {
      return true;
    }
    
    // Check if any of the items have changed
    // This is a simple check - in a real app, you might want to do a deeper comparison
    return JSON.stringify(buildings) !== JSON.stringify(prevStateRef.current.buildings) ||
           JSON.stringify(teachers) !== JSON.stringify(prevStateRef.current.teachers) ||
           JSON.stringify(groups) !== JSON.stringify(prevStateRef.current.groups) ||
           JSON.stringify(rooms) !== JSON.stringify(prevStateRef.current.rooms) ||
           JSON.stringify(subjects) !== JSON.stringify(prevStateRef.current.subjects);
  };
  
  // Save data to localStorage and update sampleData.ts only when data actually changes
  useEffect(() => {
    try {
      // Save to localStorage
      localStorage.setItem('buildings', JSON.stringify(buildings));
      localStorage.setItem('groups', JSON.stringify(groups));
      localStorage.setItem('teachers', JSON.stringify(teachers));
      localStorage.setItem('rooms', JSON.stringify(rooms));
      localStorage.setItem('subjects', JSON.stringify(subjects));
      localStorage.setItem('classSessions', JSON.stringify(classSessions));
      console.log('Data successfully saved to localStorage');
      
      // Only update sampleData.ts file if data has actually changed
      if (hasDataChanged()) {
        updateSampleDataFile();
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }, [buildings, groups, teachers, rooms, subjects, classSessions]);

  // CRUD operations for Buildings
  const addBuilding = (building: BuildingInfo) => {
    setBuildings([...buildings, building]);
  };

  const updateBuilding = (id: string, building: BuildingInfo) => {
    setBuildings(buildings.map(b => b.number === id ? building : b));
  };

  const deleteBuilding = (id: string) => {
    setBuildings(buildings.filter(b => b.number !== id));
  };

  const deleteBulkBuildings = (ids: string[]) => {
    setBuildings(buildings.filter(b => !ids.includes(b.number)));
  };

  // CRUD operations for Groups
  const addGroup = (group: Group) => {
    setGroups([...groups, group]);
  };

  const updateGroup = (id: string, group: Group) => {
    setGroups(groups.map(g => g.id === id ? group : g));
  };

  const deleteGroup = (id: string) => {
    setGroups(groups.filter(g => g.id !== id));
  };

  const deleteBulkGroups = (ids: string[]) => {
    setGroups(groups.filter(g => !ids.includes(g.id)));
  };

  // CRUD operations for Teachers
  const addTeacher = (teacher: Teacher) => {
    setTeachers([...teachers, teacher]);
  };

  const updateTeacher = (id: string, teacher: Teacher) => {
    setTeachers(teachers.map(t => t.id === id ? teacher : t));
  };

  const deleteTeacher = (id: string) => {
    setTeachers(teachers.filter(t => t.id !== id));
  };

  const deleteBulkTeachers = (ids: string[]) => {
    setTeachers(teachers.filter(t => !ids.includes(t.id)));
  };

  // CRUD operations for Rooms
  const addRoom = (room: Room) => {
    setRooms([...rooms, room]);
  };

  const updateRoom = (id: string, room: Room) => {
    setRooms(rooms.map(r => r.id === id ? room : r));
  };

  const deleteRoom = (id: string) => {
    setRooms(rooms.filter(r => r.id !== id));
  };

  const deleteBulkRooms = (ids: string[]) => {
    setRooms(rooms.filter(r => !ids.includes(r.id)));
  };

  // CRUD operations for Subjects
  const addSubject = (subject: Subject) => {
    setSubjects([...subjects, subject]);
  };

  const updateSubject = (id: string, subject: Subject) => {
    setSubjects(subjects.map(s => s.id === id ? subject : s));
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const deleteBulkSubjects = (ids: string[]) => {
    setSubjects(subjects.filter(s => !ids.includes(s.id)));
  };

  // CRUD operations for Class Sessions
  const addClassSession = (session: ClassSession) => {
    setClassSessions([...classSessions, session]);
  };

  const updateClassSession = (id: string, session: ClassSession) => {
    setClassSessions(classSessions.map(s => s.id === id ? session : s));
  };

  const deleteClassSession = (id: string) => {
    setClassSessions(classSessions.filter(s => s.id !== id));
  };

  const deleteBulkClassSessions = (ids: string[]) => {
    setClassSessions(classSessions.filter(s => !ids.includes(s.id)));
  };

  return (
    <DataContext.Provider value={{
      buildings,
      groups,
      teachers,
      rooms,
      subjects,
      classSessions,
      addBuilding,
      updateBuilding,
      deleteBuilding,
      deleteBulkBuildings,
      addGroup,
      updateGroup,
      deleteGroup,
      deleteBulkGroups,
      addTeacher,
      updateTeacher,
      deleteTeacher,
      deleteBulkTeachers,
      addRoom,
      updateRoom,
      deleteRoom,
      deleteBulkRooms,
      addSubject,
      updateSubject,
      deleteSubject,
      deleteBulkSubjects,
      addClassSession,
      updateClassSession,
      deleteClassSession,
      deleteBulkClassSessions,
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
