import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Assistant - Manage Tasks, Reminders & Your Schedule',
  description: 'Your personal AI organizer - chat with it right on this site, or over WhatsApp.',
  keywords: 'AI, assistant, productivity, chat, WhatsApp, Next.js',
  openGraph: {
    title: 'AI Assistant - Manage Tasks, Reminders & Your Schedule',
    description: 'Manage tasks and schedules with ease.',
    url: 'https://my-ai-assistant-site.vercel.app',
    siteName: 'AI Assistant',
    images: [
      {
        url: 'https://my-ai-assistant-site.vercel.app/images/hero-chat.avif',
        width: 800,
        height: 600,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}