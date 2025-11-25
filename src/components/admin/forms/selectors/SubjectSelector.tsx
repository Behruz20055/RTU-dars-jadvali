
import React, { useState } from 'react';
import { Subject } from '../../../../types';
import { FormItem, FormLabel, FormControl, FormMessage } from '../../../ui/form';
import { Button } from '../../../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../../../ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '../../../ui/command';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SubjectSelectorProps {
  value: string;
  onChange: (value: string) => void;
  subjects: Subject[];
}

export const SubjectSelector: React.FC<SubjectSelectorProps> = ({ value = "", onChange, subjects = [] }) => {
  const [open, setOpen] = useState(false);
  
  // Ensure subjects is always a valid array and filter out null/undefined values
  const safeSubjects = Array.isArray(subjects) ? subjects.filter(Boolean) : [];
  
  // Find the selected subject, with robust default handling
  const selectedSubject = safeSubjects.find((subject) => subject?.id === value);
  const selectedName = selectedSubject?.name || "Select subject...";
  
  return (
    <FormItem className="flex flex-col">
      <FormLabel>Subject</FormLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <FormControl>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="justify-between w-full"
            >
              {value ? selectedName : "Select subject..."}
            </Button>
          </FormControl>
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-0">
          <Command>
            <CommandInput placeholder="Search subject..." />
            <CommandEmpty>No subject found.</CommandEmpty>
            <CommandGroup className="max-h-[200px] overflow-y-auto">
              {safeSubjects.length > 0 ? (
                safeSubjects.map((subject) => (
                  <CommandItem
                    key={subject.id || `subject-${Math.random()}`}
                    value={String(subject.name || `subject-${subject.id || 'unknown'}`)}
                    onSelect={() => {
                      onChange(subject.id || '');
                      setOpen(false);
                    }}
                  >
                    {subject.name || "Unnamed subject"}
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4",
                        value === subject.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))
              ) : (
                <CommandItem 
                  value="no-subjects-available"
                  onSelect={() => {}}
                >
                  No subjects available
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
