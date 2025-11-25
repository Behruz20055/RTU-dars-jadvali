
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Teacher } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Pencil, Trash2, Plus, Trash } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';
import TeacherForm from './forms/TeacherForm';

const TeachersAdmin = () => {
  const { teachers, subjects, addTeacher, updateTeacher, deleteTeacher, deleteBulkTeachers } = useData();
  const [editing, setEditing] = useState<Teacher | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedTeachers, setSelectedTeachers] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSave = (teacher: Teacher) => {
    if (editing) {
      updateTeacher(editing.id, teacher);
    } else {
      addTeacher({ ...teacher, id: `t${Date.now()}` });
    }
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (teacher: Teacher) => {
    setEditing(teacher);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Haqiqatan ham bu o\'qituvchini o\'chirishni xohlaysizmi?')) {
      deleteTeacher(id);
      setSelectedTeachers(prev => prev.filter(teacherId => teacherId !== id));
    }
  };
  
  const handleDeleteSelected = () => {
    if (selectedTeachers.length === 0) return;
    
    if (window.confirm(`Haqiqatan ham tanlangan ${selectedTeachers.length} ta o'qituvchini o'chirishni xohlaysizmi?`)) {
      // Use the bulk deletion function instead of deleting one by one
      deleteBulkTeachers(selectedTeachers);
      setSelectedTeachers([]);
      setSelectAll(false);
    }
  };
  
  const handleSelectTeacher = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedTeachers(prev => [...prev, id]);
    } else {
      setSelectedTeachers(prev => prev.filter(teacherId => teacherId !== id));
    }
  };
  
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      const allTeacherIds = teachers.map(teacher => teacher.id);
      setSelectedTeachers(allTeacherIds);
    } else {
      setSelectedTeachers([]);
    }
  };

  // Function to get subject name by ID
  const getSubjectName = (subjectId?: string) => {
    if (!subjectId) return '-';
    const subject = subjects.find(s => s.id === subjectId);
    return subject ? subject.name : '-';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>O'qituvchilarni boshqarish</CardTitle>
        <div className="flex gap-2">
          {selectedTeachers.length > 0 && (
            <Button variant="destructive" onClick={handleDeleteSelected}>
              <Trash className="mr-2 h-4 w-4" /> Tanlanganni o'chirish ({selectedTeachers.length})
            </Button>
          )}
          <Button onClick={() => { setEditing(null); setShowForm(true); }}>
            <Plus className="mr-2 h-4 w-4" /> O'qituvchi qo'shish
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm ? (
          <TeacherForm 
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
                <TableHead>To'liq ismi</TableHead>
                <TableHead>Ilmiy darajasi</TableHead>
                <TableHead>Asosiy fani</TableHead>
                <TableHead className="w-[100px]">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teachers.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedTeachers.includes(teacher.id)} 
                      onCheckedChange={(checked) => handleSelectTeacher(teacher.id, checked === true)}
                      aria-label={`Tanlash ${teacher.fullName}`}
                    />
                  </TableCell>
                  <TableCell>{teacher.id}</TableCell>
                  <TableCell>{teacher.fullName}</TableCell>
                  <TableCell>{teacher.academicLevel}</TableCell>
                  <TableCell>{getSubjectName(teacher.subjectId)}</TableCell>
                  <TableCell className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(teacher)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(teacher.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {teachers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-4">
                    O'qituvchilar topilmadi. Boshlash uchun yangi o'qituvchi qo'shing.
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

export default TeachersAdmin;
