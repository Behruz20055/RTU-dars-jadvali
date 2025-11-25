
import React from 'react';
import { useForm } from 'react-hook-form';
import { Room, AdminFormProps } from '../../../types';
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

const RoomForm: React.FC<AdminFormProps<Room>> = ({ item, onSave, onCancel }) => {
  const form = useForm<Room>({
    defaultValues: item || {
      id: '',
      name: '',
      buildingNumber: 'A',
      floor: 1
    },
  });

  const onSubmit = (values: Room) => {
    onSave({
      ...values,
      buildingNumber: values.buildingNumber as 'A' | 'B' | 'C',
      floor: Number(values.floor)
    });
  };

  // Generate floor options based on the building (typically buildings have 1-7 floors)
  const getFloorOptions = () => {
    const maxFloors = 7; // Updated max floors from 5 to 7
    const floors = [];
    
    for (let i = 1; i <= maxFloors; i++) {
      floors.push(i);
    }
    
    return floors;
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
                <FormLabel>Xona ID</FormLabel>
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
              <FormLabel>Xona nomi</FormLabel>
              <FormControl>
                <Input placeholder="Xona nomini kiriting" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="buildingNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bino raqami</FormLabel>
              <Select
                onValueChange={(value) => field.onChange(value)}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Bino raqamini tanlang" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="A">A</SelectItem>
                  <SelectItem value="B">B</SelectItem>
                  <SelectItem value="C">C</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="floor"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Qavat raqami</FormLabel>
              <Select
                onValueChange={(value) => field.onChange(parseInt(value))}
                defaultValue={String(field.value)}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Qavat raqamini tanlang" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {getFloorOptions().map(floor => (
                    <SelectItem key={floor} value={String(floor)}>
                      {floor}
                    </SelectItem>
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
            {item ? 'Tahrirlash' : 'Yaratish'} Xona
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default RoomForm;
