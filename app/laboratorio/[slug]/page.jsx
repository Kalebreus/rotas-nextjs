import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '../products';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  return product ? { title: `${product.name} | Catálogo de rotas` } : {};
}

export default async function Product({ params }) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();

  return <>
    <p className="eyebrow">APP/LABORATORIO/[SLUG]/PAGE.JSX</p>
    <h2>{product.name}</h2>
    <p>{product.description}</p>
    <dl className="route-data">
      <div><dt>Segmento dinâmico</dt><dd><code>[slug]</code></dd></div>
      <div><dt>Parâmetro recebido</dt><dd><code>{JSON.stringify({ slug })}</code></dd></div>
      <div><dt>Arquivo gerado</dt><dd><code>out/laboratorio/{slug}/index.html</code></dd></div>
    </dl>
    <pre><code>{`// Parâmetros desta página\nconst { slug } = await params;\n// slug === "${slug}"`}</code></pre>
    <Link href="/laboratorio" className="secondary">Voltar ao catálogo</Link>
  </>;
}
