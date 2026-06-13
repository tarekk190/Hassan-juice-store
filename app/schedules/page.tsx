import type { Metadata } from 'next'
import SchedulesContent from './SchedulesContent'

export const metadata: Metadata = {
  title: 'My Schedules',
  description: 'Manage your recurring daily juice and smoothie orders — pause, edit, or cancel any time.',
}

export default function SchedulesPage() {
  return <SchedulesContent />
}
