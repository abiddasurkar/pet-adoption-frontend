import LandingPage from '../views/LandingPage';
import { SITE_URL } from '../lib/config';

export const metadata = {
  title: 'Browse Available Pets for Adoption',
  description:
    'Explore dogs, cats, birds, and more waiting for a loving home. Search and filter available pets by species, breed, and age.',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'PetAdopt',
  url: `${SITE_URL}/`,
  description:
    'Full-stack Pet Adoption platform for browsing available pets and submitting adoption applications.',
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
    </>
  );
}
