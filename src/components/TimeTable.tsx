import React from 'react';
import { ClassSession } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Badge } from './ui/badge';

interface TimeTableProps {
  classSessions: ClassSession[];
  dayOfWeek: number;
  isEmpty?: boolean;
  selectedGroup?: string | null;
  selectedTeacher?: string | null;
  selectedRoom?: string | null;
  currentWeek?: number;
}

// Define time slots for the timetable - these should match exactly with what's in sampleData.ts
const timeSlots = [{
  id: 1,
  start: '08:30',
  end: '09:50',
  label: '8:30 - 9:50'
}, {
  id: 2,
  start: '10:00',
  end: '11:20',
  label: '10:00 - 11:20'
}, {
  id: 3,
  start: '11:30',
  end: '12:50',
  label: '11:30 - 12:50'
}, {
  id: 4,
  start: '13:30',
  end: '14:50',
  label: '13:30 - 14:50'
}, {
  id: 5,
  start: '15:00',
  end: '16:20',
  label: '15:00 - 16:20'
}, {
  id: 6,
  start: '16:30',
  end: '17:50',
  label: '16:30 - 17:50'
}, {
  id: 7,
  start: '18:00',
  end: '19:20',
  label: '18:00 - 19:20'
}, {
  id: 8,
  start: '19:30',
  end: '20:50',
  label: '19:30 - 20:50'
}];

const TimeTable = ({
  classSessions,
  isEmpty = true,
  selectedGroup,
  selectedTeacher,
  selectedRoom,
  currentWeek = 1
}: TimeTableProps) => {
  const { t } = useLanguage();

  // Days of the week including Saturday
  const daysOfWeek = [{
    id: 1,
    label: t('monday')
  }, {
    id: 2,
    label: t('tuesday')
  }, {
    id: 3,
    label: t('wednesday')
  }, {
    id: 4,
    label: t('thursday')
  }, {
    id: 5,
    label: t('friday')
  }, {
    id: 6,
    label: t('saturday')
  }];

  // Helper function to find class session for a specific day and time slot
  const getClassForTimeSlot = (dayId: number, timeSlotId: number) => {
    // Return the first matching session to prevent duplicates
    return classSessions.find(session => 
      session.dayOfWeek === dayId && 
      session.startTime === timeSlots[timeSlotId - 1].start && 
      session.endTime === timeSlots[timeSlotId - 1].end &&
      (
        (session.isRecurring && !session.weekPattern) ||
        (session.weekPattern && session.weekPattern.includes(currentWeek)) ||
        (!session.isRecurring && !session.weekPattern)
      )
    ) || null;
  };

  // Function to render class cell content based on the selected filter
  const renderClassCell = (classSession: ClassSession | null) => {
    if (!classSession) return null;
    
    let cellContent;
    if (selectedGroup) {
      // For Group filter: show teacher, subject, room
      cellContent = <>
          <div className="font-semibold truncate text-[12px]" title={`${classSession.subject.name} ${classSession.subject.lessonType ? `(${classSession.subject.lessonType})` : ''}`}>
            {classSession.subject.name} {classSession.subject.lessonType && <span className="text-[10px] italic">({classSession.subject.lessonType})</span>}
          </div>
          <div className="truncate my-[2px] text-[12px] full-width-divider">
            {classSession.teachers && classSession.teachers.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {classSession.teachers.map((teacher, index) => (
                  <Badge key={teacher.id} variant="outline" className="text-[10px] px-1 py-0">
                    {teacher.fullName}
                  </Badge>
                ))}
              </div>
            ) : (
              classSession.teacher?.fullName || 'N/A'
            )}
          </div>
          <div className="text-gray-600 truncate py-0 mx-0 px-0 mt-[2px] text-[12px]">
            {classSession.rooms && classSession.rooms.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {classSession.rooms.map((room, index) => (
                  <Badge key={room.id} variant="outline" className="text-[10px] px-1 py-0">
                    {room.floor}/{room.name}
                  </Badge>
                ))}
              </div>
            ) : (
              classSession.room ? `${classSession.room.floor}/${classSession.room.name}` : 'N/A'
            )}
          </div>
        </>;
    } else if (selectedTeacher) {
      // For Teacher filter: show subject, group, room
      cellContent = <>
          <div className="font-semibold truncate text-[12px]" title={`${classSession.subject.name} ${classSession.subject.lessonType ? `(${classSession.subject.lessonType})` : ''}`}>
            {classSession.subject.name} {classSession.subject.lessonType && <span className="text-[10px] italic">({classSession.subject.lessonType})</span>}
          </div>
          <div className="truncate my-[2px] text-[12px] pb-[2px] border-b-[1px] border-gray-400">
            {classSession.groups && classSession.groups.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {classSession.groups.map((group, index) => (
                  <Badge key={group.id} variant="outline" className="text-[10px] px-1 py-0">
                    {group.name}
                  </Badge>
                ))}
              </div>
            ) : (
              classSession.group?.name || 'N/A'
            )}
          </div>
          <div className="text-gray-600 truncate text-[12px] mt-[2px]">
            {classSession.rooms && classSession.rooms.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {classSession.rooms.map((room, index) => (
                  <Badge key={room.id} variant="outline" className="text-[10px] px-1 py-0">
                    {room.floor}/{room.name}
                  </Badge>
                ))}
              </div>
            ) : (
              classSession.room ? `${classSession.room.floor}/${classSession.room.name}` : 'N/A'
            )}
          </div>
        </>;
    } else if (selectedRoom) {
      // For Room filter: show subject, group, teacher
      cellContent = <>
          <div className="font-semibold truncate text-[12px]" title={`${classSession.subject.name} ${classSession.subject.lessonType ? `(${classSession.subject.lessonType})` : ''}`}>
            {classSession.subject.name} {classSession.subject.lessonType && <span className="text-[10px] italic">({classSession.subject.lessonType})</span>}
          </div>
          <div className="truncate my-[2px] text-[12px] pb-[2px] border-b-[1px] border-gray-400">
            {classSession.groups && classSession.groups.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {classSession.groups.map((group, index) => (
                  <Badge key={group.id} variant="outline" className="text-[10px] px-1 py-0">
                    {group.name}
                  </Badge>
                ))}
              </div>
            ) : (
              classSession.group?.name || 'N/A'
            )}
          </div>
          <div className="text-gray-600 truncate text-[12px] mt-[2px]">
            {classSession.teachers && classSession.teachers.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {classSession.teachers.map((teacher, index) => (
                  <Badge key={teacher.id} variant="outline" className="text-[10px] px-1 py-0">
                    {teacher.fullName}
                  </Badge>
                ))}
              </div>
            ) : (
              classSession.teacher?.fullName || 'N/A'
            )}
          </div>
        </>;
    }
    // Get the first teacher's academic title (if available)
    const teacherAcademicTitle = classSession.teachers && classSession.teachers.length > 0 ? 
      classSession.teachers[0].academicTitle : 
      (classSession.teacher ? classSession.teacher.academicTitle : undefined);
    
    // Set background color based on academic title
    let bgColorClass = 'bg-gray-200'; // Default color
    if (teacherAcademicTitle === 'Professor') {
      bgColorClass = 'bg-slate-200';
    } else if (teacherAcademicTitle === 'Dotsent') {
      bgColorClass = 'bg-green-200';
    } else if (teacherAcademicTitle === 'Akademik') {
      bgColorClass = 'bg-purple-200';
    }
    
    return <div className={`p-1 text-[12px] h-full w-full ${bgColorClass}`}>
        {cellContent}
      </div>;
  };
  
  return (
    <div className="w-full flex justify-center mb-8">
      <div className="w-[80%]">
        <div className="relative w-full overflow-hidden">
          <table className="border-collapse w-full table-fixed">
            <thead>
              <tr>
                <th className="border-2 border-gray-400 p-0 text-center w-[50px] h-16"></th>
                {timeSlots.map(slot => <th key={slot.id} className="border-2 border-gray-400 p-0 text-center h-16">
                    <div className="text-[12px] font-bold">{slot.id}</div>
                    <div className="text-[12px]">{slot.label}</div>
                  </th>)}
              </tr>
            </thead>
            <tbody>
              {daysOfWeek.map(day => <tr key={day.id} className="h-20">
                  <td className="border-2 border-gray-400 font-semibold text-center p-1 text-base">{day.label}</td>
                  {timeSlots.map(slot => {
                const classSession = !isEmpty ? getClassForTimeSlot(day.id, slot.id) : null;
                return <td key={`${day.id}-${slot.id}`} className="border-2 border-gray-400 p-0 h-20 overflow-hidden">
                        {classSession && <div className="h-full w-full">
                            {renderClassCell(classSession)}
                          </div>}
                      </td>;
              })}
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default TimeTable;
