import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';

// Get the directory name using ES module syntax
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Helper function to format a value as a string for code generation
const formatValue = (value) => {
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

// Generate the full sample data file content
const generateSampleDataFile = (
  buildings,
  teachers,
  groups,
  rooms,
  subjects
) => {
  const imports = `import { Teacher, Group, Room, Subject, ClassSession, BuildingInfo } from '../types';\n\n`;
  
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
      
      if (subject.lessonType) {
        subjectProps.push(`lessonType: ${formatValue(subject.lessonType)}`);
      }
      
      return `  { ${subjectProps.join(', ')} }`;
    })
    .join(',\n');
  
  const timeSlotsCode = `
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
];`;
  
  const classSessionsCode = `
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
        
        classSessions.push({
          id: \`cs\${idCounter++}\`,
          subject,
          group,
          teacher,
          room,
          startTime: slot.start,
          endTime: slot.end,
          dayOfWeek: day
        });
      });
    });
  }
  
  return classSessions;
};

// Pre-generate class sessions so they're consistent between renders
export const classSessions = generateClassSessions();`;
  
  const utilityFunctionsCode = `
// Function to get current active classes based on a simulated time
export const getCurrentClasses = (hour: number, minute: number, dayOfWeek: number) => {
  const currentTimeString = \`\${hour.toString().padStart(2, '0')}:\${minute.toString().padStart(2, '0')}\`;
  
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
};`;
  
  return [
    imports,
    `// Buildings\nexport const buildings: BuildingInfo[] = [\n${buildingsCode}\n];`,
    '',
    `// Teachers\nexport const teachers: Teacher[] = [\n${teachersCode}\n];`,
    '',
    `// Groups\nexport const groups: Group[] = [\n${groupsCode}\n];`,
    '',
    `// Rooms\nexport const rooms: Room[] = [\n${roomsCode}\n];`,
    '',
    `// Subjects\nexport const subjects: Subject[] = [\n${subjectsCode}\n];`,
    '',
    timeSlotsCode,
    '',
    classSessionsCode,
    '',
    utilityFunctionsCode
  ].join('\n');
};

// API endpoint to update sampleData.ts
app.post('/api/update-sample-data', (req, res) => {
  try {
    const { buildings, teachers, groups, rooms, subjects } = req.body;
    
    if (!buildings || !teachers || !groups || !rooms || !subjects) {
      return res.status(400).json({ success: false, message: 'Missing required data' });
    }
    
    const fileContent = generateSampleDataFile(buildings, teachers, groups, rooms, subjects);
    const filePath = path.join(__dirname, 'src', 'data', 'sampleData.ts');
    
    console.log('Writing to file path:', filePath);
    
    // Make sure the directory exists
    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    
    // Write the new content to the file
    fs.writeFileSync(filePath, fileContent, 'utf8');
    
    console.log('sampleData.ts has been updated successfully');
    return res.json({ success: true, message: 'sampleData.ts has been updated successfully' });
  } catch (error) {
    console.error('Error updating sampleData.ts:', error);
    return res.status(500).json({ success: false, message: `Error updating file: ${error.message}` });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
  console.log(`API endpoint available at: http://localhost:${PORT}/api/update-sample-data`);
});
