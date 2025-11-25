
import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { ClassSession } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Pencil, Trash2, Plus, Search, Check, X, Trash } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import ClassSessionForm from './forms/ClassSessionForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem, CommandGroup } from '../ui/command';
import { cn } from '@/lib/utils';

const TimetableAdmin = () => {
  const { classSessions = [], groups = [], teachers = [], rooms = [], addClassSession, updateClassSession, deleteClassSession, deleteBulkClassSessions } = useData();
  const [editing, setEditing] = useState<ClassSession | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'group' | 'teacher' | 'room'>('all');
  const [filterId, setFilterId] = useState<string | null>(null);
  const [selectedSessions, setSelectedSessions] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  
  // Search terms state
  const [groupSearchTerm, setGroupSearchTerm] = useState('');
  const [teacherSearchTerm, setTeacherSearchTerm] = useState('');
  const [roomSearchTerm, setRoomSearchTerm] = useState('');
  
  // Popover open state
  const [groupPopoverOpen, setGroupPopoverOpen] = useState(false);
  const [teacherPopoverOpen, setTeacherPopoverOpen] = useState(false);
  const [roomPopoverOpen, setRoomPopoverOpen] = useState(false);
  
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
  
  // Filter sessions based on selected filter
  const filteredSessions = classSessions.filter(session => {
    if (filterType === 'all') return true;
    if (filterType === 'group' && session.group?.id === filterId) return true;
    if (filterType === 'teacher' && session.teacher?.id === filterId) return true;
    if (filterType === 'room' && session.room?.id === filterId) return true;
    return false;
  });

  // Reset search terms when filter type changes
  useEffect(() => {
    setGroupSearchTerm('');
    setTeacherSearchTerm('');
    setRoomSearchTerm('');
    setFilterId(null);
    setSelectedSessions([]);
    setSelectAll(false);
  }, [filterType]);
  
  // Update selectAll state when filtered sessions change
  useEffect(() => {
    if (filteredSessions.length > 0 && selectedSessions.length === filteredSessions.length) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }
  }, [selectedSessions, filteredSessions]);

  const handleSave = (session: ClassSession) => {
    if (editing) {
      updateClassSession(editing.id, session);
    } else {
      addClassSession({ ...session, id: `cs${Date.now()}` });
    }
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (session: ClassSession) => {
    setEditing(session);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Haqiqatan ham bu dars sessiyasini o\'chirishni xohlaysizmi?')) {
      deleteClassSession(id);
      setSelectedSessions(prev => prev.filter(sessionId => sessionId !== id));
    }
  };
  
  const handleDeleteSelected = () => {
    if (selectedSessions.length === 0) return;
    
    if (window.confirm(`Haqiqatan ham tanlangan ${selectedSessions.length} ta dars sessiyasini o'chirishni xohlaysizmi?`)) {
      // Use the bulk deletion function instead of deleting one by one
      deleteBulkClassSessions(selectedSessions);
      setSelectedSessions([]);
      setSelectAll(false);
    }
  };
  
  const handleSelectSession = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedSessions(prev => [...prev, id]);
    } else {
      setSelectedSessions(prev => prev.filter(sessionId => sessionId !== id));
    }
  };
  
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      const allSessionIds = filteredSessions.map(session => session.id);
      setSelectedSessions(allSessionIds);
    } else {
      setSelectedSessions([]);
    }
  };



  // Function to get day name
  const getDayName = (day: number) => {
    const days = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    return days[day] || 'Noma\'lum';
  };

  return (
    <Card className="mb-32">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Dars jadvalini boshqarish</CardTitle>
        <div className="flex gap-2">
          {selectedSessions.length > 0 && (
            <Button variant="destructive" onClick={handleDeleteSelected}>
              <Trash className="mr-2 h-4 w-4" /> Tanlanganni o'chirish ({selectedSessions.length})
            </Button>
          )}
          <Button onClick={() => { setEditing(null); setShowForm(true); }}>
            <Plus className="mr-2 h-4 w-4" /> Dars qo'shish
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm ? (
          <ClassSessionForm 
            item={editing || undefined} 
            onSave={handleSave} 
            onCancel={() => { setEditing(null); setShowForm(false); }} 
          />
        ) : (
          <>
            <Tabs 
              defaultValue="all" 
              className="mb-6"
              onValueChange={(value) => {
                setFilterType(value as 'all' | 'group' | 'teacher' | 'room');
                setFilterId(null);
              }}
            >
              <TabsList>
                <TabsTrigger value="all">Barcha darslar</TabsTrigger>
                <TabsTrigger value="group">Guruh bo'yicha</TabsTrigger>
                <TabsTrigger value="teacher">O'qituvchi bo'yicha</TabsTrigger>
                <TabsTrigger value="room">Xona bo'yicha</TabsTrigger>
              </TabsList>
              
              <TabsContent value="group" className="mt-4">
                <div className="flex items-center gap-2 mb-4">
                  <Popover open={groupPopoverOpen} onOpenChange={setGroupPopoverOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={groupPopoverOpen}
                        className="justify-between w-full sm:w-64"
                      >
                        {filterId ? safeGroups.find(g => g.id === filterId)?.name || "Guruhni tanlang..." : "Guruhni tanlang..."}
                        <Search className="h-4 w-4 opacity-50 ml-2" />
                      </Button>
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
                          <CommandEmpty>No group found.</CommandEmpty>
                          <CommandGroup className="max-h-[200px] overflow-y-auto">
                            {filteredGroups.map((group) => (
                              <CommandItem
                                key={group.id || `group-${Math.random()}`}
                                value={String(group.name || `group-${group.id || 'unknown'}`)}
                                onSelect={() => {
                                  setFilterId(group.id || '');
                                  setGroupPopoverOpen(false);
                                  setGroupSearchTerm('');
                                }}
                              >
                                {group.name || "Unnamed group"}
                                <Check
                                  className={cn(
                                    "ml-auto h-4 w-4",
                                    filterId === group.id ? "opacity-100" : "opacity-0"
                                  )}
                                />
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  {filterId && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => setFilterId(null)}
                      className="h-9 w-9"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="teacher" className="mt-4">
                <div className="flex items-center gap-2 mb-4">
                  <Popover open={teacherPopoverOpen} onOpenChange={setTeacherPopoverOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={teacherPopoverOpen}
                        className="justify-between w-full sm:w-64"
                      >
                        {filterId ? safeTeachers.find(t => t.id === filterId)?.fullName || "O'qituvchini tanlang..." : "O'qituvchini tanlang..."}
                        <Search className="h-4 w-4 opacity-50 ml-2" />
                      </Button>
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
                                  setFilterId(teacher.id || '');
                                  setTeacherPopoverOpen(false);
                                  setTeacherSearchTerm('');
                                }}
                              >
                                {teacher.fullName || "Unnamed teacher"}
                                <Check
                                  className={cn(
                                    "ml-auto h-4 w-4",
                                    filterId === teacher.id ? "opacity-100" : "opacity-0"
                                  )}
                                />
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  {filterId && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => setFilterId(null)}
                      className="h-9 w-9"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="room" className="mt-4">
                <div className="flex items-center gap-2 mb-4">
                  <Popover open={roomPopoverOpen} onOpenChange={setRoomPopoverOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={roomPopoverOpen}
                        className="justify-between w-full sm:w-64"
                      >
                        {filterId ? 
                          (() => {
                            const room = safeRooms.find(r => r.id === filterId);
                            return room ? `${room.name} (Bino ${room.buildingNumber})` : "Xonani tanlang...";
                          })() : 
                          "Xonani tanlang..."
                        }
                        <Search className="h-4 w-4 opacity-50 ml-2" />
                      </Button>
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
                                  setFilterId(room.id || '');
                                  setRoomPopoverOpen(false);
                                  setRoomSearchTerm('');
                                }}
                              >
                                {room.name} (Bino {room.buildingNumber})
                                <Check
                                  className={cn(
                                    "ml-auto h-4 w-4",
                                    filterId === room.id ? "opacity-100" : "opacity-0"
                                  )}
                                />
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  {filterId && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => setFilterId(null)}
                      className="h-9 w-9"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </TabsContent>
            </Tabs>
            
            <Table className="border border-gray-300">
              <TableHeader>
                <TableRow>
                  <TableHead className="border-2 border-gray-400 text-sm w-[40px]">
                    <Checkbox 
                      checked={selectAll} 
                      onCheckedChange={handleSelectAll}
                      aria-label="Hammasi tanlash"
                    />
                  </TableHead>
                  <TableHead className="border-2 border-gray-400 text-sm">Kun</TableHead>
                  <TableHead className="border-2 border-gray-400 text-sm">Vaqt</TableHead>
                  <TableHead className="border-2 border-gray-400 text-sm">Fan</TableHead>
                  <TableHead className="border-2 border-gray-400 text-sm">Guruh</TableHead>
                  <TableHead className="border-2 border-gray-400 text-sm">O'qituvchi</TableHead>
                  <TableHead className="border-2 border-gray-400 text-sm">Xona</TableHead>
                  <TableHead className="border-2 border-gray-400 text-sm w-[100px]">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSessions.length > 0 ? (
                  filteredSessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell className="border-2 border-gray-400 text-sm">
                        <Checkbox 
                          checked={selectedSessions.includes(session.id)} 
                          onCheckedChange={(checked) => handleSelectSession(session.id, checked === true)}
                          aria-label={`Tanlash ${session.subject?.name}`}
                        />
                      </TableCell>
                      <TableCell className="border-2 border-gray-400 text-sm">{getDayName(session.dayOfWeek)}</TableCell>
                      <TableCell className="border-2 border-gray-400 text-sm">
                        {session.startTime || 'N/A'} - {session.endTime || 'N/A'}
                      </TableCell>
                      <TableCell className="border-2 border-gray-400 text-sm">{session.subject?.name || 'N/A'}</TableCell>
                      <TableCell className="border-2 border-gray-400 text-sm">
                        {session.groups && session.groups.length > 0 ? (
                          session.groups.length === 1 ? (
                            session.groups[0].name
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {session.groups.map(group => (
                                <TooltipProvider key={group.id}>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Badge variant="outline" className="text-xs">
                                        {group.name}
                                      </Badge>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>{group.name}</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              ))}
                            </div>
                          )
                        ) : (
                          session.group?.name || 'N/A'
                        )}
                      </TableCell>
                      <TableCell className="border-2 border-gray-400 text-sm">
                        {session.teachers && session.teachers.length > 0 ? (
                          session.teachers.length === 1 ? (
                            session.teachers[0].fullName
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {session.teachers.map(teacher => (
                                <TooltipProvider key={teacher.id}>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Badge variant="outline" className="text-xs">
                                        {teacher.fullName}
                                      </Badge>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>{teacher.fullName}</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              ))}
                            </div>
                          )
                        ) : (
                          session.teacher?.fullName || 'N/A'
                        )}
                      </TableCell>
                      <TableCell className="border-2 border-gray-400 text-sm">
                        {session.rooms && session.rooms.length > 0 ? (
                          session.rooms.length === 1 ? (
                            `${session.rooms[0].name} (Bino ${session.rooms[0].buildingNumber})`
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {session.rooms.map(room => (
                                <TooltipProvider key={room.id}>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Badge variant="outline" className="text-xs">
                                        {room.name}
                                      </Badge>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>{room.name} (Bino {room.buildingNumber})</p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              ))}
                            </div>
                          )
                        ) : (
                          session.room ? `${session.room.name} (Bino ${session.room.buildingNumber})` : 'N/A'
                        )}
                      </TableCell>
                      <TableCell className="border-2 border-gray-400 flex items-center gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(session)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(session.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-4">
                      Darslar topilmadi. Boshlash uchun yangi dars qo'shing.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default TimetableAdmin;
