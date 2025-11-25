
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Teacher, AdminFormProps, AcademicLevel, AcademicTitle } from '../../../types';
import { Button } from '../../ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../ui/form';
import { Input } from '../../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/popover';
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem, CommandGroup } from '../../ui/command';
import { Search, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useData } from '../../../contexts/DataContext';

const TeacherForm: React.FC<AdminFormProps<Teacher>> = ({ item, onSave, onCancel }) => {
  const { subjects } = useData();
  const [subjectSearchTerm, setSubjectSearchTerm] = useState('');
  const [subjectPopoverOpen, setSubjectPopoverOpen] = useState(false);
  
  // Ensure subjects array is valid
  const safeSubjects = Array.isArray(subjects) ? subjects.filter(Boolean) : [];
  
  // Filter subjects by search term - make case insensitive
  const filteredSubjects = safeSubjects.filter(subject => 
    subject.name?.toLowerCase().includes((subjectSearchTerm || '').toLowerCase())
  );
  
  const form = useForm<Teacher>({
    defaultValues: item || {
      id: '',
      fullName: '',
      academicLevel: 'PhD',
      subjectId: '',
    },
  });

  const academicLevels: AcademicLevel[] = [
    'PhD', 
    'DSc'
  ];

  const academicTitles: AcademicTitle[] = [
    'Dotsent',
    'Professor',
    'Akademik'
  ];

  const onSubmit = (values: Teacher) => {
    onSave(values);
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
                <FormLabel>O'qituvchi ID</FormLabel>
                <FormControl>
                  <Input placeholder="ID" {...field} disabled />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>To'liq ismi</FormLabel>
              <FormControl>
                <Input placeholder="O'qituvchining to'liq ismini kiriting" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="academicLevel"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ilmiy darajasi</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Ilmiy darajasini tanlang" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {academicLevels.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Ilmiy unvon dropdown */}
        <FormField
          control={form.control}
          name="academicTitle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ilmiy unvon</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Ilmiy unvonini tanlang" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {academicTitles.map((title) => (
                    <SelectItem key={title} value={title}>{title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="subjectId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>O'qituvchining asosiy fani</FormLabel>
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
        
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Bekor qilish
          </Button>
          <Button type="submit">
            {item ? 'Tahrirlash' : 'Yaratish'} O'qituvchi
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default TeacherForm;
