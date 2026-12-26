import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Heart,
  Info,
  MapPin,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { Destination, ItineraryItem, ToastMessage, Trip } from '@wayfarer/shared';

/* ---------------- Button ---------------- */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  type = 'button',
  ...rest
}) => (
  <button
    type={type}
    disabled={disabled || loading}
    className={`wf-btn wf-btn-${variant} wf-btn-${size} ${className}`}
    {...rest}
  >
    {loading ? <span className="wf-spinner" aria-hidden="true" /> : leftIcon}
    <span>{children}</span>
    {!loading && rightIcon}
  </button>
);

/* ---------------- Input & Textarea ---------------- */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  helperText,
  error,
  leftIcon,
  rightSlot,
  disabled,
  type = 'text',
  id,
  ...rest
}) => {
  const [reveal, setReveal] = useState(false);
  const inputType = type === 'password' && reveal ? 'text' : type;

  return (
    <div className="wf-field">
      {label && (
        <label className="wf-label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className={`wf-input-wrap ${error ? 'has-error' : ''} ${disabled ? 'disabled' : ''}`}>
        {leftIcon}
        <input id={id} type={inputType} disabled={disabled} className="wf-input" {...rest} />
        {type === 'password' ? (
          <button
            type="button"
            className="wf-btn-ghost"
            style={{ border: 0, cursor: 'pointer', display: 'grid', placeItems: 'center' }}
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? 'Hide password' : 'Show password'}
          >
            {reveal ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        ) : (
          rightSlot
        )}
      </div>
      {error ? (
        <span className="wf-error-text">{error}</span>
      ) : helperText ? (
        <span className="wf-helper">{helperText}</span>
      ) : null}
    </div>
  );
};

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, helperText, error, disabled, id, ...rest }) => (
  <div className="wf-field">
    {label && (
      <label className="wf-label" htmlFor={id}>
        {label}
      </label>
    )}
    <div className={`wf-input-wrap ${error ? 'has-error' : ''} ${disabled ? 'disabled' : ''}`}>
      <textarea id={id} disabled={disabled} className="wf-textarea" {...rest} />
    </div>
    {error ? (
      <span className="wf-error-text">{error}</span>
    ) : helperText ? (
      <span className="wf-helper">{helperText}</span>
    ) : null}
  </div>
);

/* ---------------- Chip ---------------- */
export interface ChipProps {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
}

export const Chip: React.FC<ChipProps> = ({ label, selected, disabled, onClick, onRemove }) => (
  <button
    type="button"
    disabled={disabled}
    className={`wf-chip ${selected ? 'selected' : ''}`}
    onClick={onClick}
  >
    <span>{label}</span>
    {onRemove && (
      <span
        role="button"
        aria-label={`Remove ${label}`}
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        style={{ display: 'inline-flex', alignItems: 'center' }}
      >
        <X size={12} />
      </span>
    )}
  </button>
);

/* ---------------- Destination Card ---------------- */
export const DestinationCard: React.FC<{
  destination: Destination;
  isFavorite: boolean;
  onOpen: () => void;
  onToggleFavorite: () => void;
}> = ({ destination, isFavorite, onOpen, onToggleFavorite }) => (
  <article className="wf-card wf-card-hover">
    <div className="wf-dest-media" onClick={onOpen}>
      <img src={destination.heroImage} alt={destination.name} loading="lazy" />
      <span className="wf-dest-media-badge">{destination.category}</span>
      <button
        type="button"
        className="wf-heart-btn"
        aria-label={isFavorite ? 'Remove favorite' : 'Save favorite'}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite();
        }}
      >
        <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
    </div>
    <div className="wf-dest-body">
      <div className="wf-between">
        <h3 style={{ fontSize: 'var(--wf-text-md)', cursor: 'pointer' }} onClick={onOpen}>
          {destination.name}
        </h3>
        <span className="wf-row" style={{ gap: 'var(--wf-space-xxs)', fontWeight: 600 }}>
          <Star size={14} fill="currentColor" />
          {destination.rating.toFixed(1)}
        </span>
      </div>
      <div className="wf-row wf-muted" style={{ gap: 'var(--wf-space-xxs)', fontSize: 'var(--wf-text-xs)' }}>
        <MapPin size={12} />
        <span>
          {destination.country} · {destination.region}
        </span>
      </div>
      <p className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
        {destination.tagline}
      </p>
      <div className="wf-between" style={{ marginTop: 'var(--wf-space-xxs)' }}>
        <span style={{ fontWeight: 700 }}>
          ${destination.pricePerNight}
          <span className="wf-muted" style={{ fontWeight: 400, fontSize: 'var(--wf-text-xs)' }}>
            {' '}
            / night
          </span>
        </span>
        <Button size="sm" variant="secondary" onClick={onOpen}>
          View
        </Button>
      </div>
    </div>
  </article>
);

/* ---------------- Trip Card ---------------- */
export const TripCard: React.FC<{
  trip: Trip;
  onOpen: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}> = ({ trip, onOpen, onEdit, onDelete }) => {
  const statusTone = trip.status === 'upcoming' ? 'success' : trip.status === 'planning' ? 'info' : 'warning';
  return (
    <article className="wf-card wf-card-hover">
      <div className="wf-dest-media" onClick={onOpen}>
        <img src={trip.coverImage} alt={trip.title} loading="lazy" />
        <span className="wf-dest-media-badge">{trip.itinerary.length} items</span>
      </div>
      <div className="wf-dest-body">
        <div className="wf-between">
          <h3 style={{ fontSize: 'var(--wf-text-md)', cursor: 'pointer' }} onClick={onOpen}>
            {trip.title}
          </h3>
          <span className={`wf-badge ${statusTone}`}>{trip.status}</span>
        </div>
        <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
          {trip.destinationLabel} · {trip.startDate} → {trip.endDate}
        </div>
        <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
          {trip.travelers} travelers · ${trip.budget.toLocaleString()} budget
        </div>
        <div className="wf-row" style={{ marginTop: 'var(--wf-space-xs)' }}>
          <Button size="sm" variant="primary" onClick={onOpen}>
            Open Itinerary
          </Button>
          {onEdit && (
            <Button size="sm" variant="secondary" onClick={onEdit}>
              Edit
            </Button>
          )}
          {onDelete && (
            <Button size="sm" variant="ghost" onClick={onDelete} leftIcon={<Trash2 size={13} />}>
              Delete
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};

/* ---------------- Itinerary Item Card ---------------- */
export const ItineraryItemCard: React.FC<{
  item: ItineraryItem;
  onToggle?: () => void;
  onDelete?: () => void;
}> = ({ item, onToggle, onDelete }) => {
  const tone =
    item.category === 'flight'
      ? 'info'
      : item.category === 'stay'
        ? 'success'
        : item.category === 'dining'
          ? 'warning'
          : '';
  return (
    <div className={`wf-itinerary-item ${item.completed ? 'done' : ''}`}>
      <div className="wf-itinerary-time">
        <div>Day {item.day}</div>
        <div style={{ fontWeight: 700, color: 'var(--wf-text)' }}>{item.time}</div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="wf-row" style={{ gap: 'var(--wf-space-xs)' }}>
          <span className={`wf-badge ${tone}`}>{item.category}</span>
          <strong style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>{item.title}</strong>
        </div>
        <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)', marginTop: 'var(--wf-space-xxs)' }}>
          {item.location} · {item.duration}
          {item.cost > 0 ? ` · $${item.cost}` : ' · Free'}
        </div>
        {item.notes && (
          <p className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)', marginTop: 'var(--wf-space-xxs)' }}>
            {item.notes}
          </p>
        )}
      </div>
      <div className="wf-row" style={{ flexWrap: 'nowrap' }}>
        {onToggle && (
          <Button size="sm" variant={item.completed ? 'secondary' : 'ghost'} onClick={onToggle}>
            {item.completed ? 'Done' : 'Mark Done'}
          </Button>
        )}
        {onDelete && (
          <Button size="sm" variant="ghost" onClick={onDelete} aria-label="Remove item">
            <Trash2 size={14} />
          </Button>
        )}
      </div>
    </div>
  );
};

/* ---------------- Modal ---------------- */
export const Modal: React.FC<{
  open: boolean;
  title: string;
  onClose: () => void;
  size?: 'md' | 'lg';
  footer?: React.ReactNode;
  children: React.ReactNode;
}> = ({ open, title, onClose, size = 'md', footer, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="wf-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className={`wf-modal ${size === 'lg' ? 'wf-modal-lg' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="wf-modal-head">
          <h3>{title}</h3>
          <Button size="sm" variant="ghost" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </Button>
        </div>
        <div className="wf-modal-body">{children}</div>
        {footer && <div className="wf-modal-foot">{footer}</div>}
      </div>
    </div>
  );
};

/* ---------------- Toasts ---------------- */
export const ToastContainer: React.FC<{
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  if (!toasts.length) return null;
  return (
    <div className="wf-toast-stack" aria-live="polite">
      {toasts.map((t) => {
        const Icon =
          t.variant === 'success'
            ? CheckCircle2
            : t.variant === 'warning' || t.variant === 'error'
              ? AlertTriangle
              : Info;
        return (
          <div key={t.id} className={`wf-toast ${t.variant}`}>
            <Icon size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{t.title}</div>
              {t.message && (
                <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
                  {t.message}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              style={{ border: 0, background: 'transparent', cursor: 'pointer', color: 'var(--wf-text-dim)' }}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

/* ---------------- Empty & Error States ---------------- */
export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => (
  <div className="wf-state-box">
    <div className="wf-state-icon">
      <Compass size={24} />
    </div>
    <h3>{title}</h3>
    <p className="wf-muted" style={{ maxWidth: 420 }}>
      {description}
    </p>
    {actionLabel && onAction && (
      <Button variant="primary" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </div>
);

export const ErrorState: React.FC<{
  code?: string;
  title: string;
  description: string;
  onRetry?: () => void;
  retryLoading?: boolean;
}> = ({ code, title, description, onRetry, retryLoading }) => (
  <div className="wf-state-box">
    <div className="wf-state-icon danger">
      <AlertTriangle size={24} />
    </div>
    {code && <span className="wf-badge danger">{code}</span>}
    <h3>{title}</h3>
    <p className="wf-muted" style={{ maxWidth: 420 }}>
      {description}
    </p>
    {onRetry && (
      <Button variant="secondary" onClick={onRetry} loading={retryLoading}>
        Try Again
      </Button>
    )}
  </div>
);
