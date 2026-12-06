'use client';

import { useState } from 'react';
import { lessons, videos } from './lessons';
import Link from 'next/link';
import { useSavedState } from './storage';

function toggleItem(items, item) {
  return items.includes(item) ? items.filter(value => value !== item) : [...items, item];
}

export default function Course() {
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useSavedState('rotas-next-progress-v1', []);
  const [favorites, setFavorites] = useSavedState('rotas-next-favorites-v1', []);
  const [ratings, setRatings] = useSavedState('rotas-next-ratings-v1', {});
  const [showRatings, setShowRatings] = useState(false);
  const [notes, setNotes] = useSavedState('rotas-next-notes-v1', {});
  const lesson = lessons[index];
  const progress = Math.round(completed.length / lessons.length * 100);

  function openLesson(next) {
    setIndex(next);
    setShowRatings(false);
    document.getElementById('aula').scrollIntoView({ block: 'start' });
    document.getElementById('aula').focus({ preventScroll: true });
  }

  function completeLesson() {
    setCompleted(current => current.includes(index) ? current : [...current, index]);
    if (index + 1 < lessons.length) openLesson(index + 1);
  }

  return <>
    <a className="skip" href="#aula">Pular para a aula</a>
    <header className="header"><div className="header-inner">
      <a className="brand" href="#inicio"><span className="logo" aria-hidden="true">⌘</span> Dev<span>Aula</span></a>
      <nav aria-label="Navegação principal"><a className="current" href="#trilha">Trilha</a><Link href="/laboratorio">Laboratório</Link><a href="#recursos">Recursos</a></nav>
    </div></header>
    <main className="container" id="inicio">
      <section className="hero">
        <div className="hero-content"><p className="eyebrow"><span className="dot" /> NEXT.JS / APP ROUTER</p>
          <h1>Rotas e <em>Navegação<span>.</span></em></h1>
          <p>Aprenda a organizar páginas, compartilhar layouts e navegar com o App Router. Pratique em um catálogo com rotas reais.</p>
          <div className="actions"><a className="primary" href="#aula">Estudar a aula <span aria-hidden="true">↗</span></a><Link className="secondary" href="/laboratorio">Abrir laboratório</Link></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="terminal">
            <div className="terminal-bar"><i /><i /><i /><span>App Router</span></div>
            <div className="terminal-body"><p><b>$</b> app/laboratorio/</p><p><b>├─</b> layout.jsx</p><p><b>├─</b> page.jsx</p><p className="terminal-url">└─ [slug]/page.jsx</p></div>
          </div>
        </div>
      </section>
      <div className="course-layout" id="trilha">
        <aside aria-label="Aulas da trilha">
          <div className="sidebar">
            <div className="sidebar-title"><span className="section-icon" aria-hidden="true">▤</span><h2>Trilha do curso</h2></div>
            <div className="progress-caption"><span>{completed.length} de {lessons.length} aulas concluídas</span><strong>{progress}%</strong></div>
            <progress value={progress} max="100" aria-label="Progresso do curso" />
            <ol>{lessons.map((item, position) => <li key={item.title}>
              <button type="button" aria-current={position === index ? 'step' : undefined} onClick={() => openLesson(position)}>
                <span className="step">{completed.includes(position) ? '✓' : String(position + 1).padStart(2, '0')}</span>
                <span><strong>{item.title}</strong><small>{item.level} · {item.time}{favorites.includes(position) && ' · ★'}</small></span>
              </button>
            </li>)}</ol>
          </div>
        </aside>
        <div className="content">
          <article className="panel lesson" id="aula" tabIndex="-1">
            <div className="lesson-meta"><span className="tag">{lesson.level}</span><span>{lesson.time}</span><span>Aula {String(index + 1).padStart(2, '0')} / {String(lessons.length).padStart(2, '0')}</span></div>
            <h2>{lesson.title}</h2>
            <p className="intro">{lesson.intro}</p>
            <div className="lesson-actions">
              <button type="button" aria-pressed={favorites.includes(index)} onClick={() => setFavorites(current => toggleItem(current, index))}>{favorites.includes(index) ? '★ Favoritada' : '☆ Favoritar'}</button>
              <button type="button" aria-expanded={showRatings} onClick={() => setShowRatings(active => !active)}>{ratings[index] ? `Avaliação: ${ratings[index]}/5` : 'Avaliar'}</button>
            </div>
            {showRatings && <div className="filters" aria-label="Avaliar de 1 a 5">{[1,2,3,4,5].map(score => <button key={score} type="button" aria-label={`Dar nota ${score} de 5`} aria-pressed={ratings[index] === score} onClick={() => setRatings(current => ({ ...current, [index]: score }))}>{score} ★</button>)}</div>}
            <h3>{lesson.topic}</h3><p>{lesson.explanation}</p>
            <pre><code>{lesson.code}</code></pre><p>{lesson.read}</p>
            <div className="exercise"><h3>Pratique agora</h3><p>{lesson.exercise}</p><details key={index}><summary>Ver resposta</summary><p>{lesson.answer}</p></details></div>
            <h3>Materiais da aula</h3><ul className="links">{lesson.links.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{label} ↗</a></li>)}</ul>
            <details key={`notes-${index}`} className="notes">
              <summary>Comentários pessoais</summary>
              <label htmlFor="lesson-notes">Anote dúvidas ou ideias. As notas ficam neste navegador.</label>
              <textarea id="lesson-notes" value={notes[index] || ''} maxLength={2000} rows={3} onChange={event => setNotes({ ...notes, [index]: event.target.value })} />
            </details>
            <button type="button" className="primary" disabled={index === lessons.length - 1 && completed.includes(index)} onClick={completeLesson}>{index === lessons.length - 1 ? completed.includes(index) ? 'Aula concluída ✓' : 'Concluir aula ✓' : 'Concluir e avançar →'}</button>
          </article>
          <section className="panel">
            <p className="eyebrow">PROJETO EXECUTÁVEL</p>
            <h2>Catálogo de rotas</h2>
            <p>Abra um produto, confira o parâmetro <code>slug</code> e teste o que acontece com o histórico ao usar <code>push</code> ou <code>replace</code>.</p>
            <Link href="/laboratorio" className="primary">Experimentar o catálogo →</Link>
          </section>
          <section className="panel" id="recursos">
            <p className="eyebrow">CONTINUE ESTUDANDO</p><h2>Sites e canais</h2>
            <ul className="resource-list">{videos.map(([label, description, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{label} ↗</a><p>{description}</p></li>)}</ul>
            <ul className="links"><li><a href="https://developer.mozilla.org/pt-BR/docs/Learn_web_development" target="_blank" rel="noreferrer">MDN · Aprenda desenvolvimento web ↗</a></li><li><a href="https://git-scm.com/book/pt-br/v2" target="_blank" rel="noreferrer">Pro Git · Livro em português ↗</a></li></ul>
          </section>
        </div>
      </div>
    </main>
    <footer className="footer">DevAula <span>·</span> Rotas e Navegação <a href="#inicio">Voltar ao topo ↑</a></footer>
  </>;
}
