import { type FilterState, filterDestinations } from '@wayfarer/shared';
import type React from 'react';
import { useMemo } from 'react';
import { Chip, DestinationCard, EmptyState } from '../components/ui';
import { useApp } from '../context/AppContext';

export const SearchPage: React.FC = () => {
  const { destinations, filters, setFilters, resetFilters, favorites, toggleFavorite, navigate } = useApp();

  const results = useMemo(() => filterDestinations(destinations, filters), [destinations, filters]);

  const hasActiveFilters =
    Boolean(filters.query.trim()) ||
    filters.region !== 'All' ||
    filters.category !== 'All' ||
    filters.maxPrice < 500 ||
    filters.minRating > 0;

  return (
    <>
      <div className="wf-section-head">
        <div>
          <h1 className="wf-section-title">Search Results</h1>
          <p className="wf-section-sub">
            Showing {results.length} of {destinations.length} destinations
          </p>
        </div>
        <div className="wf-row">
          <label className="wf-label" htmlFor="sortSelect">
            Sort by
          </label>
          <div className="wf-input-wrap" style={{ paddingBlock: 'var(--wf-space-xxs)' }}>
            <select
              id="sortSelect"
              className="wf-select"
              value={filters.sortBy}
              onChange={(e) => setFilters((f) => ({ ...f, sortBy: e.target.value as FilterState['sortBy'] }))}
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="wf-chips">
          {filters.query.trim() && (
            <Chip label={`"${filters.query}"`} selected onRemove={() => setFilters((f) => ({ ...f, query: '' }))} />
          )}
          {filters.region !== 'All' && (
            <Chip
              label={`Region: ${filters.region}`}
              selected
              onRemove={() => setFilters((f) => ({ ...f, region: 'All' }))}
            />
          )}
          {filters.category !== 'All' && (
            <Chip
              label={`Category: ${filters.category}`}
              selected
              onRemove={() => setFilters((f) => ({ ...f, category: 'All' }))}
            />
          )}
          {filters.maxPrice < 500 && (
            <Chip
              label={`Up to $${filters.maxPrice}`}
              selected
              onRemove={() => setFilters((f) => ({ ...f, maxPrice: 500 }))}
            />
          )}
          {filters.minRating > 0 && (
            <Chip
              label={`${filters.minRating}+ ★`}
              selected
              onRemove={() => setFilters((f) => ({ ...f, minRating: 0 }))}
            />
          )}
          <Chip label="Clear all" onClick={resetFilters} />
        </div>
      )}

      {results.length === 0 ? (
        <EmptyState
          title="No destinations match your filters"
          description="Try widening your price cap, choosing another region, or clearing your search query."
          actionLabel="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="wf-grid-cards">
          {results.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              isFavorite={favorites.has(dest.id)}
              onOpen={() => navigate(`/destinations/${dest.id}`)}
              onToggleFavorite={() => toggleFavorite(dest.id)}
            />
          ))}
        </div>
      )}
    </>
  );
};
