
import React from 'react';
import { useForm } from 'react-hook-form';
import { Subject, AdminFormProps, SubjectType } from '../../../types';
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

const SubjectForm: React.FC<AdminFormProps<Subject>> = ({ item, onSave, onCancel }) => {
  const form = useForm<Subject>({
    defaultValues: item || {
      id: '',
      name: '',
      type: 'Ijtimoiy fanlar',
    },
  });

  const subjectTypes: SubjectType[] = [
    'Ijtimoiy fanlar', 
    'Tabiiy Fanlar', 
    'Pedagogika', 
    'Tarix', 
    'Sanat', 
    'Iqtisodiyot', 
    'Filosofiya', 
    'Muhandislik', 
    'IT', 
    'Biznes', 
    'Tibbiyot'
  ];

  const onSubmit = (values: Subject) => {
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
                <FormLabel>Fan ID</FormLabel>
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
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fan nomi</FormLabel>
              <FormControl>
                <Input placeholder="Fan nomini kiriting" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fan turi</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Fan turini tanlang" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {subjectTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Bekor qilish
          </Button>
          <Button type="submit">
            {item ? 'Tahrirlash' : 'Yaratish'} Fan
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default SubjectForm;
