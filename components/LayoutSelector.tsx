
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { GridIcon } from './icons/GridIcon';
import { RowsIcon } from './icons/RowsIcon';
import { ColumnsIcon } from './icons/ColumnsIcon';

type Layout = 'grid' | 'row' | 'column';

interface LayoutSelectorProps {
  layout: Layout;
  setLayout: (layout: Layout) => void;
}

export const LayoutSelector: React.FC<LayoutSelectorProps> = ({ layout, setLayout }) => {
  const { t } = useTranslation();

  const layouts = [
    { name: 'grid', label: t('layoutGrid'), icon: <GridIcon /> },
    { name: 'row', label: t('layoutRow'), icon: <RowsIcon /> },
    { name: 'column', label: t('layoutColumn'), icon: <ColumnsIcon /> },
  ];

  const baseButtonClasses = "p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-slate-800";
  const inactiveClasses = "bg-slate-700/50 hover:bg-slate-600/70 text-slate-400";
  const activeClasses = "bg-teal-500/80 text-white shadow-md";

  return (
    <div className="flex justify-center items-center gap-3 my-4 p-1 bg-slate-800/70 rounded-xl backdrop-blur-sm w-fit mx-auto">
      {layouts.map((item) => (
        <button
          key={item.name}
          onClick={() => setLayout(item.name as Layout)}
          className={`${baseButtonClasses} ${layout === item.name ? activeClasses : inactiveClasses}`}
          aria-label={t('selectLayoutAriaLabel', { layoutName: item.label })}
          title={item.label}
        >
          {item.icon}
        </button>
      ))}
    </div>
  );
};
