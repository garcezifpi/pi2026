import React from 'react';
import { Calendar, Home, MapPin, Pill } from 'lucide-react';
import type { AppRoute } from '../types/health';

interface BottomNavProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeRoute, onNavigate }) => {
  const items: Array<{
    route: AppRoute;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>;
  }> = [
    { route: 'inicio', label: 'Início', icon: Home },
    { route: 'remedios', label: 'Remédios', icon: Pill },
    { route: 'consultas', label: 'Consultas', icon: Calendar },
    { route: 'lugares', label: 'Lugares', icon: MapPin },
  ];

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-0 right-0 z-20 bg-[#1E293B] text-white border-t-2 border-[#0F172A]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.route;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 min-h-[68px] py-2 px-2 font-semibold text-[16px] leading-[22px] whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#FACC15] text-[#0F172A]'
                  : 'bg-[#1E293B] text-white hover:bg-[#334155]'
              }`}
            >
              <Icon className="w-6 h-6 shrink-0" strokeWidth={isActive ? 2.5 : 2} aria-hidden={true} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
