import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { donneesStructurees, seoDeLaPage } from '../data/seo';

function definirMeta(attribut, nom, contenu) {
  let balise = document.head.querySelector(`meta[${attribut}="${nom}"]`);
  if (!balise) {
    balise = document.createElement('meta');
    balise.setAttribute(attribut, nom);
    document.head.appendChild(balise);
  }
  balise.setAttribute('content', contenu);
}

/** Met à jour le titre, la description et les mots-clés selon la page affichée. */
function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { titre, description, motsCles } = seoDeLaPage(pathname);
    document.title = titre;
    definirMeta('name', 'description', description);
    definirMeta('name', 'keywords', motsCles);
    definirMeta('property', 'og:title', titre);
    definirMeta('property', 'og:description', description);
  }, [pathname]);

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(donneesStructurees()) }}
    />
  );
}

export default Seo;
