import { FooterSection } from '../../types';
import {
  StyledFooter,
  ContenedorFooter,
  ContenedorLogo,
  LogoFooter,
  ContenedorLinks,
  TituloFooter,
  ListaLinks,
  TextoLink,
  DerechosRedes,
  TextoDerechos,
  ContenedorRedes,
  RedSocial,
} from './styles';

const footerSections: FooterSection[] = [
  {
    titulo: 'Descubre más',
    links: [
      { label: 'Entretenimiento', href: 'https://www.caras.com.mx/entretenimiento/' },
      { label: 'Realeza', href: 'https://www.caras.com.mx/belleza/' },
      { label: 'Moda', href: 'https://www.caras.com.mx/moda/' },
      { label: 'Personalidades', href: 'https://www.caras.com.mx/personalidades/' },
      { label: 'Arte y Cultura', href: 'https://www.caras.com.mx/arte-cultura/' },
    ],
  },
  {
    titulo: 'Revista',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/mx/app/caras-m%C3%A9xico/id489597379' },
      { label: 'Edición impresa', href: 'https://www.tususcripcion.com/product/n-caras-mexico/' },
      { label: 'Magzter', href: 'https://www.magzter.com/es/MX/Editorial-Televisa/Caras-M%C3%A9xico/Celebrity/' },
      { label: 'Pressreader', href: 'https://editorialtelevisa.pressreader.com/caras-mexico' },
      { label: 'Zinio', href: 'https://carasmexico.zinioapps.com/shop' },
    ],
  },
  {
    titulo: 'Legales',
    links: [
      { label: 'Aviso de privacidad', href: 'https://bases.editorialtelevisa.com.mx/caras/#aviso' },
      { label: 'Términos de servicio', href: 'https://bases.editorialtelevisa.com.mx/caras/#convenio' },
    ],
  },
];

const redes = [
  { href: 'https://twitter.com/carasmexico', img: '/img/img-redes/twitter.png', alt: 'Twitter' },
  { href: 'https://www.instagram.com/carasmexico/', img: '/img/img-redes/instagram.png', alt: 'Instagram' },
  { href: 'https://www.facebook.com/Revista.Caras', img: '/img/img-redes/facebook.png', alt: 'Facebook' },
];

const Footer = () => {
  return (
    <StyledFooter>
      <ContenedorFooter>
        <ContenedorLogo>
          <LogoFooter src="/img/Logo 1.png" alt="Logo CARAS" />
        </ContenedorLogo>
        <ContenedorLinks>
          {footerSections.map((section) => (
            <ul key={section.titulo}>
              <TituloFooter>{section.titulo}</TituloFooter>
              {section.links.map((link) => (
                <ListaLinks key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    <TextoLink>{link.label}</TextoLink>
                  </a>
                </ListaLinks>
              ))}
            </ul>
          ))}
        </ContenedorLinks>
      </ContenedorFooter>

      <DerechosRedes>
        <TextoDerechos>
          EDITORIAL TELEVISA S.A. DE C.V. TODOS LOS DERECHOS RESERVADOS.
        </TextoDerechos>
        <ContenedorRedes>
          {redes.map((red) => (
            <li key={red.alt}>
              <a href={red.href} target="_blank" rel="noreferrer">
                <RedSocial src={red.img} alt={red.alt} />
              </a>
            </li>
          ))}
        </ContenedorRedes>
      </DerechosRedes>
    </StyledFooter>
  );
};

export default Footer;