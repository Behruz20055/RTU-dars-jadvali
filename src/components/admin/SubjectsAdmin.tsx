
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Subject } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Pencil, Trash2, Plus, Trash } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';
import SubjectForm from './forms/SubjectForm';

const SubjectsAdmin = () => {
  const { subjects, addSubject, updateSubject, deleteSubject, deleteBulkSubjects } = useData();
  const [editing, setEditing] = useState<Subject | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSave = (subject: Subject) => {
    if (editing) {
      updateSubject(editing.id, subject);
    } else {
      addSubject({ ...subject, id: `s${Date.now()}` });
    }
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (subject: Subject) => {
    setEditing(subject);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Haqiqatan ham bu fanni o\'chirishni xohlaysizmi?')) {
      deleteSubject(id);
      setSelectedSubjects(prev => prev.filter(subjectId => subjectId !== id));
    }
  };
  
  const handleDeleteSelected = () => {
    if (selectedSubjects.length === 0) return;
    
    if (window.confirm(`Haqiqatan ham tanlangan ${selectedSubjects.length} ta fanni o'chirishni xohlaysizmi?`)) {
      // Use the bulk deletion function instead of deleting one by one
      deleteBulkSubjects(selectedSubjects);
      setSelectedSubjects([]);
      setSelectAll(false);
    }
  };
  
  const handleSelectSubject = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedSubjects(prev => [...prev, id]);
    } else {
      setSelectedSubjects(prev => prev.filter(subjectId => subjectId !== id));
    }
  };
  
  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      const allSubjectIds = subjects.map(subject => subject.id);
      setSelectedSubjects(allSubjectIds);
    } else {
      setSelectedSubjects([]);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Fanlarni boshqarish</CardTitle>
        <div className="flex gap-2">
          {selectedSubjects.length > 0 && (
            <Button variant="destructive" onClick={handleDeleteSelected}>
              <Trash className="mr-2 h-4 w-4" /> Tanlanganni o'chirish ({selectedSubjects.length})
            </Button>
          )}
          <Button onClick={() => { setEditing(null); setShowForm(true); }}>
            <Plus className="mr-2 h-4 w-4" /> Fan qo'shish
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm ? (
          <SubjectForm 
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
                <TableHead>Turi</TableHead>
                <TableHead className="w-[100px]">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subjects.map((subject) => (
                <TableRow key={subject.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedSubjects.includes(subject.id)} 
                      onCheckedChange={(checked) => handleSelectSubject(subject.id, checked === true)}
                      aria-label={`Tanlash ${subject.name}`}
                    />
                  </TableCell>
                  <TableCell>{subject.id}</TableCell>
                  <TableCell>{subject.name}</TableCell>
                  <TableCell>{subject.type}</TableCell>
                  <TableCell className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(subject)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(subject.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {subjects.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-4">
                    Fanlar topilmadi. Boshlash uchun yangi fan qo'shing.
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

export default SubjectsAdmin;
