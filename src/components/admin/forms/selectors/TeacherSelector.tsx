
import React, { useState } from 'react';
import { Teacher } from '../../../../types';
import { FormItem, FormLabel, FormControl, FormMessage } from '../../../ui/form';
import { Button } from '../../../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../../../ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '../../../ui/command';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TeacherSelectorProps {
  value: string;
  onChange: (value: string) => void;
  teachers: Teacher[];
}

export const TeacherSelector: React.FC<TeacherSelectorProps> = ({ value = "", onChange, teachers = [] }) => {
  const [open, setOpen] = useState(false);
  
  // Ensure teachers is always a valid array and filter out null/undefined values
  const safeTeachers = Array.isArray(teachers) ? teachers.filter(Boolean) : [];
  
  // Find the selected teacher, with robust default handling
  const selectedTeacher = safeTeachers.find((teacher) => teacher?.id === value);
  const selectedName = selectedTeacher?.fullName || "Select teacher...";
  
  return (
    <FormItem className="flex flex-col">
      <FormLabel>Teacher</FormLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <FormControl>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="justify-between w-full"
            >
              {value ? selectedName : "Select teacher..."}
            </Button>
          </FormControl>
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-0">
          <Command>
            <CommandInput placeholder="Search teacher..." />
            <CommandEmpty>No teacher found.</CommandEmpty>
            <CommandGroup className="max-h-[200px] overflow-y-auto">
              {safeTeachers.length > 0 ? (
                safeTeachers.map((teacher) => (
                  <CommandItem
                    key={teacher.id || `teacher-${Math.random()}`}
                    value={String(teacher.fullName || `teacher-${teacher.id || 'unknown'}`)}
                    onSelect={() => {
                      onChange(teacher.id || '');
                      setOpen(false);
                    }}
                  >
                    {teacher.fullName || "Unnamed teacher"}
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4",
                        value === teacher.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))
              ) : (
                <CommandItem 
                  value="no-teachers-available"
                  onSelect={() => {}}
                >
                  No teachers available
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
