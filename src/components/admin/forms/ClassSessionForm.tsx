import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ClassSession, AdminFormProps, LessonType, Group, Teacher, Room } from '../../../types';
import { Button } from '../../ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { useData } from '../../../contexts/DataContext';
import { Input } from '../../ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/popover';
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem, CommandGroup } from '../../ui/command';
import { Search, Check, X, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '../../ui/badge';

// Define time slots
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

// Define lesson types
const lessonTypes: LessonType[] = [
  'Ma\'ruza',
  'Seminar',
  'Labaratoriya',
  'Amaliy'
];

// Define days of the week in Uzbek
const daysOfWeek = [
  { id: 1, name: 'Dushanba' },
  { id: 2, name: 'Seshanba' },
  { id: 3, name: 'Chorshanba' },
  { id: 4, name: 'Payshanba' },
  { id: 5, name: 'Juma' },
  { id: 6, name: 'Shanba' },
];

const ClassSessionForm: React.FC<AdminFormProps<ClassSession>> = ({ item, onSave, onCancel }) => {
  const { subjects, groups, teachers, rooms } = useData();
  
  // Search terms state
  const [subjectSearchTerm, setSubjectSearchTerm] = useState('');
  const [groupSearchTerm, setGroupSearchTerm] = useState('');
  const [teacherSearchTerm, setTeacherSearchTerm] = useState('');
  const [roomSearchTerm, setRoomSearchTerm] = useState('');
  
  // Popover open state
  const [subjectPopoverOpen, setSubjectPopoverOpen] = useState(false);
  const [groupPopoverOpen, setGroupPopoverOpen] = useState(false);
  const [teacherPopoverOpen, setTeacherPopoverOpen] = useState(false);
  const [roomPopoverOpen, setRoomPopoverOpen] = useState(false);
  
  // Selected items state for multiple selection
  const [selectedGroupIds, setSelectedGroupIds] = useState<string[]>(item?.groups?.map(g => g.id) || item?.group?.id ? [item.group.id] : []);
  const [selectedTeacherIds, setSelectedTeacherIds] = useState<string[]>(item?.teachers?.map(t => t.id) || item?.teacher?.id ? [item.teacher.id] : []);
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>(item?.rooms?.map(r => r.id) || item?.room?.id ? [item.room.id] : []);
  
  // Ensure data arrays are valid
  const safeSubjects = Array.isArray(subjects) ? subjects.filter(Boolean) : [];
  const safeGroups = Array.isArray(groups) ? groups.filter(Boolean) : [];
  const safeTeachers = Array.isArray(teachers) ? teachers.filter(Boolean) : [];
  const safeRooms = Array.isArray(rooms) ? rooms.filter(Boolean) : [];
  
  // Filter subjects by search term - make case insensitive
  const filteredSubjects = safeSubjects.filter(subject => 
    subject.name?.toLowerCase().includes((subjectSearchTerm || '').toLowerCase())
  );
  
  // Filter groups by search term - make case insensitive
  const filteredGroups = safeGroups.filter(group => 
    group.name?.toLowerCase().includes((groupSearchTerm || '').toLowerCase())
  );
  
  // Filter teachers by search term - make case insensitive
  const filteredTeachers = safeTeachers.filter(teacher => 
    teacher.fullName?.toLowerCase().includes((teacherSearchTerm || '').toLowerCase())
  );
  
  // Filter rooms by search term - make case insensitive and check both name and building number
  const filteredRooms = safeRooms.filter(room => 
    room.name?.toLowerCase().includes((roomSearchTerm || '').toLowerCase()) ||
    room.buildingNumber?.toString().includes(roomSearchTerm || '')
  );

  // Form with standard select dropdowns
  const form = useForm({
    defaultValues: item ? {
      id: item.id || '',
      subjectId: item.subject?.id || '',
      groupIds: item.groups?.map(g => g.id) || (item.group?.id ? [item.group.id] : []),
      teacherIds: item.teachers?.map(t => t.id) || (item.teacher?.id ? [item.teacher.id] : []),
      roomIds: item.rooms?.map(r => r.id) || (item.room?.id ? [item.room.id] : []),
      lessonType: item.subject?.lessonType || 'Ma\'ruza',
      timeSlotIndex: timeSlots.findIndex(slot => 
        slot.start === item.startTime && slot.end === item.endTime
      ) || 0,
      dayOfWeek: item.dayOfWeek || 1,
      isRecurring: item.isRecurring !== undefined ? item.isRecurring : true,
      weekPattern: item.weekPattern || [], // Array of week numbers
      startDate: item.startDate || '',
      endDate: item.endDate || '',
    } : {
      subjectId: '',
      groupIds: [],
      teacherIds: [],
      roomIds: [],
      lessonType: 'Ma\'ruza',
      timeSlotIndex: 0,
      dayOfWeek: 1,
      isRecurring: true,
      weekPattern: [],
      startDate: '',
      endDate: '',
    }
  });

  // Week options for the week pattern
  const weekOptions = Array.from({ length: 16 }, (_, i) => i + 1);
  
  // Handle week pattern selection
  const [selectedWeeks, setSelectedWeeks] = useState<number[]>(
    item?.weekPattern || []
  );
  
  const toggleWeek = (week: number) => {
    setSelectedWeeks(prev => {
      if (prev.includes(week)) {
        return prev.filter(w => w !== week);
      } else {
        return [...prev, week].sort((a, b) => a - b);
      }
    });
    
    // Update the form value
    form.setValue('weekPattern', 
      selectedWeeks.includes(week) 
        ? selectedWeeks.filter(w => w !== week) 
        : [...selectedWeeks, week].sort((a, b) => a - b)
    );
  };
  
  // Preset patterns
  const applyOddWeeks = () => {
    const oddWeeks = [1, 3, 5, 7, 9, 11, 13, 15];
    setSelectedWeeks(oddWeeks);
    form.setValue('weekPattern', oddWeeks);
  };
  
  const applyEvenWeeks = () => {
    const evenWeeks = [2, 4, 6, 8, 10, 12, 14, 16];
    setSelectedWeeks(evenWeeks);
    form.setValue('weekPattern', evenWeeks);
  };
  
  const clearWeekPattern = () => {
    setSelectedWeeks([]);
    form.setValue('weekPattern', []);
  };

  const onSubmit = (values: any) => {
    // Find entities by ID
    const subject = subjects.find(s => s.id === values.subjectId) || subjects[0];
    // Update the subject with the selected lesson type
    const updatedSubject = {
      ...subject,
      lessonType: values.lessonType
    };
    
    // Get selected groups, teachers, and rooms
    const selectedGroups = values.groupIds.map(id => groups.find(g => g.id === id)).filter(Boolean);
    const selectedTeachers = values.teacherIds.map(id => teachers.find(t => t.id === id)).filter(Boolean);
    const selectedRooms = values.roomIds.map(id => rooms.find(r => r.id === id)).filter(Boolean);
    
    // Get time slot
    const timeSlotIndex = Math.min(Math.max(0, values.timeSlotIndex), timeSlots.length - 1);
    const timeSlot = timeSlots[timeSlotIndex];
    
    const sessionData: ClassSession = {
      id: values.id || '',
      subject: updatedSubject,
      groups: selectedGroups,
      teachers: selectedTeachers,
      rooms: selectedRooms,
      // For backward compatibility
      group: selectedGroups.length > 0 ? selectedGroups[0] : undefined,
      teacher: selectedTeachers.length > 0 ? selectedTeachers[0] : undefined,
      room: selectedRooms.length > 0 ? selectedRooms[0] : undefined,
      startTime: timeSlot.start,
      endTime: timeSlot.end,
      dayOfWeek: values.dayOfWeek,
      isRecurring: values.isRecurring,
      weekPattern: values.weekPattern.length > 0 ? values.weekPattern : undefined,
      startDate: values.startDate || undefined,
      endDate: values.endDate || undefined,
    };
    
    onSave(sessionData);
  };
  
  // Helper functions for multiple selection
  const toggleGroupSelection = (group: Group) => {
    const isSelected = selectedGroupIds.includes(group.id);
    let newSelectedIds: string[];
    
    if (isSelected) {
      newSelectedIds = selectedGroupIds.filter(id => id !== group.id);
    } else {
      newSelectedIds = [...selectedGroupIds, group.id];
    }
    
    setSelectedGroupIds(newSelectedIds);
    form.setValue('groupIds', newSelectedIds);
  };
  
  const toggleTeacherSelection = (teacher: Teacher) => {
    const isSelected = selectedTeacherIds.includes(teacher.id);
    let newSelectedIds: string[];
    
    if (isSelected) {
      newSelectedIds = selectedTeacherIds.filter(id => id !== teacher.id);
    } else {
      newSelectedIds = [...selectedTeacherIds, teacher.id];
    }
    
    setSelectedTeacherIds(newSelectedIds);
    form.setValue('teacherIds', newSelectedIds);
  };
  
  const toggleRoomSelection = (room: Room) => {
    const isSelected = selectedRoomIds.includes(room.id);
    let newSelectedIds: string[];
    
    if (isSelected) {
      newSelectedIds = selectedRoomIds.filter(id => id !== room.id);
    } else {
      newSelectedIds = [...selectedRoomIds, room.id];
    }
    
    setSelectedRoomIds(newSelectedIds);
    form.setValue('roomIds', newSelectedIds);
  };
  
  const removeGroupSelection = (groupId: string) => {
    const newSelectedIds = selectedGroupIds.filter(id => id !== groupId);
    setSelectedGroupIds(newSelectedIds);
    form.setValue('groupIds', newSelectedIds);
  };
  
  const removeTeacherSelection = (teacherId: string) => {
    const newSelectedIds = selectedTeacherIds.filter(id => id !== teacherId);
    setSelectedTeacherIds(newSelectedIds);
    form.setValue('teacherIds', newSelectedIds);
  };
  
  const removeRoomSelection = (roomId: string) => {
    const newSelectedIds = selectedRoomIds.filter(id => id !== roomId);
    setSelectedRoomIds(newSelectedIds);
    form.setValue('roomIds', newSelectedIds);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {item && (
          <FormField
            control={form.control}
            name="id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dars ID</FormLabel>
                <FormControl>
                  <Input 
                    type="text" 
                    className="w-full px-3 py-2 border border-gray-300 rounded" 
                    value={field.value} 
                    disabled 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="subjectId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fan</FormLabel>
                <Popover open={subjectPopoverOpen} onOpenChange={setSubjectPopoverOpen}>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={subjectPopoverOpen}
                        className="justify-between w-full"
                      >
                        {field.value ? safeSubjects.find(s => s.id === field.value)?.name || "Fanni tanlang..." : "Fanni tanlang..."}
                        <Search className="h-4 w-4 opacity-50 ml-2" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput 
                        placeholder="Fanni qidirish..."
                        value={subjectSearchTerm}
                        onValueChange={setSubjectSearchTerm}
                        className="h-9"
                      />
                      <CommandList>
                        <CommandEmpty>Fan topilmadi.</CommandEmpty>
                        <CommandGroup className="max-h-[200px] overflow-y-auto">
                          {filteredSubjects.map((subject) => (
                            <CommandItem
                              key={subject.id || `subject-${Math.random()}`}
                              value={String(subject.name || `subject-${subject.id || 'unknown'}`)}
                              onSelect={() => {
                                field.onChange(subject.id || '');
                                setSubjectPopoverOpen(false);
                                setSubjectSearchTerm('');
                              }}
                            >
                              {subject.name || "Unnamed subject"}
                              <Check
                                className={cn(
                                  "ml-auto h-4 w-4",
                                  field.value === subject.id ? "opacity-100" : "opacity-0"
                                )}
                              />
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lessonType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dars turi</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Dars turini tanlang" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {lessonTypes.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="groupIds"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Guruh</FormLabel>
                <div className="mb-2">
                  {selectedGroupIds.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {selectedGroupIds.map(id => {
                        const group = safeGroups.find(g => g.id === id);
                        return group ? (
                          <Badge key={id} variant="secondary" className="text-xs">
                            {group.name}
                            <X 
                              className="ml-1 h-3 w-3 cursor-pointer" 
                              onClick={() => removeGroupSelection(id)}
                            />
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
                <Popover open={groupPopoverOpen} onOpenChange={setGroupPopoverOpen}>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={groupPopoverOpen}
                        className="justify-between w-full"
                      >
                        {selectedGroupIds.length > 0 ? `${selectedGroupIds.length} guruh tanlangan` : "Guruhni tanlang..."}
                        <Search className="h-4 w-4 opacity-50 ml-2" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput 
                        placeholder="Guruhni qidirish..."
                        value={groupSearchTerm}
                        onValueChange={setGroupSearchTerm}
                        className="h-9"
                      />
                      <CommandList>
                        <CommandEmpty>Guruh topilmadi.</CommandEmpty>
                        <CommandGroup className="max-h-[200px] overflow-y-auto">
                          {filteredGroups.map((group) => (
                            <CommandItem
                              key={group.id || `group-${Math.random()}`}
                              value={String(group.name || `group-${group.id || 'unknown'}`)}
                              onSelect={() => {
                                toggleGroupSelection(group);
                              }}
                            >
                              {group.name || "Unnamed group"}
                              <Check
                                className={cn(
                                  "ml-auto h-4 w-4",
                                  selectedGroupIds.includes(group.id) ? "opacity-100" : "opacity-0"
                                )}
                              />
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="teacherIds"
            render={({ field }) => (
              <FormItem>
                <FormLabel>O'qituvchi</FormLabel>
                <div className="mb-2">
                  {selectedTeacherIds.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {selectedTeacherIds.map(id => {
                        const teacher = safeTeachers.find(t => t.id === id);
                        return teacher ? (
                          <Badge key={id} variant="secondary" className="text-xs">
                            {teacher.fullName}
                            <X 
                              className="ml-1 h-3 w-3 cursor-pointer" 
                              onClick={() => removeTeacherSelection(id)}
                            />
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
                <Popover open={teacherPopoverOpen} onOpenChange={setTeacherPopoverOpen}>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={teacherPopoverOpen}
                        className="justify-between w-full"
                      >
                        {selectedTeacherIds.length > 0 ? `${selectedTeacherIds.length} o'qituvchi tanlangan` : "O'qituvchini tanlang..."}
                        <Search className="h-4 w-4 opacity-50 ml-2" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput 
                        placeholder="O'qituvchini qidirish..."
                        value={teacherSearchTerm}
                        onValueChange={setTeacherSearchTerm}
                        className="h-9"
                      />
                      <CommandList>
                        <CommandEmpty>O'qituvchi topilmadi.</CommandEmpty>
                        <CommandGroup className="max-h-[200px] overflow-y-auto">
                          {filteredTeachers.map((teacher) => (
                            <CommandItem
                              key={teacher.id || `teacher-${Math.random()}`}
                              value={String(teacher.fullName || `teacher-${teacher.id || 'unknown'}`)}
                              onSelect={() => {
                                toggleTeacherSelection(teacher);
                              }}
                            >
                              {teacher.fullName || "Unnamed teacher"}
                              <Check
                                className={cn(
                                  "ml-auto h-4 w-4",
                                  selectedTeacherIds.includes(teacher.id) ? "opacity-100" : "opacity-0"
                                )}
                              />
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="roomIds"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Xona</FormLabel>
                <div className="mb-2">
                  {selectedRoomIds.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {selectedRoomIds.map(id => {
                        const room = safeRooms.find(r => r.id === id);
                        return room ? (
                          <Badge key={id} variant="secondary" className="text-xs">
                            {room.name} (Bino {room.buildingNumber})
                            <X 
                              className="ml-1 h-3 w-3 cursor-pointer" 
                              onClick={() => removeRoomSelection(id)}
                            />
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
                <Popover open={roomPopoverOpen} onOpenChange={setRoomPopoverOpen}>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={roomPopoverOpen}
                        className="justify-between w-full"
                      >
                        {selectedRoomIds.length > 0 ? `${selectedRoomIds.length} xona tanlangan` : "Xonani tanlang..."}
                        <Search className="h-4 w-4 opacity-50 ml-2" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput 
                        placeholder="Xonani qidirish..."
                        value={roomSearchTerm}
                        onValueChange={setRoomSearchTerm}
                        className="h-9"
                      />
                      <CommandList>
                        <CommandEmpty>Xona topilmadi.</CommandEmpty>
                        <CommandGroup className="max-h-[200px] overflow-y-auto">
                          {filteredRooms.map((room) => (
                            <CommandItem
                              key={room.id || `room-${Math.random()}`}
                              value={String(room.name || `room-${room.id || 'unknown'}`)}
                              onSelect={() => {
                                toggleRoomSelection(room);
                              }}
                            >
                              {room.name} (Bino {room.buildingNumber})
                              <Check
                                className={cn(
                                  "ml-auto h-4 w-4",
                                  selectedRoomIds.includes(room.id) ? "opacity-100" : "opacity-0"
                                )}
                              />
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dayOfWeek"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Hafta kuni</FormLabel>
                <Select
                  value={String(field.value)}
                  onValueChange={(value) => field.onChange(parseInt(value))}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Kunni tanlang" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {daysOfWeek.map((day) => (
                      <SelectItem key={day.id} value={String(day.id)}>
                        {day.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isRecurring"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                <FormControl>
                  <input
                    type="checkbox"
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    className="h-4 w-4 mt-1"
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>Takrorlanuvchi dars</FormLabel>
                  <p className="text-sm text-gray-500">
                    Bu dars har hafta belgilangan sxema bo'yicha takrorlanadi
                  </p>
                </div>
              </FormItem>
            )}
          />

          <div className="space-y-2">
            <FormLabel>Hafta sxemasi</FormLabel>
            <div className="flex flex-wrap gap-2 mb-2">
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={applyOddWeeks}
              >
                Toq haftalar
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={applyEvenWeeks}
              >
                Juft haftalar
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={clearWeekPattern}
              >
                Tozalash
              </Button>
            </div>
            <div className="grid grid-cols-8 gap-2">
              {weekOptions.map(week => (
                <Button
                  key={week}
                  type="button"
                  variant={selectedWeeks.includes(week) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleWeek(week)}
                  className="h-8 w-8 p-0"
                >
                  {week}
                </Button>
              ))}
            </div>
            <p className="text-sm text-gray-500">
              {selectedWeeks.length > 0 
                ? `Tanlangan haftalar: ${selectedWeeks.join(', ')}` 
                : 'Hech qanday hafta tanlanmagan (har hafta o\'tkaziladi)'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Boshlanish sanasi (Ixtiyoriy)</FormLabel>
                  <FormControl>
                    <Input 
                      type="date" 
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tugash sanasi (Ixtiyoriy)</FormLabel>
                  <FormControl>
                    <Input 
                      type="date" 
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="timeSlotIndex"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Vaqt oralig'i</FormLabel>
                <Select
                  onValueChange={(value) => field.onChange(parseInt(value))}
                  defaultValue={String(field.value)}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Vaqt oralig'ini tanlang" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {timeSlots.map((slot, index) => (
                      <SelectItem key={index} value={String(index)}>
                        {slot.start} - {slot.end}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Bekor qilish
          </Button>
          <Button type="submit">
            {item ? 'Tahrirlash' : 'Yaratish'} Dars
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ClassSessionForm;
