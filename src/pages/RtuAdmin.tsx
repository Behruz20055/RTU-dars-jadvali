
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from '../contexts/LanguageContext';
import { Building, Users, BookOpen, School, Columns, Calendar } from 'lucide-react';
import BuildingsAdmin from '../components/admin/BuildingsAdmin';
import GroupsAdmin from '../components/admin/GroupsAdmin';
import TeachersAdmin from '../components/admin/TeachersAdmin';
import RoomsAdmin from '../components/admin/RoomsAdmin';
import SubjectsAdmin from '../components/admin/SubjectsAdmin';
import TimetableAdmin from '../components/admin/TimetableAdmin';
import { AdminTabItem } from '../types';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';

const RtuAdmin = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>('buildings');

  // Admin tabs configuration
  const tabs: AdminTabItem[] = [
    { value: 'buildings', label: 'Binolar', icon: <Building className="h-4 w-4" /> },
    { value: 'groups', label: 'Guruhlar', icon: <Users className="h-4 w-4" /> },
    { value: 'teachers', label: "O'qituvchilar", icon: <School className="h-4 w-4" /> },
    { value: 'rooms', label: 'Xonalar', icon: <Columns className="h-4 w-4" /> },
    { value: 'subjects', label: 'Fanlar', icon: <BookOpen className="h-4 w-4" /> },
    { value: 'timetable', label: 'Dars jadvali', icon: <Calendar className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">RTU Admin Panel</h1>
          <Button variant="outline" onClick={() => navigate('/')}>
            Dars jadvaliga qaytish
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-8">
            {tabs.map((tab) => (
              <TabsTrigger 
                key={tab.value} 
                value={tab.value}
                className="flex items-center gap-2"
              >
                {tab.icon}
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <TabsContent value="buildings">
            <BuildingsAdmin />
          </TabsContent>
          
          <TabsContent value="groups">
            <GroupsAdmin />
          </TabsContent>
          
          <TabsContent value="teachers">
            <TeachersAdmin />
          </TabsContent>
          
          <TabsContent value="rooms">
            <RoomsAdmin />
          </TabsContent>
          
          <TabsContent value="subjects">
            <SubjectsAdmin />
          </TabsContent>
          
          <TabsContent value="timetable">
            <TimetableAdmin />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default RtuAdmin;
