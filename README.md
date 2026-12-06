# Rotas e Navegação no Next.js

Curso independente em português com seis aulas, exercícios, exemplos e um catálogo executável com rotas reais.

## Rodar localmente

Use Node.js 24. Execute `npm ci` seguido de `npm run dev`. Abra a URL que o terminal indicar e entre no laboratório.

- `app/laboratorio/layout.jsx` envolve o catálogo e as telas dos produtos.
- `app/laboratorio/navigation.jsx` usa `Link`, `usePathname` e `useRouter`.
- `app/laboratorio/[slug]/page.jsx` pré-gera os detalhes pelo `generateStaticParams`.

Para testar a exportação, execute `npm run build` e sirva `out/` via HTTP.

## GitHub Pages

Configure **GitHub Actions** como a origem do Pages. Envios para `main` geram e publicam os arquivos de `out` com o prefixo detectado pelo workflow. O laboratório pode ser acessado diretamente, inclusive nas páginas individuais de produto.
