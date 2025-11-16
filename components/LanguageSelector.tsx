import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { Language } from '../lib/translations';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useTranslation();

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(event.target.value as Language);
  };

  return (
    <div className="absolute top-4 right-4 z-10">
      <select
        value={language}
        onChange={handleChange}
        className="bg-slate-700 text-white border-slate-600 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        aria-label="Select language"
      >
        <option value="en">English</option>
        <option value="es">Español</option>
        <option value="de">Deutsch</option>
      </select>
    </div>
  );
};
