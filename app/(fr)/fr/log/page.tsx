import { LogPage, logMetadata } from '@/components/pages/log-page';

export const metadata = logMetadata('fr');

export default function Page() {
  return <LogPage lang="fr" />;
}
