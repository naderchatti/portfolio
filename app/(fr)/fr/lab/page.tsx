import { LabPage, labMetadata } from '@/components/pages/lab-page';

export const metadata = labMetadata('fr');

export default function Page() {
  return <LabPage lang="fr" />;
}
