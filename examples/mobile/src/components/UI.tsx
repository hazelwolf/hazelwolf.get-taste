import {
  CATEGORIES,
  type Destination,
  type ItineraryItem,
  REGIONS,
  type ToastMessage,
  type Trip,
} from '@wayfarer/shared';
import type React from 'react';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import { shadowStyle, useMobile } from '../context/MobileContext';
import { Icon, type IconName } from './Icons';

/* ---------------- RNButton ---------------- */
export const RNButton: React.FC<{
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: IconName;
  fullWidth?: boolean;
}> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
}) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;

  const isDisabled = disabled || loading;
  const bg =
    variant === 'primary'
      ? c.accent
      : variant === 'secondary'
        ? c.surface
        : variant === 'destructive'
          ? c.dangerSoft
          : 'transparent';
  const fg =
    variant === 'primary'
      ? c.accentInk
      : variant === 'destructive'
        ? c.danger
        : variant === 'ghost'
          ? c.textDim
          : c.text;
  const borderColor = variant === 'secondary' ? c.borderStrong : variant === 'destructive' ? c.danger : 'transparent';

  const padV = size === 'sm' ? s.xxs + 2 : size === 'lg' ? s.sm + 2 : s.xs + 2;
  const padH = size === 'sm' ? s.sm : size === 'lg' ? s.lg : s.md;
  const fontSize =
    size === 'sm' ? tokens.fonts.sizes.xs : size === 'lg' ? tokens.fonts.sizes.md : tokens.fonts.sizes.sm;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: s.xs,
        backgroundColor: bg,
        borderColor,
        borderWidth: 1,
        borderRadius: tokens.radii.pill,
        paddingVertical: padV,
        paddingHorizontal: padH,
        opacity: isDisabled ? 0.48 : pressed ? 0.85 : 1,
        alignSelf: fullWidth ? 'stretch' : 'flex-start',
        ...(variant === 'primary' ? shadowStyle(tokens.shadows.sm) : {}),
      })}
    >
      {loading ? (
        <ActivityIndicator size="small" color={fg} />
      ) : icon ? (
        <Icon name={icon} size={15} color={fg} />
      ) : null}
      <Text style={{ color: fg, fontSize, fontWeight: tokens.fonts.weights.semibold }}>{title}</Text>
    </Pressable>
  );
};

/* ---------------- RNInput ---------------- */
export const RNInput: React.FC<
  TextInputProps & {
    label?: string;
    helperText?: string;
    error?: string;
    leftIcon?: IconName;
    disabled?: boolean;
    password?: boolean;
  }
> = ({ label, helperText, error, leftIcon, disabled, password, style, ...rest }) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const [reveal, setReveal] = useState(false);

  return (
    <View style={{ gap: s.xxs }}>
      {label ? (
        <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.semibold, color: c.textDim }}>
          {label}
        </Text>
      ) : null}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: s.xs,
          backgroundColor: c.bgSunk,
          borderColor: error ? c.danger : c.borderStrong,
          borderWidth: 1,
          borderRadius: tokens.radii.sm,
          paddingHorizontal: s.sm,
          paddingVertical: s.xs,
          opacity: disabled ? 0.55 : 1,
        }}
      >
        {leftIcon ? <Icon name={leftIcon} size={16} color={c.textFaint} /> : null}
        <TextInput
          editable={!disabled}
          secureTextEntry={Boolean(password && !reveal)}
          placeholderTextColor={c.textFaint}
          style={[
            {
              flex: 1,
              color: c.text,
              fontSize: tokens.fonts.sizes.sm,
              paddingVertical: 2,
            },
            style,
          ]}
          {...rest}
        />
        {password ? (
          <Pressable onPress={() => setReveal((v) => !v)}>
            <Icon name={reveal ? 'eyeOff' : 'eye'} size={16} color={c.textDim} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.danger, fontWeight: tokens.fonts.weights.medium }}>
          {error}
        </Text>
      ) : helperText ? (
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>{helperText}</Text>
      ) : null}
    </View>
  );
};

/* ---------------- RNChip ---------------- */
export const RNChip: React.FC<{
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  removable?: boolean;
  onRemove?: () => void;
}> = ({ label, selected, disabled, onPress, removable, onRemove }) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing.xxs,
        paddingHorizontal: tokens.spacing.sm,
        paddingVertical: tokens.spacing.xxs + 2,
        borderRadius: tokens.radii.pill,
        backgroundColor: selected ? c.accent : c.surface,
        borderWidth: 1,
        borderColor: selected ? c.accent : c.border,
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <Text
        style={{
          fontSize: tokens.fonts.sizes.xs,
          fontWeight: tokens.fonts.weights.medium,
          color: selected ? c.accentInk : c.textDim,
        }}
      >
        {label}
      </Text>
      {removable && onRemove ? (
        <Pressable onPress={onRemove}>
          <Icon name="close" size={12} color={selected ? c.accentInk : c.textDim} />
        </Pressable>
      ) : null}
    </Pressable>
  );
};

/* ---------------- DestinationCard ---------------- */
export const DestinationCard: React.FC<{
  destination: Destination;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
  variant?: 'carousel' | 'list';
  width?: number;
}> = ({ destination, isFavorite, onPress, onToggleFavorite, variant = 'list', width }) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;

  return (
    <Pressable
      onPress={onPress}
      style={{
        width: variant === 'carousel' ? width || 260 : '100%',
        backgroundColor: c.bgElevated,
        borderRadius: tokens.radii.lg,
        borderWidth: 1,
        borderColor: c.borderFrost,
        overflow: 'hidden',
        ...shadowStyle(tokens.shadows.sm),
      }}
    >
      <View style={{ height: variant === 'carousel' ? 168 : 150, position: 'relative' }}>
        <Image source={{ uri: destination.heroImage }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        <View
          style={{
            position: 'absolute',
            top: s.xs,
            left: s.xs,
            paddingHorizontal: s.xs,
            paddingVertical: 3,
            borderRadius: tokens.radii.pill,
            backgroundColor: c.glass,
          }}
        >
          <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.text, fontWeight: tokens.fonts.weights.semibold }}>
            {destination.category}
          </Text>
        </View>
        <Pressable
          onPress={onToggleFavorite}
          style={{
            position: 'absolute',
            top: s.xs,
            right: s.xs,
            width: 32,
            height: 32,
            borderRadius: tokens.radii.pill,
            backgroundColor: c.glass,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="heart" size={16} color={c.text} filled={isFavorite} />
        </Pressable>
      </View>
      <View style={{ padding: s.sm, gap: s.xxs }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text
            style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}
            numberOfLines={1}
          >
            {destination.name}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <Icon name="star" size={13} color={c.warning} filled />
            <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.semibold, color: c.text }}>
              {destination.rating.toFixed(1)}
            </Text>
          </View>
        </View>
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }} numberOfLines={1}>
          {destination.country} · {destination.region}
        </Text>
        <Text
          style={{
            fontSize: tokens.fonts.sizes.sm,
            fontWeight: tokens.fonts.weights.bold,
            color: c.text,
            marginTop: 2,
          }}
        >
          ${destination.pricePerNight}
          <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.regular, color: c.textDim }}>
            {' '}
            / night
          </Text>
        </Text>
      </View>
    </Pressable>
  );
};

/* ---------------- TripCard ---------------- */
export const TripCard: React.FC<{ trip: Trip; onPress: () => void }> = ({ trip, onPress }) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const badgeBg = trip.status === 'upcoming' ? c.successSoft : trip.status === 'planning' ? c.infoSoft : c.warningSoft;
  const badgeFg = trip.status === 'upcoming' ? c.success : trip.status === 'planning' ? c.info : c.warning;

  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: 'row',
        backgroundColor: c.bgElevated,
        borderRadius: tokens.radii.lg,
        borderWidth: 1,
        borderColor: c.borderFrost,
        overflow: 'hidden',
        padding: s.xs,
        gap: s.sm,
        ...shadowStyle(tokens.shadows.sm),
      }}
    >
      <Image
        source={{ uri: trip.coverImage }}
        style={{ width: 88, height: 88, borderRadius: tokens.radii.md }}
        resizeMode="cover"
      />
      <View style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 2 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: s.xs }}>
          <Text
            style={{ flex: 1, fontSize: tokens.fonts.sizes.sm, fontWeight: tokens.fonts.weights.bold, color: c.text }}
            numberOfLines={1}
          >
            {trip.title}
          </Text>
          <View
            style={{
              backgroundColor: badgeBg,
              paddingHorizontal: s.xs,
              paddingVertical: 2,
              borderRadius: tokens.radii.pill,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontWeight: tokens.fonts.weights.bold,
                color: badgeFg,
                textTransform: 'uppercase',
              }}
            >
              {trip.status}
            </Text>
          </View>
        </View>
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }} numberOfLines={1}>
          {trip.destinationLabel}
        </Text>
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>
          {trip.startDate} · {trip.itinerary.length} stops · ${trip.budget.toLocaleString()}
        </Text>
      </View>
    </Pressable>
  );
};

/* ---------------- TimelineItemCard ---------------- */
export const TimelineItemCard: React.FC<{
  item: ItineraryItem;
  isLast: boolean;
  onToggle: () => void;
}> = ({ item, isLast, onToggle }) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const dotColor =
    item.category === 'flight'
      ? c.info
      : item.category === 'stay'
        ? c.success
        : item.category === 'dining'
          ? c.warning
          : c.accent;

  return (
    <View style={{ flexDirection: 'row', gap: s.sm }}>
      {/* Rail */}
      <View style={{ width: 22, alignItems: 'center' }}>
        <View
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: item.completed ? c.success : dotColor,
            marginTop: s.sm,
          }}
        />
        {!isLast ? <View style={{ flex: 1, width: 2, backgroundColor: c.borderStrong, marginTop: 4 }} /> : null}
      </View>

      {/* Card */}
      <Pressable
        onPress={onToggle}
        style={{
          flex: 1,
          backgroundColor: c.bgElevated,
          borderRadius: tokens.radii.md,
          borderWidth: 1,
          borderColor: c.border,
          padding: s.sm,
          marginBottom: s.sm,
          opacity: item.completed ? 0.65 : 1,
          gap: 3,
          ...shadowStyle(tokens.shadows.sm),
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.textDim }}>
            Day {item.day} · {item.time} · {item.category.toUpperCase()}
          </Text>
          {item.completed ? <Icon name="check" size={14} color={c.success} /> : null}
        </View>
        <Text
          style={{
            fontSize: tokens.fonts.sizes.sm,
            fontWeight: tokens.fonts.weights.bold,
            color: c.text,
            textDecorationLine: item.completed ? 'line-through' : 'none',
          }}
        >
          {item.title}
        </Text>
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>
          {item.location} · {item.duration} · {item.cost > 0 ? `$${item.cost}` : 'Free'}
        </Text>
        {item.notes ? (
          <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textFaint, marginTop: 2 }}>{item.notes}</Text>
        ) : null}
      </Pressable>
    </View>
  );
};

/* ---------------- RNModal ---------------- */
export const RNModal: React.FC<{
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ visible, title, onClose, children }) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: c.overlay,
          alignItems: 'center',
          justifyContent: 'center',
          padding: s.md,
        }}
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: 380,
            backgroundColor: c.bgElevated,
            borderRadius: tokens.radii.lg,
            borderWidth: 1,
            borderColor: c.borderStrong,
            padding: s.md,
            gap: s.sm,
            ...shadowStyle(tokens.shadows.lg),
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: tokens.fonts.sizes.lg, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
              {title}
            </Text>
            <Pressable onPress={onClose}>
              <Icon name="close" size={18} color={c.textDim} />
            </Pressable>
          </View>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

/* ---------------- FilterBottomSheet ---------------- */
export const FilterBottomSheet: React.FC<{
  visible: boolean;
  onClose: () => void;
}> = ({ visible, onClose }) => {
  const { tokens, filters, setFilters, resetFilters } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable onPress={onClose} style={{ flex: 1, backgroundColor: c.overlay, justifyContent: 'flex-end' }}>
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={{
            backgroundColor: c.bgElevated,
            borderTopLeftRadius: tokens.radii.xl,
            borderTopRightRadius: tokens.radii.xl,
            padding: s.lg,
            gap: s.md,
            maxHeight: '82%',
            ...shadowStyle(tokens.shadows.lg),
          }}
        >
          <View style={{ alignItems: 'center' }}>
            <View style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: c.borderStrong }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: tokens.fonts.sizes.lg, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
              Filter Destinations
            </Text>
            <Pressable onPress={onClose}>
              <Icon name="close" size={18} color={c.textDim} />
            </Pressable>
          </View>

          <ScrollView style={{ flexGrow: 0 }} contentContainerStyle={{ gap: s.md }}>
            <View style={{ gap: s.xs }}>
              <Text
                style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.textDim }}
              >
                REGION
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: s.xs }}>
                {REGIONS.map((r) => (
                  <RNChip
                    key={r}
                    label={r}
                    selected={filters.region === r}
                    onPress={() => setFilters((f) => ({ ...f, region: r }))}
                  />
                ))}
              </View>
            </View>

            <View style={{ gap: s.xs }}>
              <Text
                style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.textDim }}
              >
                CATEGORY
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: s.xs }}>
                {CATEGORIES.map((cat) => (
                  <RNChip
                    key={cat}
                    label={cat}
                    selected={filters.category === cat}
                    onPress={() => setFilters((f) => ({ ...f, category: cat }))}
                  />
                ))}
              </View>
            </View>

            <View style={{ gap: s.xs }}>
              <Text
                style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.textDim }}
              >
                MAX PRICE / NIGHT
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: s.xs }}>
                {[200, 300, 400, 500].map((p) => (
                  <RNChip
                    key={p}
                    label={p === 500 ? 'Any' : `≤ $${p}`}
                    selected={filters.maxPrice === p}
                    onPress={() => setFilters((f) => ({ ...f, maxPrice: p }))}
                  />
                ))}
              </View>
            </View>

            <View style={{ gap: s.xs }}>
              <Text
                style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.textDim }}
              >
                MINIMUM RATING
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: s.xs }}>
                {[0, 4.7, 4.8, 4.9].map((r) => (
                  <RNChip
                    key={r}
                    label={r === 0 ? 'Any' : `${r}+ ★`}
                    selected={filters.minRating === r}
                    onPress={() => setFilters((f) => ({ ...f, minRating: r }))}
                  />
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={{ flexDirection: 'row', gap: s.xs, justifyContent: 'space-between' }}>
            <RNButton title="Reset" variant="ghost" onPress={resetFilters} />
            <RNButton title="Apply Filters" variant="primary" onPress={onClose} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

/* ---------------- ToastBanner ---------------- */
export const ToastBanner: React.FC<{ toast: ToastMessage | null; onDismiss: () => void }> = ({ toast, onDismiss }) => {
  const { tokens } = useMobile();
  if (!toast) return null;
  const c = tokens.colors;
  const s = tokens.spacing;
  const stripe =
    toast.variant === 'success'
      ? c.success
      : toast.variant === 'warning'
        ? c.warning
        : toast.variant === 'error'
          ? c.danger
          : c.info;

  return (
    <Pressable
      onPress={onDismiss}
      style={{
        position: 'absolute',
        top: s.md,
        left: s.md,
        right: s.md,
        zIndex: 99,
        flexDirection: 'row',
        alignItems: 'center',
        gap: s.xs,
        backgroundColor: c.bgElevated,
        borderRadius: tokens.radii.md,
        borderWidth: 1,
        borderColor: c.borderStrong,
        borderLeftWidth: 4,
        borderLeftColor: stripe,
        padding: s.sm,
        ...shadowStyle(tokens.shadows.lg),
      }}
    >
      <Icon name={toast.variant === 'success' ? 'check' : 'alert'} size={16} color={stripe} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
          {toast.title}
        </Text>
        {toast.message ? (
          <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>{toast.message}</Text>
        ) : null}
      </View>
      <Icon name="close" size={14} color={c.textDim} />
    </Pressable>
  );
};

/* ---------------- Empty & Error States ---------------- */
export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  return (
    <View
      style={{
        backgroundColor: c.bgElevated,
        borderRadius: tokens.radii.lg,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: c.borderStrong,
        padding: s.lg,
        alignItems: 'center',
        gap: s.xs,
      }}
    >
      <View
        style={{
          width: 46,
          height: 46,
          borderRadius: 23,
          backgroundColor: c.accentSoft,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name="compass" size={22} color={c.accent} />
      </View>
      <Text
        style={{
          fontSize: tokens.fonts.sizes.md,
          fontWeight: tokens.fonts.weights.bold,
          color: c.text,
          textAlign: 'center',
        }}
      >
        {title}
      </Text>
      <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim, textAlign: 'center' }}>{description}</Text>
      {actionLabel && onAction ? <RNButton title={actionLabel} size="sm" onPress={onAction} /> : null}
    </View>
  );
};

export const ErrorState: React.FC<{
  code?: string;
  title: string;
  description: string;
  onRetry?: () => void;
}> = ({ code, title, description, onRetry }) => {
  const { tokens } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  return (
    <View
      style={{
        backgroundColor: c.bgElevated,
        borderRadius: tokens.radii.lg,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: c.danger,
        padding: s.lg,
        alignItems: 'center',
        gap: s.xs,
      }}
    >
      <View
        style={{
          width: 46,
          height: 46,
          borderRadius: 23,
          backgroundColor: c.dangerSoft,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name="alert" size={22} color={c.danger} />
      </View>
      {code ? (
        <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.danger }}>
          ERROR {code}
        </Text>
      ) : null}
      <Text
        style={{
          fontSize: tokens.fonts.sizes.md,
          fontWeight: tokens.fonts.weights.bold,
          color: c.text,
          textAlign: 'center',
        }}
      >
        {title}
      </Text>
      <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim, textAlign: 'center' }}>{description}</Text>
      {onRetry ? <RNButton title="Try Again" variant="secondary" size="sm" onPress={onRetry} /> : null}
    </View>
  );
};
