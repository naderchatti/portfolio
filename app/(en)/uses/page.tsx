import { UsesPage, usesMetadata } from '@/components/pages/uses-page';

export const metadata = usesMetadata('en');

export default function Page() {
  return <UsesPage lang="en" />;
}
