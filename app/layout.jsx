import './style.css';

export const metadata = {
  title: 'Rotas e Navegação no Next.js | DevAula',
  description: 'Aprenda rotas, layouts, Link, useRouter e parâmetros com o App Router.',
};

export default function Layout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
