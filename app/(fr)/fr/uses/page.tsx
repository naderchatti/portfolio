import { UsesPage, usesMetadata } from '@/components/pages/uses-page';

export const metadata = usesMetadata('fr');

export default function Page() {
  return <UsesPage lang="fr" />;
}
