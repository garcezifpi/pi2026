import React, { useState } from 'react';
import {
  Accessibility,
  Armchair,
  Bookmark,
  Dumbbell,
  Footprints,
  Hospital,
  LayoutGrid,
  Pill,
  Trees,
} from 'lucide-react';
import type { AccessiblePlace, PlaceCategory } from '../types/health';

interface PlacesPageProps {
  places: AccessiblePlace[];
  onToggleFavorite: (placeId: string) => void;
}

export const PlacesPage: React.FC<PlacesPageProps> = ({ places, onToggleFavorite }) => {
  const [activeCategory, setActiveCategory] = useState<PlaceCategory>('todos');
  const [openRoutes, setOpenRoutes] = useState<Record<string, boolean>>({});

  const filters: Array<{
    key: PlaceCategory;
    label: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  }> = [
    { key: 'todos', label: 'Todos', icon: LayoutGrid },
    { key: 'pracas', label: 'Praças', icon: Trees },
    { key: 'academia', label: 'Academia da Saúde', icon: Dumbbell },
    { key: 'farmacias', label: 'Farmácias', icon: Pill },
    { key: 'posto', label: 'Posto de Saúde', icon: Hospital },
  ];

  const visiblePlaces =
    activeCategory === 'todos'
      ? places
      : places.filter((p) => p.category === activeCategory);

  const toggleRoute = (id: string) => {
    setOpenRoutes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderFeatureIcon = (icon: 'accessible' | 'chair' | 'wc') => {
    if (icon === 'chair') {
      return <Armchair className="w-5 h-5 shrink-0" aria-hidden={true} />;
    }
    return <Accessibility className="w-5 h-5 shrink-0" aria-hidden={true} />;
  };

  return (
    <div className="flex flex-col flex-1">
      <header className="bg-[#1E293B] text-white px-5 py-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-2 text-left">
          <span className="font-semibold text-[16px] leading-[22px] text-[#FACC15]">
            Saúde Mais 60
          </span>
          <h1 className="font-display text-[30px] md:text-[36px] leading-[38px] md:leading-[44px] font-bold text-white">
            Lugares Acessíveis
          </h1>
          <p className="text-[18px] leading-[27px] text-white">
            Locais próximos com fácil acesso e conforto.
          </p>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-5 py-6 pb-28 flex flex-col gap-6">
        {/* Filter Bar */}
        <section aria-label="Filtrar por tipo de lugar" className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isSelected = activeCategory === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveCategory(filter.key)}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-2 min-h-[56px] px-4 py-2 rounded-full border-2 font-semibold text-[16px] whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-[#0F172A] border-[#475569] hover:bg-[#F1F5F9]'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden={true} />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </section>

        {/* Results List */}
        <section
          aria-label="Lugares encontrados"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {visiblePlaces.map((place, index) => {
            const isRouteOpen = !!openRoutes[place.id];
            return (
              <article
                key={place.id}
                className={`w-full bg-white rounded-2xl p-6 flex flex-col justify-between gap-4 text-left ${
                  index === 0 ? 'border-2 border-[#0F172A]' : 'border-2 border-[#475569]'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1 text-left">
                      <span className="font-semibold text-[16px] leading-[22px] text-[#00513A]">
                        {place.categoryLabel}
                      </span>
                      <h2 className="font-headline text-[24px] leading-[32px] font-bold text-[#0F172A]">
                        {place.name}
                      </h2>
                    </div>
                    <span className="px-4 py-1 rounded-lg bg-[#FACC15] text-[#0F172A] font-semibold text-[16px] tabular-nums shrink-0">
                      {place.distanceLabel}
                    </span>
                  </header>

                  <div className="flex flex-wrap gap-2">
                    {place.features.map((feat) => (
                      <div
                        key={feat.label}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#D1FAE5] text-[#003827] border border-[#00513A] font-semibold text-[16px]"
                      >
                        {renderFeatureIcon(feat.icon)}
                        <span>{feat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <footer className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => toggleRoute(place.id)}
                    aria-expanded={isRouteOpen}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl bg-[#00513A] text-white border-2 border-[#00513A] font-semibold text-[18px] leading-[24px] cursor-pointer hover:bg-[#003827]"
                  >
                    <Footprints className="w-6 h-6 shrink-0" aria-hidden={true} />
                    <span>{isRouteOpen ? 'Fechar Caminho' : 'Como Chegar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(place.id)}
                    aria-pressed={place.isFavorite}
                    className={`w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 py-3 rounded-xl border-2 font-semibold text-[18px] leading-[24px] cursor-pointer ${
                      place.isFavorite
                        ? 'bg-[#FEF08A] text-[#0F172A] border-[#0F172A]'
                        : 'bg-white text-[#0F172A] border-[#0F172A] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    <Bookmark className="w-5 h-5 shrink-0" aria-hidden={true} />
                    <span>{place.isFavorite ? 'Lugar Salvo nos Favoritos' : 'Salvar Lugar'}</span>
                  </button>

                  {isRouteOpen && (
                    <div className="bg-[#F1F5F9] border border-[#94A3B8] rounded-xl p-4 text-[18px] leading-[27px] text-[#0F172A] text-left">
                      <p>{place.routeSteps}</p>
                    </div>
                  )}
                </footer>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
};
