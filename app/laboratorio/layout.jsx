import Link from 'next/link';
import Navigation from './navigation';

export const metadata = {
  title: 'Laboratório de rotas | DevAula',
  description: 'Explore um catálogo com rotas reais, layout compartilhado, Link e useRouter.',
};

export default function LaboratoryLayout({ children }) {
  return <main className="container lab-shell">
    <a className="skip" href="#tela">Pular para a tela do catálogo</a>
    <Link href="/" className="back-link">← Voltar ao curso</Link>
    <section className="lab-title">
      <p className="eyebrow">PROJETO EXECUTÁVEL · APP ROUTER</p>
      <h1>Catálogo de rotas<span>.</span></h1>
      <p>Use os links do menu ou o seletor com <code>useRouter</code>. Acompanhe a URL e o conteúdo de <code>children</code> em cada tela.</p>
    </section>
    <div className="course-layout lab-layout">
      <aside className="panel"><Navigation /></aside>
      <div className="panel route-outlet" id="tela" tabIndex="-1">{children}</div>
    </div>
  </main>;
}
