import { notFound } from 'next/navigation';
import AiServicePage from '../../../../components/AiServicePage';
import { aiPages, aiPath } from '../../../../lib/aiPages';
import { aiServices } from '../../../../lib/services';
import { seo } from '../../../../lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => aiPages.map(({ slug }) => ({ slug }));

async function find({ params }: Props) {
  const { slug } = await params;
  const page = aiPages.find((p) => p.slug === slug);
  const service = aiServices.find((s) => s.id === page?.id);
  if (!page || !service) notFound();
  return { page, service };
}

export async function generateMetadata(props: Props) {
  const { page } = await find(props);
  return seo(aiPath(page.id), page);
}

export default async function Page(props: Props) {
  return <AiServicePage {...await find(props)}/>;
}
