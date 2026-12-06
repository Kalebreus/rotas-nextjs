import Link from 'next/link';

export default function NotFound() {
  return <main className="container lab-shell">
    <section className="panel">
      <p className="eyebrow">404</p>
      <h1>Página não encontrada</h1>
      <p>Confira o endereço ou escolha um produto no catálogo.</p>
      <div className="actions">
        <Link href="/laboratorio" className="primary">Abrir catálogo</Link>
        <Link href="/" className="secondary">Voltar ao curso</Link>
      </div>
    </section>
  </main>;
}
