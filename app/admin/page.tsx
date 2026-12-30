import type { Metadata } from 'next';
import { BUSINESS } from '@/lib/ripeyield-data';
import { AdminInbox } from '@/components/AdminInbox';
import { ThemeAndLocaleProvider } from '@/components/ThemeAndLocaleProvider';

export const metadata: Metadata = {
  title: 'Owner Dashboard',
  description: 'Private Supabase owner dashboard for Ripeyield quote requests and contact messages.',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <ThemeAndLocaleProvider>
      <AdminInbox />
    </ThemeAndLocaleProvider>
  );
}
