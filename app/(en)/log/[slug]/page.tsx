import { PostPage, postMetadata, postParams } from '@/components/pages/post-page';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return postParams('en');
}

export async function generateMetadata({ params }: Props) {
  return postMetadata('en', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <PostPage lang="en" slug={(await params).slug} />;
}
