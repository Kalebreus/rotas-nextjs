'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { products } from './products';

const routes = [
  { path: '/laboratorio', label: 'Catálogo' },
  ...products.map(product => ({ path: '/laboratorio/' + product.slug, label: product.name })),
];

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname().replace(/\/$/, '');
  const [destination, setDestination] = useState(routes[1].path);
  const [note, setNote] = useState('');

  return <>
    <h2>Layout compartilhado</h2>
    <label htmlFor="layout-note">Nota de teste</label>
    <input id="layout-note" value={note} onChange={event => setNote(event.target.value)} maxLength={100} placeholder="Digite e navegue…" />
    <p>Esta nota fica enquanto você navega entre produtos no mesmo layout. Recarregar reinicia o campo.</p>
    <nav className="lab-menu" aria-label="Links do catálogo">
      {routes.map(({ path, label }) => <Link key={path} href={path} aria-current={pathname === path ? 'page' : undefined}>{label}</Link>)}
    </nav>
    <label htmlFor="route-target">Destino do useRouter</label>
    <select id="route-target" value={destination} onChange={event => setDestination(event.target.value)}>
      {routes.map(({ path, label }) => <option key={path} value={path}>{label}</option>)}
    </select>
    <div className="filters" role="group" aria-label="Ações do useRouter">
      <button type="button" onClick={() => router.push(destination)}>push</button>
      <button type="button" onClick={() => router.replace(destination)}>replace</button>
    </div>
    <p className="active-route" aria-live="polite">Rota ativa <code>{pathname}</code></p>
  </>;
}
