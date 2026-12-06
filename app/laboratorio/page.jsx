import Link from 'next/link';
import { products } from './products';

export default function Catalog() {
  return <>
    <p className="eyebrow">APP/LABORATORIO/PAGE.JSX</p>
    <h2>Escolha um produto</h2>
    <p>Os endereços abaixo têm o mesmo layout. Cada detalhe é uma página gerada no build para um valor conhecido de <code>slug</code>.</p>
    <ul className="catalog">
      {products.map(({ slug, name, category }) => <li key={slug}>
        <Link href={`/laboratorio/${slug}`}><strong>{name}</strong><span>{category} ↗</span></Link>
      </li>)}
    </ul>
    <details><summary>Experimento com o histórico</summary>
      <ol>
        <li>Digite uma nota e abra Teclado pelo menu. A nota deve permanecer.</li>
        <li>Escolha Mouse no seletor e clique em push. Use Voltar para retornar a Teclado.</li>
        <li>Em Teclado, escolha Monitor e use replace. Agora Voltar retorna ao catálogo, porque Monitor tomou o lugar de Teclado nessa entrada.</li>
      </ol>
    </details>
  </>;
}
