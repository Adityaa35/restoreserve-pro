import Badge from '@/components/ui/Badge';
import { BookingStatus, RestaurantStatus } from '@/types';

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const map: Record<BookingStatus, { label: string; variant: any }> = {
    pending: { label: 'Pending', variant: 'warning' },
    confirmed: { label: 'Confirmed', variant: 'success' },
    cancelled: { label: 'Cancelled', variant: 'danger' },
    completed: { label: 'Completed', variant: 'info' },
    no_show: { label: 'No Show', variant: 'default' },
  };
  const { label, variant } = map[status];
  return <Badge variant={variant} dot>{label}</Badge>;
}

export function RestaurantStatusBadge({ status }: { status: RestaurantStatus }) {
  const map: Record<RestaurantStatus, { label: string; variant: any }> = {
    active: { label: 'Active', variant: 'success' },
    inactive: { label: 'Inactive', variant: 'default' },
    suspended: { label: 'Suspended', variant: 'danger' },
  };
  const { label, variant } = map[status];
  return <Badge variant={variant} dot>{label}</Badge>;
}