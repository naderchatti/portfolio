import { LogPage, logMetadata } from '@/components/pages/log-page';

export const metadata = logMetadata('en');

export default function Page() {
  return <LogPage lang="en" />;
}
