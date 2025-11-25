
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Group } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Pencil, Trash2, Plus, Trash } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';
import GroupForm from './forms/GroupForm';

const GroupsAdmin = () => {
  const { groups, addGroup, updateGroup, deleteGroup, deleteBulkGroups } = useData();
  const [editing, setEditing] = useState<Group | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSave = (group: Group) => {
    if (editing) {
      updateGroup(editing.id, group);
    } else {
      addGroup({ ...group, id: `g${Date.now()}` });
    }
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (group: Group) => {
    setEditing(group);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Haqiqatan ham bu guruhni o\'chirishni xohlaysizmi?')) {
      deleteGroup(id);
      setSelectedGroups(prev => prev.filter(groupId => groupId !== id));
    }
  };

  const handleDeleteSelected = () => {
    if (selectedGroups.length === 0) return;
    
    if (window.confirm(`Haqiqatan ham tanlangan ${selectedGroups.length} ta guruhni o'chirishni xohlaysizmi?`)) {
      // Use the bulk deletion function instead of deleting one by one
      deleteBulkGroups(selectedGroups);
      setSelectedGroups([]);
      setSelectAll(false);
    }
  };
  
  const handleSelectGroup = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedGroups(prev => [...prev, id]);
    } else {
      setSelectedGroups(prev => prev.filter(groupId => groupId !== id));
    }
  };
  
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      const allGroupIds = groups.map(group => group.id);
      setSelectedGroups(allGroupIds);
    } else {
      setSelectedGroups([]);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Guruhlarni boshqarish</CardTitle>
        <div className="flex gap-2">
          {selectedGroups.length > 0 && (
            <Button variant="destructive" onClick={handleDeleteSelected}>
              <Trash className="mr-2 h-4 w-4" /> Tanlanganni o'chirish ({selectedGroups.length})
            </Button>
          )}
          <Button onClick={() => { setEditing(null); setShowForm(true); }}>
            <Plus className="mr-2 h-4 w-4" /> Guruh qo'shish
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm ? (
          <GroupForm 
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
                <TableHead className="w-[100px]">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {groups.map((group) => (
                <TableRow key={group.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedGroups.includes(group.id)} 
                      onCheckedChange={(checked) => handleSelectGroup(group.id, checked === true)}
                      aria-label={`Tanlash ${group.name}`}
                    />
                  </TableCell>
                  <TableCell>{group.id}</TableCell>
                  <TableCell>{group.name}</TableCell>
                  <TableCell className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(group)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(group.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {groups.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-4">
                    Guruhlar topilmadi. Boshlash uchun yangi guruh qo'shing.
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

export default GroupsAdmin;
