import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
const LanguageSelector = () => {
  const {
    language,
    setLanguage,
    t
  } = useLanguage();
  const handleLanguageChange = (value: string) => {
    setLanguage(value as Language);
  };
  return <div className="flex items-center space-x-2">
      
      <Select value={language} onValueChange={handleLanguageChange}>
        <SelectTrigger className="w-[120px] bg-primary border-primary text-white text-sm h-8">
          <SelectValue placeholder={t('language')} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="uz">{t('uzbek')}</SelectItem>
          <SelectItem value="ru">{t('russian')}</SelectItem>
          <SelectItem value="en">{t('english')}</SelectItem>
        </SelectContent>
      </Select>
    </div>;
};
export default LanguageSelector;