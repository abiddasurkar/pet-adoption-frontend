import { Suspense } from 'react';
import PetDetailsPage from '../../views/PetDetailsPage';
import PetCardSkeleton from '../../components/ui/PetCardSkeleton';

export const metadata = {
  title: 'Pet Details',
  description: 'View pet profile, temperament, health status, and apply for adoption.',
};

export default function PetRoutePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto px-4 py-12">
          <PetCardSkeleton count={1} />
        </div>
      }
    >
      <PetDetailsPage />
    </Suspense>
  );
}
