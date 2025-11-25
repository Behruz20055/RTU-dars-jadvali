
import { Room } from '../types';
import { ScrollArea } from './ui/scroll-area';

interface AvailableRoomProps {
  room: Room;
}

const AvailableRoom = ({ room }: AvailableRoomProps) => {
  return (
    <div className="bg-subject-empty rounded-md p-3 shadow-sm hover:shadow-md transition-shadow border border-dashed border-gray-300 h-[150px]">
      <ScrollArea className="h-full">
        <div className="mb-1">
          <h4 className="font-medium text-sm break-words" title={room.name}>
            {room.name}
          </h4>
        </div>
        <div className="space-y-1 text-xs text-gray-500">
          <p className="break-words" title={`Building ${room.buildingNumber}`}>
            Building {room.buildingNumber}
          </p>
          <div className="flex items-center mt-2">
            <span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-2"></span>
            <span className="font-medium text-green-700">Available Now</span>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default AvailableRoom;
