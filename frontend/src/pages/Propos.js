import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SectionTitle from '../components/SectionTitle';
import cabinet, { anneesExperience } from '../data/cabinet';

function Paragraphes({ children }) {
  return (
    <Stack spacing={1.5} sx={{ mb: 5, '& p': { textAlign: 'justify' } }}>
      {children}
    </Stack>
  );
}

function Propos() {
  const horaires = cabinet.horaires.charAt(0).toLowerCase() + cabinet.horaires.slice(1);

  return (
    <>
      <SectionTitle component="h1">À propos</SectionTitle>
      <Paragraphes>
        <Typography>
          Maître Dalia MIMOUN, membre du Barreau de Seine-Saint-Denis (BOBIGNY), exerce son
          activité depuis l’année 2002 au sein de son cabinet, idéalement situé au cœur de
          BAGNOLET.
        </Typography>
        <Typography>
          Maître MIMOUN vous offre l’opportunité de la consulter au sein de son cabinet ou à
          distance, grâce à des consultations en visioconférence ou téléphoniques, {horaires}. Vous
          pouvez prendre rendez-vous par téléphone au{' '}
          <Link href={cabinet.telephone.href}>{cabinet.telephone.affiche}</Link> ou en utilisant
          le système de réservation{' '}
          <Link href={cabinet.liens.rendezVous} target="_blank" rel="noopener noreferrer">
            en ligne
          </Link>
          .
        </Typography>
        <Typography>
          En tant qu’avocat à BAGNOLET, Maître Dalia MIMOUN intervient aussi bien en conseil qu’en
          contentieux, notamment dans les domaines du Droit immobilier, du Droit pénal et du Droit
          de la famille, des personnes et de leur patrimoine.
        </Typography>
        <Typography>
          Maître MIMOUN met à la disposition de ses clients ses compétences et sa réactivité afin
          de les informer au mieux et de défendre leurs intérêts, que ce soit en conseil ou lors de
          procédures judiciaires.
        </Typography>
        <Typography>
          Son engagement est de cultiver une relation basée sur la confiance et la transparence
          avec ses clients, dans le but de mettre en œuvre la stratégie la plus adaptée à leur
          situation. En cas de litiges, elle s’efforce de défendre leurs intérêts avec ténacité et
          efficacité.
        </Typography>
        <Typography>Maître MIMOUN est francophone et accepte l’aide juridictionnelle.</Typography>
      </Paragraphes>

      <SectionTitle>Son parcours</SectionTitle>
      <Paragraphes>
        <Typography>
          Maître Dalia MIMOUN est une avocate chevronnée au Barreau de Seine-Saint-Denis
          (BOBIGNY), dont le parcours remarquable reflète son engagement indéfectible envers la
          justice et le droit.
        </Typography>
        <Typography>
          Dès ses débuts dans le monde du droit après avoir obtenu son bac B en 1993, elle a
          rapidement gravi les échelons académiques. Après avoir obtenu sa licence de droit en
          1996, elle a poursuivi ses études pour obtenir une maîtrise en carrière judiciaire en
          1997, démontrant sa détermination à acquérir une solide compréhension du système
          juridique.
        </Typography>
        <Typography>
          Parallèlement, elle a élargi son champ de compétences avec une maîtrise en droit des
          affaires en 1998, puis un DEA (Diplôme d’Études Approfondies) en droit des affaires en
          1999.
        </Typography>
        <Typography>
          Après avoir intégré l’EFB (École de Formation professionnelle des Barreaux du ressort de
          la Cour d’appel de Paris) en 2000, son engagement envers le métier d’avocat s’est
          concrétisé lors de sa prestation de serment le 3 juillet 2002, marquant le début d’une
          carrière prolifique. Elle cumule donc à ce jour {anneesExperience()} années
          d’expérience.
        </Typography>
        <Typography>
          Elle a ensuite enrichi son expérience professionnelle en tant que collaboratrice au sein
          du cabinet Monin Berthault de 2002 à 2005, où elle a acquis une expertise précieuse dans
          divers domaines du droit. Depuis 2005, Maître MIMOUN exerce seule à son compte.
        </Typography>
        <Typography>
          Parallèlement à son activité d’avocat, elle enseigne à l’université Sorbonne Paris Nord
          au département GEA depuis 2006.
        </Typography>
        <Typography>
          Aujourd’hui, Maître Dalia MIMOUN est reconnue pour son excellence, sa perspicacité
          juridique et son dévouement sans faille envers les intérêts de ses clients. Son parcours
          impressionnant est le reflet de son engagement continu à offrir une représentation
          juridique de premier plan et à lutter pour la justice.
        </Typography>
      </Paragraphes>
    </>
  );
}

export default Propos;
