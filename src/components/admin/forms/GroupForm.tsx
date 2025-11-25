
import React from 'react';
import { useForm } from 'react-hook-form';
import { Group, AdminFormProps } from '../../../types';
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

const GroupForm: React.FC<AdminFormProps<Group>> = ({ item, onSave, onCancel }) => {
  const form = useForm<Group>({
    defaultValues: item || {
      id: '',
      name: '',
    },
  });

  const onSubmit = (values: Group) => {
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
                <FormLabel>Guruh ID</FormLabel>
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
              <FormLabel>Guruh nomi</FormLabel>
              <FormControl>
                <Input placeholder="Guruh nomini kiriting" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Bekor qilish
          </Button>
          <Button type="submit">
            {item ? 'Tahrirlash' : 'Yaratish'} Guruh
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default GroupForm;
