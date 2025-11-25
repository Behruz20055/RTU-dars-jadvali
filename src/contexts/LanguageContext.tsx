import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define available languages
export type Language = 'uz' | 'ru' | 'en';

// Define translation interface
export interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

// Translation data for the application
const translations: Translations = {
  university_name: {
    uz: "Renessans Ta'lim Universiteti",
    ru: "Университет образования Ренессанс",
    en: "Renaissance Education University",
  },
  select_group: {
    uz: "Guruh tanlang",
    ru: "Выберите группу",
    en: "Select Group",
  },
  select_teacher: {
    uz: "O'qituvchini tanlang",
    ru: "Выберите преподавателя",
    en: "Select Teacher",
  },
  select_room: {
    uz: "Xonani tanlang",
    ru: "Выберите аудиторию",
    en: "Select Room",
  },
  reset_filters: {
    uz: "Filtrlarni tozalash",
    ru: "Сбросить фильтры",
    en: "Reset Filters",
  },
  class_timetable_system: {
    uz: "Dars jadvali",
    ru: "Расписания занятий",
    en: "Class Timetable",
  },
  building: {
    uz: "Bino",
    ru: "Здание",
    en: "Building",
  },
  monday: {
    uz: "Dush",
    ru: "Пн",
    en: "Mon",
  },
  tuesday: {
    uz: "Sesh",
    ru: "Вт",
    en: "Tue",
  },
  wednesday: {
    uz: "Chor",
    ru: "Ср",
    en: "Wed",
  },
  thursday: {
    uz: "Pay",
    ru: "Чт",
    en: "Thu",
  },
  friday: {
    uz: "Jum",
    ru: "Пт",
    en: "Fri",
  },
  saturday: {
    uz: "Shan",
    ru: "Сб",
    en: "Sat",
  },
  subject: {
    uz: "Fan",
    ru: "Предмет",
    en: "Subject",
  },
  teacher: {
    uz: "O'qituvchi",
    ru: "Преподаватель",
    en: "Teacher",
  },
  group: {
    uz: "Guruh",
    ru: "Группа",
    en: "Group",
  },
  room: {
    uz: "Xona",
    ru: "Аудитория",
    en: "Room",
  },
  floor: {
    uz: "Qavat",
    ru: "Этаж",
    en: "Floor",
  },
  language: {
    uz: "Til",
    ru: "Язык",
    en: "Language",
  },
  english: {
    uz: "Ingliz tili",
    ru: "Английский",
    en: "English",
  },
  russian: {
    uz: "Rus tili",
    ru: "Русский",
    en: "Russian",
  },
  uzbek: {
    uz: "O'zbek tili",
    ru: "Узбекский",
    en: "Uzbek",
  },
  search_groups: {
    uz: "Guruhlarni qidirish...",
    ru: "Поиск групп...",
    en: "Search groups...",
  },
  search_teachers: {
    uz: "O'qituvchilarni qidirish...",
    ru: "Поиск преподавателей...",
    en: "Search teachers...",
  },
  search_rooms: {
    uz: "Xonalarni qidirish...",
    ru: "Поиск аудиторий...",
    en: "Search rooms...",
  },
  no_groups_found: {
    uz: "Guruhlar topilmadi.",
    ru: "Группы не найдены.",
    en: "No groups found.",
  },
  no_teachers_found: {
    uz: "O'qituvchilar topilmadi.",
    ru: "Преподаватели не найдены.",
    en: "No teachers found.",
  },
  no_rooms_found: {
    uz: "Xonalar topilmadi.",
    ru: "Аудитории не найдены.",
    en: "No rooms found.",
  },
  // Additional translations for date formatting

  // Add time-related translations
  time: {
    uz: "Vaqt",
    ru: "Время",
    en: "Time"
  },
  // Add weekday translations for date display
  sunday: {
    uz: "Yakshanba",
    ru: "Воскресенье",
    en: "Sunday"
  },
  monday_full: {
    uz: "Dushanba",
    ru: "Понедельник",
    en: "Monday"
  },
  tuesday_full: {
    uz: "Seshanba",
    ru: "Вторник",
    en: "Tuesday"
  },
  wednesday_full: {
    uz: "Chorshanba",
    ru: "Среда",
    en: "Wednesday"
  },
  thursday_full: {
    uz: "Payshanba",
    ru: "Четверг",
    en: "Thursday"
  },
  friday_full: {
    uz: "Juma",
    ru: "Пятница",
    en: "Friday"
  },
  saturday_full: {
    uz: "Shanba",
    ru: "Суббота",
    en: "Saturday"
  },
  week: {
    uz: "Hafta",
    ru: "Неделя",
    en: "Week",
  },
  semester_first_half: {
    uz: "Birinchi semestr (Sentyabr-Dekabr)",
    ru: "Первый семестр (Сентябрь-Декабрь)",
    en: "First Semester (September-December)",
  },
  semester_second_half: {
    uz: "Ikkinchi semestr (Fevral-May)",
    ru: "Второй семестр (Февраль-Май)",
    en: "Second Semester (February-May)",
  },
  academic_year: {
    uz: "O'quv yili",
    ru: "Учебный год",
    en: "Academic Year",
  },
};

// Create the context
interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Provider component
interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState<Language>('uz'); // Default language is Uzbek

  // Translation function
  const t = (key: string): string => {
    if (!translations[key]) {
      console.warn(`Translation key "${key}" not found.`);
      return key;
    }
    return translations[key][language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook for using the language context
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
