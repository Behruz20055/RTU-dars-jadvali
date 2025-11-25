import { useState, useEffect } from 'react';
import Header from '../components/Header';
import TimeTable from '../components/TimeTable';
import LanguageSelector from '../components/LanguageSelector';
import { ClassSession } from '../types';
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem, CommandGroup } from '@/components/ui/command';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useData } from '../contexts/DataContext';

const Index = () => {
  // State for current date and time
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentTime, setCurrentTime] = useState('');
  const [currentWeek, setCurrentWeek] = useState(1);
  
  // Filter state
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  
  // Search terms
  const [groupSearchTerm, setGroupSearchTerm] = useState('');
  const [teacherSearchTerm, setTeacherSearchTerm] = useState('');
  const [roomSearchTerm, setRoomSearchTerm] = useState('');
  
  // Popover state
  const [groupPopoverOpen, setGroupPopoverOpen] = useState(false);
  const [teacherPopoverOpen, setTeacherPopoverOpen] = useState(false);
  const [roomPopoverOpen, setRoomPopoverOpen] = useState(false);

  // Get translations
  const { t } = useLanguage();

  // Get data from context
  const { groups = [], teachers = [], rooms = [], classSessions = [] } = useData();

  // Filtered class sessions
  const [filteredSessions, setFilteredSessions] = useState<ClassSession[]>([]);
  
  // Check if any filter is active
  const isAnyFilterActive = selectedGroup !== null || selectedTeacher !== null || selectedRoom !== null;

  // Update current time every second
  useEffect(() => {
    // Initial update
    updateTime();
    
    // Set up timer for updates
    const timer = setInterval(updateTime, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Update time
  const updateTime = () => {
    const now = new Date();
    setCurrentTime(now.toLocaleTimeString());
  };

  // Calculate current academic week based on Uzbekistan's academic calendar
  useEffect(() => {
    // Academic year starts on September 9th and ends on May 25th
    const now = new Date();
    const currentYear = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    
    // Start of academic year (September 9th)
    const academicYearStart = new Date(currentYear, 8, 9); // Month is 0-indexed, so 8 = September
    
    // If we're before September 9th of the current calendar year, use previous year's start date
    if (now < academicYearStart && now.getFullYear() === academicYearStart.getFullYear()) {
      academicYearStart.setFullYear(academicYearStart.getFullYear() - 1);
    }
    
    // End of academic year (May 25th of the next year)
    const academicYearEnd = new Date(currentYear + 1, 4, 25); // Month is 0-indexed, so 4 = May
    
    // Check if we're within the academic year
    if (now >= academicYearStart && now <= academicYearEnd) {
      // Calculate the difference in weeks
      const diffTime = Math.abs(now.getTime() - academicYearStart.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      const weekNumber = Math.floor(diffDays / 7) + 1; // +1 because we start from week 1
      
      // Cap at 16 weeks per semester (typical semester length)
      const semester1End = new Date(currentYear, 11, 31); // December 31st
      
      if (now <= semester1End) {
        // First semester
        setCurrentWeek(Math.min(weekNumber, 16));
      } else {
        // Second semester - reset week count
        const semester2Start = new Date(currentYear + 1, 1, 1); // February 1st
        const diffFromSem2 = Math.abs(now.getTime() - semester2Start.getTime());
        const diffDaysFromSem2 = Math.ceil(diffFromSem2 / (1000 * 60 * 60 * 24));
        const weekNumberSem2 = Math.floor(diffDaysFromSem2 / 7) + 1;
        
        setCurrentWeek(Math.min(weekNumberSem2, 16));
      }
    } else {
      // Outside of academic year, default to week 1
      setCurrentWeek(1);
    }
  }, []);

  // Filter classes based on selected filters
  useEffect(() => {
    if (!selectedGroup && !selectedTeacher && !selectedRoom) {
      // No filters active, show empty table
      setFilteredSessions([]);
      return;
    }
    
    let filtered = [...classSessions];
    
    // Apply group filter
    if (selectedGroup) {
      filtered = filtered.filter(session => {
        // Check in groups array first (new structure)
        if (session.groups && session.groups.length > 0) {
          return session.groups.some(group => group.id === selectedGroup);
        }
        // Fallback to old structure
        return session.group?.id === selectedGroup;
      });
    }
    
    // Apply teacher filter
    if (selectedTeacher) {
      filtered = filtered.filter(session => {
        // Check in teachers array first (new structure)
        if (session.teachers && session.teachers.length > 0) {
          return session.teachers.some(teacher => teacher.id === selectedTeacher);
        }
        // Fallback to old structure
        return session.teacher?.id === selectedTeacher;
      });
    }
    
    // Apply room filter
    if (selectedRoom) {
      filtered = filtered.filter(session => {
        // Check in rooms array first (new structure)
        if (session.rooms && session.rooms.length > 0) {
          return session.rooms.some(room => room.id === selectedRoom);
        }
        // Fallback to old structure
        return session.room?.id === selectedRoom;
      });
    }
    
    setFilteredSessions(filtered);
  }, [selectedGroup, selectedTeacher, selectedRoom, classSessions]);

  // Ensure data arrays are valid
  const safeGroups = Array.isArray(groups) ? groups.filter(Boolean) : [];
  const safeTeachers = Array.isArray(teachers) ? teachers.filter(Boolean) : [];
  const safeRooms = Array.isArray(rooms) ? rooms.filter(Boolean) : [];
  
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

  // Reset all filters
  const resetFilters = () => {
    setSelectedGroup(null);
    setSelectedTeacher(null);
    setSelectedRoom(null);
    setGroupSearchTerm('');
    setTeacherSearchTerm('');
    setRoomSearchTerm('');
  };

  // Week selection handlers
  const handlePreviousWeek = () => {
    setCurrentWeek(prev => Math.max(1, prev - 1));
  };

  const handleNextWeek = () => {
    setCurrentWeek(prev => Math.min(16, prev + 1)); // Assuming a 16-week semester
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentTime={currentTime}
        currentDate={currentDate.toISOString()}
      />
      
      <main className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{t('class_timetable_system')}</h2>
          <div className="flex items-center">
            <LanguageSelector />
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center">
          {/* Group Dropdown */}
          <Popover open={groupPopoverOpen} onOpenChange={setGroupPopoverOpen}>
            <PopoverTrigger asChild>
              <button className="flex items-center justify-between w-full sm:w-64 px-4 py-2 text-sm border rounded-md bg-white shadow-sm">
                <span>{selectedGroup ? safeGroups.find(g => g.id === selectedGroup)?.name : t('select_group')}</span>
                <Search className="h-4 w-4 opacity-50" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-0 z-50 bg-white" align="start">
              <Command>
                <CommandInput 
                  placeholder={t('search_groups')}
                  value={groupSearchTerm}
                  onValueChange={setGroupSearchTerm}
                  className="h-9"
                />
                <CommandList>
                  <CommandEmpty>{t('no_groups_found')}</CommandEmpty>
                  <CommandGroup>
                    {filteredGroups.map((group) => (
                      <CommandItem 
                        key={group.id || `group-${Math.random()}`}
                        value={String(group.name || `group-${group.id || 'unknown'}`)}
                        onSelect={() => {
                          setSelectedGroup(selectedGroup === group.id ? null : group.id);
                          setSelectedTeacher(null); // Clear other filters
                          setSelectedRoom(null);
                          setGroupSearchTerm('');
                          setGroupPopoverOpen(false);
                        }}
                      >
                        {group.name || "Unnamed group"}
                        {selectedGroup === group.id && " ✓"}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          
          {/* Teacher Dropdown */}
          <Popover open={teacherPopoverOpen} onOpenChange={setTeacherPopoverOpen}>
            <PopoverTrigger asChild>
              <button className="flex items-center justify-between w-full sm:w-64 px-4 py-2 text-sm border rounded-md bg-white shadow-sm">
                <span>{selectedTeacher ? safeTeachers.find(t => t.id === selectedTeacher)?.fullName : t('select_teacher')}</span>
                <Search className="h-4 w-4 opacity-50" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-0 z-50 bg-white" align="start">
              <Command>
                <CommandInput 
                  placeholder={t('search_teachers')}
                  value={teacherSearchTerm}
                  onValueChange={setTeacherSearchTerm}
                  className="h-9"
                />
                <CommandList>
                  <CommandEmpty>{t('no_teachers_found')}</CommandEmpty>
                  <CommandGroup>
                    {filteredTeachers.map((teacher) => (
                      <CommandItem 
                        key={teacher.id || `teacher-${Math.random()}`}
                        value={String(teacher.fullName || `teacher-${teacher.id || 'unknown'}`)}
                        onSelect={() => {
                          setSelectedTeacher(selectedTeacher === teacher.id ? null : teacher.id);
                          setSelectedGroup(null); // Clear other filters
                          setSelectedRoom(null);
                          setTeacherSearchTerm('');
                          setTeacherPopoverOpen(false);
                        }}
                      >
                        {teacher.fullName || "Unnamed teacher"}
                        {selectedTeacher === teacher.id && " ✓"}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          
          {/* Room Dropdown */}
          <Popover open={roomPopoverOpen} onOpenChange={setRoomPopoverOpen}>
            <PopoverTrigger asChild>
              <button className="flex items-center justify-between w-full sm:w-64 px-4 py-2 text-sm border rounded-md bg-white shadow-sm">
                <span>
                  {selectedRoom ? `${safeRooms.find(r => r.id === selectedRoom)?.name} (${t('building')} ${safeRooms.find(r => r.id === selectedRoom)?.buildingNumber})` : t('select_room')}
                </span>
                <Search className="h-4 w-4 opacity-50" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-0 z-50 bg-white" align="start">
              <Command>
                <CommandInput 
                  placeholder={t('search_rooms')}
                  value={roomSearchTerm}
                  onValueChange={setRoomSearchTerm}
                  className="h-9"
                />
                <CommandList>
                  <CommandEmpty>{t('no_rooms_found')}</CommandEmpty>
                  <CommandGroup>
                    {filteredRooms.map((room) => (
                      <CommandItem 
                        key={room.id || `room-${Math.random()}`}
                        value={String(room.name || `room-${room.id || 'unknown'}`)}
                        onSelect={() => {
                          setSelectedRoom(selectedRoom === room.id ? null : room.id);
                          setSelectedGroup(null); // Clear other filters
                          setSelectedTeacher(null);
                          setRoomSearchTerm('');
                          setRoomPopoverOpen(false);
                        }}
                      >
                        {room.name} ({t('building')} {room.buildingNumber})
                        {selectedRoom === room.id && " ✓"}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        {/* Reset Filters Button - only show if any filter is active */}
        {isAnyFilterActive && (
          <div className="flex justify-center mb-4">
            <button 
              onClick={resetFilters}
              className="px-4 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded-md transition-colors"
            >
              {t('reset_filters')}
            </button>
          </div>
        )}
        
        {/* Week selector removed as requested */}
        
        <TimeTable
          classSessions={filteredSessions}
          dayOfWeek={currentDate.getDay()}
          isEmpty={!isAnyFilterActive}
          selectedGroup={selectedGroup}
          selectedTeacher={selectedTeacher}
          selectedRoom={selectedRoom}
          currentWeek={currentWeek}
        />
      </main>
    </div>
  );
};

export default Index;
