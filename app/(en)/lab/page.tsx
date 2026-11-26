import { LabPage, labMetadata } from '@/components/pages/lab-page';

export const metadata = labMetadata('en');

export default function Page() {
  return <LabPage lang="en" />;
}
