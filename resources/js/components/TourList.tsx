import React, { useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import { tours } from '@/data/tours.mock';          
import type { Tour } from '@/interfaces/Tours';
import { Stars } from '@/components/ui/icon';       

// Opcional: centraliza categorías para no repetir strings
const CATEGORIES = ['Todos','Aventura','Parques','Arqueología','Acuático','Nocturno'] as const;

export default function TourList() {
  // ---- Estado de filtros 
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Todos' | Tour['category']>('Todos');
  const [minRating, setMinRating] = useState(0);

  // ---- Filtrado memoizado ----
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tours.filter((t) => {
      const byCategory = category === 'Todos' ? true : t.category === category;
      const byRating = t.rating >= minRating;
      const byText =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return byCategory && byRating && byText;
    });
  }, [query, category, minRating]);

  return (
    <>
      {/* BARRA DE FILTROS FULL-WIDTH */}
      <section className="mx-auto max-w-6xl px-6 w-full border-y border-black/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-[#0f0f0f]/80">
        <div className="mx-auto max-w-[100rem] px-4 py-4 sm:px-6 lg:px-8">
          {/* Grid responsive que “estira” los filtros */}
          <div className="grid grid-cols-12 gap-3">
            {/* Buscador */}
            <div className="col-span-12 md:col-span-7 lg:col-span-8">
              <label className="mb-1 block text-xs text-black/60 dark:text-white/60">
                ¿Qué estás buscando?
              </label>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10 dark:border-white/10 dark:bg-[#121212] dark:text-white"
                placeholder="Ej. Chichén Itzá, Xcaret, Catamarán…"
              />
            </div>

            {/* Categoría */}
            <div className="col-span-12 md:col-span-3 lg:col-span-2">
              <label className="mb-1 block text-xs text-black/60 dark:text-white/60">Categoría</label>
              <select
                className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-[#121212] dark:text-white"
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Rating mínimo */}
            <div className="col-span-12 md:col-span-2 lg:col-span-2">
              <label className="mb-1 block text-xs text-black/60 dark:text-white/60">
                Calificación mínima
              </label>
              <select
                className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-[#121212] dark:text-white"
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
              >
                <option value={0}>Todas</option>
                <option value={4.0}>4.0+</option>
                <option value={4.5}>4.5+</option>
                <option value={4.7}>4.7+</option>
              </select>
            </div>
          </div>

          {/* Chips de categorías (opcional) */}
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c as any)}
                className={[
                  'rounded-full border px-4 py-1.5 text-sm',
                  category === c
                    ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                    : 'border-black/15 text-[#1b1b18] hover:border-black/30 dark:border-white/20 dark:text-[#EDEDEC] dark:hover:border-white/40',
                ].join(' ')}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LISTADO DE TOURS */}
      <section className="bg-[#F7F7F5] py-10 dark:bg-[#0b0b0b]">
        <div className="mx-auto max-w-6xl px-6">
          {/* Encabezado de resultados */}
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">
                Mejores tours en Cancún
              </h2>
              <p className="text-sm text-black/60 dark:text-white/60">
                {filtered.length} resultados {category !== 'Todos' && `• ${category}`}
              </p>
            </div>

            <Link
              href="/tours"
              className="rounded-md border border-black/15 px-4 py-2 text-sm text-[#1b1b18] hover:border-black/30 dark:border-white/20 dark:text-[#EDEDEC] dark:hover:border-white/40"
            >
              Ver todos
            </Link>
          </div>

          {/* Estado vacío */}
          {filtered.length === 0 && (
            <div className="rounded-lg border border-dashed border-black/15 p-6 text-center dark:border-white/20">
              <p className="text-sm text-black/70 dark:text-white/70">
                No encontramos tours con esos filtros. Intenta cambiar la búsqueda.
              </p>
            </div>
          )}

          {/* Grid de tarjetas */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t) => (
              <article
                key={t.id}
                className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-[#0f0f0f]"
              >
                {/* Imagen */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={t.thumb}
                    alt={t.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  {t.badge && (
                    <span className="absolute left-2 top-2 rounded-md bg-black/85 px-2 py-1 text-xs text-white">
                      {t.badge}
                    </span>
                  )}
                  <span className="absolute right-2 top-2 rounded-md bg-white/90 px-2 py-1 text-xs text-black dark:bg-black/70 dark:text-white">
                    {t.durationHours} h
                  </span>
                </div>

                {/* Contenido */}
                <div className="p-4">
                  <h3 className="line-clamp-2 text-base font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">
                    {t.title}
                  </h3>
                  <p className="mt-1 text-sm text-black/60 dark:text-white/60">{t.description}</p>

                  <div className="mt-2 flex items-center gap-1 text-sm">
                    <Stars value={t.rating} />
                    <span className="text-black/70 dark:text-white/70">
                      {t.rating.toFixed(1)} · {Intl.NumberFormat('es-MX').format(t.reviews)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">
                      ${Intl.NumberFormat('es-MX').format(t.price)}
                    </span>
                    {t.oldPrice && (
                      <span className="text-sm text-black/50 line-through dark:text-white/50">
                        ${Intl.NumberFormat('es-MX').format(t.oldPrice)}
                      </span>
                    )}
                    <span className="text-xs text-black/60 dark:text-white/60">MXN</span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <Link
                      href={`/tours/${t.id}`} // pendiente
                      className="rounded-md bg-black px-4 py-2 text-sm text-white transition hover:opacity-90 dark:bg-white dark:text-black"
                    >
                      Ver tour
                    </Link>
                    <button
                      className="rounded-md border border-black/15 px-3 py-2 text-sm text-[#1b1b18] hover:border-black/30 dark:border-white/20 dark:text-[#EDEDEC] dark:hover:border-white/40"
                      // onClick={() => addToCart(t)} // pendiente conectar a carrito
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
