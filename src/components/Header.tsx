
import { useState } from 'react';
import { Calendar, Clock, Lock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

interface HeaderProps {
  currentTime: string;
  currentDate: string;
}

const Header = ({ currentTime, currentDate }: HeaderProps) => {
  const [isClockHovered, setIsClockHovered] = useState(false);
  const { language } = useLanguage();
  const { currentUser } = useAuth();

  // Derive formatted date based on current language
  const getLocalizedDate = () => {
    const date = new Date(currentDate);
    
    // For Uzbek language, we need custom formatting
    if (language === 'uz') {
      const day = date.getDate();
      const month = date.getMonth();
      const year = date.getFullYear();
      
      // Uzbek month names
      const uzMonths = [
        'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 
        'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
      ];
      
      // Uzbek weekday names
      const uzWeekdays = [
        'Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 
        'Payshanba', 'Juma', 'Shanba'
      ];
      
      const weekday = uzWeekdays[date.getDay()];
      return `${weekday}, ${day} ${uzMonths[month]}, ${year}`;
    }
    
    // Format date based on selected language for other languages
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    
    const localeMap: Record<string, string> = {
      en: 'en-US',
      ru: 'ru-RU',
      uz: 'uz-UZ'
    };
    
    return date.toLocaleDateString(localeMap[language], options);
  };

  return (
    <header className="bg-primary shadow-md py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center">
            <img 
              src="/lovable-uploads/b4349a70-7ec2-4679-a061-6db48eafbaf7.png" 
              alt="University Logo" 
              className="h-16 md:h-20 mr-4"
            />
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              {language === 'uz' ? "Renessans ta'lim universiteti" : 
               language === 'ru' ? "Университет образования Ренессанс" : 
               "Renaissance education university"}
            </h1>
          </div>
          <div className="flex flex-col md:flex-row items-center mt-2 md:mt-0 text-white space-y-2 md:space-y-0 md:space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar size={18} />
              <span className="text-sm md:text-base">{getLocalizedDate()}</span>
            </div>
            <div 
              className="flex items-center space-x-2"
              onMouseEnter={() => setIsClockHovered(true)}
              onMouseLeave={() => setIsClockHovered(false)}
            >
              <Clock size={18} className={isClockHovered ? "animate-pulse" : ""} />
              <span className="text-sm md:text-base">{currentTime}</span>
            </div>
            {/* Admin links are completely hidden from regular users */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
