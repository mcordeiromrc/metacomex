import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

export const LanguageSelector = () => {
  const { i18n } = useTranslation();

  const handleLanguageChange = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const currentLang = i18n.language === 'en' ? 'EN' : 'PT';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 transition-colors w-16">
          <Globe className="w-4 h-4 text-[#1e3a5f]" />
          <span className="hidden md:inline text-sm font-medium text-[#1e3a5f]">{currentLang}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem onClick={() => handleLanguageChange('pt')}>
          Português
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLanguageChange('en')}>
          English
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};