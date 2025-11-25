
import { ClassSession } from '../types';
import { ScrollArea } from './ui/scroll-area';

interface ClassCardProps {
  classSession: ClassSession;
}

const ClassCard = ({ classSession }: ClassCardProps) => {
  const { subject, teacher, group, room, startTime, endTime } = classSession;
  
  return (
    <div className={`bg-subject-${subject.type} rounded-md p-3 shadow-sm hover:shadow-md transition-shadow h-[150px]`}>
      <ScrollArea className="h-full">
        <div className="mb-2">
          <h4 className="font-medium text-sm break-words" title={subject.name}>
            {subject.name}
          </h4>
        </div>
        <div className="space-y-1.5 text-xs text-gray-800">
          <p className="font-medium break-words" title={`Group: ${group.name}`}>Group: {group.name}</p>
          <p className="break-words" title={`${teacher.fullName}, ${teacher.academicLevel}`}>
            {teacher.fullName}, {teacher.academicLevel}
          </p>
          <p className="break-words" title={`Room: ${room.name}, Building ${room.buildingNumber}`}>
            Room: {room.name}
          </p>
          <p>{startTime} - {endTime}</p>
        </div>
      </ScrollArea>
    </div>
  );
};

export default ClassCard;
