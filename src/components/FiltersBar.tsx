
import { useState, useEffect } from 'react';
import { Building, Search, Filter, User, ChevronDown, ChevronUp } from 'lucide-react';
import { BuildingInfo, Room, Teacher, Group, FilterOptions } from '../types';

interface FiltersBarProps {
  buildings: BuildingInfo[];
  rooms: Room[];
  teachers: Teacher[];
  groups: Group[];
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

const FiltersBar = ({
  buildings,
  rooms,
  teachers,
  groups,
  filters,
  onFilterChange,
}: FiltersBarProps) => {
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);
  const [searchTerm, setSearchTerm] = useState(filters.searchTerm || '');
  
  // Filter rooms based on selected building
  const filteredRooms = filters.buildingNumber 
    ? rooms.filter(room => room.buildingNumber === filters.buildingNumber) 
    : rooms;

  // Handle search input with debounce
  useEffect(() => {
    const handler = setTimeout(() => {
      onFilterChange({ ...filters, searchTerm });
    }, 300);
    
    return () => clearTimeout(handler);
  }, [searchTerm]);

  return (
    <div className="bg-white shadow rounded-lg p-4 animate-fade-in">
      {/* Search and filter toggle */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for classes, teachers, rooms..."
            className="pl-9 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
          className="flex items-center justify-center gap-2 h-10 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80"
        >
          <Filter className="h-4 w-4" />
          <span>Filters</span>
          {isFiltersExpanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Expandable filters */}
      {isFiltersExpanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
          {/* Building filter */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Building className="h-4 w-4" /> Building
            </label>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={filters.buildingNumber || ''}
              onChange={(e) => {
                const value = e.target.value || null;
                onFilterChange({
                  ...filters,
                  buildingNumber: value,
                  // Reset room when building changes
                  roomId: null
                });
              }}
            >
              <option value="">All Buildings</option>
              {buildings.map((building) => (
                <option key={building.number} value={building.number}>
                  Building {building.number}: {building.name}
                </option>
              ))}
            </select>
          </div>

          {/* Room filter */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium">Classroom</label>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={filters.roomId || ''}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  roomId: e.target.value || null,
                })
              }
              disabled={filteredRooms.length === 0}
            >
              <option value="">All Classrooms</option>
              {filteredRooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} (Building {room.buildingNumber})
                </option>
              ))}
            </select>
          </div>

          {/* Teacher filter */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <User className="h-4 w-4" /> Teacher
            </label>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={filters.teacherId || ''}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  teacherId: e.target.value || null,
                })
              }
            >
              <option value="">All Teachers</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.fullName} ({teacher.academicLevel})
                </option>
              ))}
            </select>
          </div>

          {/* Group filter */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium">Group</label>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={filters.groupId || ''}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  groupId: e.target.value || null,
                })
              }
            >
              <option value="">All Groups</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default FiltersBar;
