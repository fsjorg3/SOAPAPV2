import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';

export const URL_FACEBOOK = 'https://www.facebook.com/SOAPAPGobPue';

// Redes sociales oficiales del SOAPAP. Las muestra el pie de todas las páginas.
export const redesSociales: { nombre: string; href: string; Icono: React.ElementType }[] = [
  { nombre: 'Facebook', href: URL_FACEBOOK, Icono: FacebookIcon },
  { nombre: 'X', href: 'https://x.com/soapapgobpue', Icono: XIcon },
  { nombre: 'Instagram', href: 'https://www.instagram.com/soapapgobpue', Icono: InstagramIcon },
];
