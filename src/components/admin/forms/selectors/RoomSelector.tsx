
import React, { useState } from 'react';
import { Room } from '../../../../types';
import { FormItem, FormLabel, FormControl, FormMessage } from '../../../ui/form';
import { Button } from '../../../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../../../ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '../../../ui/command';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoomSelectorProps {
  value: string;
  onChange: (value: string) => void;
  rooms: Room[];
}

export const RoomSelector: React.FC<RoomSelectorProps> = ({ value = "", onChange, rooms = [] }) => {
  const [open, setOpen] = useState(false);
  
  // Ensure rooms is always a valid array and filter out null/undefined values
  const safeRooms = Array.isArray(rooms) ? rooms.filter(Boolean) : [];
  
  // Find the selected room, with robust default handling
  const selectedRoom = safeRooms.find((room) => room?.id === value);
  const selectedDisplay = selectedRoom ? 
    `${selectedRoom.name} (Building ${selectedRoom.buildingNumber})` : 
    "Select room...";
  
  return (
    <FormItem className="flex flex-col">
      <FormLabel>Room</FormLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <FormControl>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="justify-between w-full"
            >
              {value ? selectedDisplay : "Select room..."}
            </Button>
          </FormControl>
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-0">
          <Command>
            <CommandInput placeholder="Search room..." />
            <CommandEmpty>No room found.</CommandEmpty>
            <CommandGroup className="max-h-[200px] overflow-y-auto">
              {safeRooms.length > 0 ? (
                safeRooms.map((room) => (
                  <CommandItem
                    key={room.id || `room-${Math.random()}`}
                    value={String(room.name || `room-${room.id || 'unknown'}`)}
                    onSelect={() => {
                      onChange(room.id || '');
                      setOpen(false);
                    }}
                  >
                    {room.name || "Unnamed room"} (Building {room.buildingNumber})
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4",
                        value === room.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))
              ) : (
                <CommandItem 
                  value="no-rooms-available"
                  onSelect={() => {}}
                >
                  No rooms available
                </CommandItem>
              )}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
      <FormMessage />
    </FormItem>
  );
};
