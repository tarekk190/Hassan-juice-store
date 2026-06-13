import type { Schedule } from '@/types'

export const mockSchedules: Schedule[] = [
  {
    id: 'sch-1',
    productId: 'sunrise-orange',
    productSlug: 'sunrise-orange',
    productName: 'Sunrise Orange',
    productImage:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=400&auto=format&fit=crop&q=80',
    size: { id: 'md', label: 'Medium', volume: '500ml', price: 8.99 },
    quantity: 1,
    time: '07:30',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    startDate: '2026-06-01',
    status: 'active',
    deliveryMethod: 'pickup',
    location: 'Main Street Store',
    createdAt: '2026-06-01T09:00:00.000Z',
  },
  {
    id: 'sch-2',
    productId: 'green-machine',
    productSlug: 'green-machine',
    productName: 'Green Machine',
    productImage:
      'https://images.unsplash.com/photo-1610970881699-d43fe6b862f8?w=400&h=400&auto=format&fit=crop&q=80',
    size: { id: 'lg', label: 'Large', volume: '750ml', price: 13.99 },
    quantity: 1,
    time: '12:00',
    days: ['Mon', 'Wed', 'Fri'],
    startDate: '2026-06-05',
    status: 'active',
    deliveryMethod: 'delivery',
    location: '42 Wellness Lane, NY',
    createdAt: '2026-06-05T10:00:00.000Z',
  },
  {
    id: 'sch-3',
    productId: 'berry-bliss',
    productSlug: 'berry-bliss',
    productName: 'Berry Bliss',
    productImage:
      'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=400&auto=format&fit=crop&q=80',
    size: { id: 'md', label: 'Medium', volume: '500ml', price: 9.49 },
    quantity: 2,
    time: '08:00',
    days: ['Sat', 'Sun'],
    startDate: '2026-06-10',
    status: 'paused',
    deliveryMethod: 'delivery',
    createdAt: '2026-06-10T11:00:00.000Z',
  },
]
