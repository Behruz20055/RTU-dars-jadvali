
import React, { useState } from 'react';
import { Group } from '../../../../types';
import { FormItem, FormLabel, FormControl, FormMessage } from '../../../ui/form';
import { Button } from '../../../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../../../ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '../../../ui/command';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GroupSelectorProps {
  value: string;
  onChange: (value: string) => void;
  groups: Group[];
}

export const GroupSelector: React.FC<GroupSelectorProps> = ({ value = "", onChange, groups = [] }) => {
  const [open, setOpen] = useState(false);
  
  // Ensure groups is always a valid array and filter out any null/undefined values
  const safeGroups = Array.isArray(groups) ? groups.filter(Boolean) : [];
  
  // Find the selected group, with robust default handling
  const selectedGroup = safeGroups.find((group) => group?.id === value);
  const selectedName = selectedGroup?.name || "Select group...";
  
  return (
    <FormItem className="flex flex-col">
      <FormLabel>Group</FormLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <FormControl>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="justify-between w-full"
            >
              {value ? selectedName : "Select group..."}
            </Button>
          </FormControl>
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-0">
          <Command>
            <CommandInput placeholder="Search group..." />
            <CommandEmpty>No group found.</CommandEmpty>
            <CommandGroup className="max-h-[200px] overflow-y-auto">
              {safeGroups.length > 0 ? (
                safeGroups.map((group) => (
                  <CommandItem
                    key={group.id || `group-${Math.random()}`}
                    value={String(group.name || `group-${group.id || 'unknown'}`)}
                    onSelect={() => {
                      onChange(group.id || '');
                      setOpen(false);
                    }}
                  >
                    {group.name || "Unnamed group"}
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4",
                        value === group.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))
              ) : (
                <CommandItem 
                  value="no-groups-available"
                  onSelect={() => {}}
                >
                  No groups available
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
