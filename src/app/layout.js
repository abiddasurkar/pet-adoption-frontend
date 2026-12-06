import Script from 'next/script';
import '../index.css';
import Providers from './providers';
import { SITE_URL, BASE_PATH } from '../lib/config';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'PetAdopt — Find Your Perfect Pet Companion',
    template: '%s | PetAdopt',
  },
  description:
    'Browse verified dogs, cats, rabbits, and companion animals available for adoption. Apply online and track your adoption journey with PetAdopt.',
  keywords: [
    'pet adoption',
    'adopt a dog',
    'adopt a cat',
    'animal shelter',
    'rescue pets',
    'PetAdopt',
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    siteName: 'PetAdopt',
    title: 'PetAdopt — Find Your Perfect Pet Companion',
    description:
      'Browse available pets, filter by species, breed, and age, and submit your adoption application online.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PetAdopt — Find Your Perfect Pet Companion',
    description:
      'Browse available pets and start your adoption journey today.',
  },
  icons: {
    icon: `${BASE_PATH}/favicon.ico`,
  },
  manifest: `${BASE_PATH}/manifest.json`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
