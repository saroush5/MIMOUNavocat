import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import App from './App';
import { anneesExperience } from './data/cabinet';

function renderApp() {
  return render(
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>,
  );
}

test("affiche le nom du cabinet et la page d'accueil", () => {
  renderApp();
  expect(screen.getByText(/Maître Dalia MIMOUN, Avocat/)).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { level: 1, name: /Cabinet d’avocat à Bagnolet/ }),
  ).toBeInTheDocument();
});

test('le lien téléphone correspond au numéro affiché', () => {
  renderApp();
  const liens = screen.getAllByRole('link', { name: /01\.49\.88\.15\.05/ });
  liens.forEach((lien) => expect(lien).toHaveAttribute('href', 'tel:+33149881505'));
});

test.each([
  ['#/prestations', /Prestations/],
  ['#/acces', /Accès/],
  ['#/contact', /Contact/],
  ['#/propos', /À propos/],
])('la page %s s’affiche sans erreur ni avertissement', (hash, titre) => {
  const erreurs = jest.spyOn(console, 'error').mockImplementation(() => {});
  window.location.hash = hash;
  renderApp();
  expect(screen.getByRole('heading', { level: 1, name: titre })).toBeInTheDocument();
  expect(erreurs).not.toHaveBeenCalled();
  erreurs.mockRestore();
  window.location.hash = '';
});

test('chaque page a son titre et la fiche Google du cabinet est présente', () => {
  window.location.hash = '#/prestations';
  const { container } = renderApp();
  expect(document.title).toMatch(/Prestations/);
  expect(document.head.querySelector('meta[name="keywords"]').content).toMatch(
    /avocat divorce Bagnolet/,
  );
  const fiche = JSON.parse(
    container.querySelector('script[type="application/ld+json"]').textContent,
  );
  expect(fiche['@type']).toBe('LegalService');
  expect(fiche.address.postalCode).toBe('93170');
  expect(fiche.openingHoursSpecification).toHaveLength(2);
  window.location.hash = '';
});

test("calcule les années d'expérience à partir de la date du serment", () => {
  expect(anneesExperience(new Date(2026, 6, 2))).toBe(23);
  expect(anneesExperience(new Date(2026, 6, 3))).toBe(24);
});
