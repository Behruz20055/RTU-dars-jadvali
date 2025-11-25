
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Room } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Pencil, Trash2, Plus, Trash } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';
import RoomForm from './forms/RoomForm';

const RoomsAdmin = () => {
  const { rooms, addRoom, updateRoom, deleteRoom, deleteBulkRooms } = useData();
  const [editing, setEditing] = useState<Room | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSave = (room: Room) => {
    if (editing) {
      updateRoom(editing.id, room);
    } else {
      addRoom({ ...room, id: `r${Date.now()}` });
    }
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (room: Room) => {
    setEditing(room);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Haqiqatan ham bu xonani o\'chirishni xohlaysizmi?')) {
      deleteRoom(id);
      setSelectedRooms(prev => prev.filter(roomId => roomId !== id));
    }
  };
  
  const handleDeleteSelected = () => {
    if (selectedRooms.length === 0) return;
    
    if (window.confirm(`Haqiqatan ham tanlangan ${selectedRooms.length} ta xonani o'chirishni xohlaysizmi?`)) {
      // Use the bulk deletion function instead of deleting one by one
      deleteBulkRooms(selectedRooms);
      setSelectedRooms([]);
      setSelectAll(false);
    }
  };
  
  const handleSelectRoom = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedRooms(prev => [...prev, id]);
    } else {
      setSelectedRooms(prev => prev.filter(roomId => roomId !== id));
    }
  };
  
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      const allRoomIds = rooms.map(room => room.id);
      setSelectedRooms(allRoomIds);
    } else {
      setSelectedRooms([]);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Xonalarni boshqarish</CardTitle>
        <div className="flex gap-2">
          {selectedRooms.length > 0 && (
            <Button variant="destructive" onClick={handleDeleteSelected}>
              <Trash className="mr-2 h-4 w-4" /> Tanlanganni o'chirish ({selectedRooms.length})
            </Button>
          )}
          <Button onClick={() => { setEditing(null); setShowForm(true); }}>
            <Plus className="mr-2 h-4 w-4" /> Xona qo'shish
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm ? (
          <RoomForm 
            item={editing || undefined} 
            onSave={handleSave} 
            onCancel={() => { setEditing(null); setShowForm(false); }} 
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">
                  <Checkbox 
                    checked={selectAll} 
                    onCheckedChange={handleSelectAll}
                    aria-label="Hammasi tanlash"
                  />
                </TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Nomi</TableHead>
                <TableHead>Bino raqami</TableHead>
                <TableHead>Qavat</TableHead>
                <TableHead className="w-[100px]">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rooms.map((room) => (
                <TableRow key={room.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedRooms.includes(room.id)} 
                      onCheckedChange={(checked) => handleSelectRoom(room.id, checked === true)}
                      aria-label={`Tanlash ${room.name}`}
                    />
                  </TableCell>
                  <TableCell>{room.id}</TableCell>
                  <TableCell>{room.name}</TableCell>
                  <TableCell>{room.buildingNumber}</TableCell>
                  <TableCell>{room.floor}</TableCell>
                  <TableCell className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(room)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(room.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {rooms.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-4">
                    Xonalar topilmadi. Boshlash uchun yangi xona qo'shing.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};

export default RoomsAdmin;
