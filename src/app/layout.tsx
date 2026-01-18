import { Inter, Outfit } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import { OrderProvider } from '@/contexts/OrderContext';
import Chatbot from '@/components/ui/Chatbot';
import Footer from '@/components/ui/Footer';
import { ToastProvider } from '@/contexts/ToastContext';
import './globals.css';
import { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  metadataBase: new URL('https://cartella-premium.vercel.app'), // Replace with actual domain
  title: {
    default: 'Cartella | Premium E-commerce & Luxury Lifestyle Store',
    template: '%s | Cartella'
  },
  description: 'Experience the pinnacle of luxury shopping with Cartella. Curated premium collections, world-class products, and a seamless shopping journey designed for the modern enthusiast.',
  keywords: ['e-commerce', 'luxury shopping', 'premium products', 'lifestyle store', 'fashion', 'essentials', 'curated collection', 'quality goods'],
  authors: [{ name: 'Cartella Experience Team' }],
  creator: 'Cartella',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://cartella-premium.vercel.app',
    siteName: 'Cartella',
    title: 'Cartella | Premium E-commerce Platform',
    description: 'Discover luxury shopping at Cartella. Premium products, exclusive deals, and seamless experience.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Cartella Premium Store'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cartella | Premium E-commerce Platform',
    description: 'Discover luxury shopping at Cartella. Premium products and exclusive deals.',
    images: ['/og-image.png'],
    creator: '@cartellastore'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#1a1a1a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100`}
        suppressHydrationWarning
      >
        <AuthProvider>
          <CartProvider>
            <OrderProvider>
              <ToastProvider>
                <div className="flex flex-col min-h-screen">
                  {children}
                </div>
                <Footer />
                <Chatbot />
              </ToastProvider>
            </OrderProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
