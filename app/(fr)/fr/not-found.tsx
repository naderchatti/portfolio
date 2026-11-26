import { NotFoundView } from '@/components/not-found-view';
import { getMessages } from '@/lib/i18n';

export default function NotFound() {
  return <NotFoundView locale="fr" messages={getMessages('fr').notFound} />;
}
