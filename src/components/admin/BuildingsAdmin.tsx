
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { BuildingInfo } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Pencil, Trash2, Plus } from 'lucide-react';
import BuildingForm from './forms/BuildingForm';

const BuildingsAdmin = () => {
  const { buildings, addBuilding, updateBuilding, deleteBuilding } = useData();
  const [editing, setEditing] = useState<BuildingInfo | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleSave = (building: BuildingInfo) => {
    if (editing) {
      updateBuilding(editing.number, building);
    } else {
      addBuilding(building);
    }
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (building: BuildingInfo) => {
    setEditing(building);
    setShowForm(true);
  };

  const handleDelete = (number: string) => {
    if (window.confirm('Haqiqatan ham bu binoni o\'chirishni xohlaysizmi?')) {
      deleteBuilding(number);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Binolarni boshqarish</CardTitle>
        <Button onClick={() => { setEditing(null); setShowForm(true); }}>
          <Plus className="mr-2 h-4 w-4" /> Bino qo'shish
        </Button>
      </CardHeader>
      <CardContent>
        {showForm ? (
          <BuildingForm 
            item={editing || undefined} 
            onSave={handleSave} 
            onCancel={() => { setEditing(null); setShowForm(false); }} 
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Raqami</TableHead>
                <TableHead>Nomi</TableHead>
                <TableHead className="w-[100px]">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {buildings.map((building) => (
                <TableRow key={building.number}>
                  <TableCell>{building.number}</TableCell>
                  <TableCell>{building.name}</TableCell>
                  <TableCell className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(building)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(building.number)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {buildings.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-4">
                    Binolar topilmadi. Boshlash uchun yangi bino qo'shing.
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

export default BuildingsAdmin;
