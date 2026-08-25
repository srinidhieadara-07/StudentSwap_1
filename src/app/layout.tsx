import type { Metadata, Viewport } from 'next';
import { Anton, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ListingsProvider } from '@/context/ListingsContext';
import { EventsProvider } from '@/context/EventsContext';
import { ChatProvider } from '@/context/ChatContext';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'StudentSwap | SRM University Events, Clubs & Campus Platform',
  description:
    'The modern campus platform for SRM University students. Discover hackathons, workshops, cultural fests, student clubs, research opportunities, and campus marketplace across all SRM campuses.',
  keywords: [
    'SRM University events',
    'SRM student hub',
    'SRM hackathons',
    'SRMIST clubs',
    'SRM opportunities',
    'SRM campus calendar',
    'SRM marketplace',
    'SRMIST student community',
  ],
  authors: [{ name: 'StudentSwap Team' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fff8f6',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${anton.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container relative min-h-screen flex flex-col">
        <AuthProvider>
          <EventsProvider>
            <ListingsProvider>
              <ChatProvider>
                <ToastProvider>
                  <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0" />
                  <Navbar />
                  <div className="flex-1 relative z-10">{children}</div>
                  <Footer />
                </ToastProvider>
              </ChatProvider>
            </ListingsProvider>
          </EventsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
