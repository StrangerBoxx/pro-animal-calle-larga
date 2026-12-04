import { Instagram, Facebook, Mail } from 'lucide-react';
import { EMAIL, FACEBOOK_URL, INSTAGRAM_URL } from '../../shared/config/site';

// Redes y contacto configurados (los vacíos no se muestran)
export const REDES = [
  { href: INSTAGRAM_URL, Icon: Instagram, label: 'Instagram' },
  { href: FACEBOOK_URL, Icon: Facebook, label: 'Facebook' },
  { href: EMAIL && `mailto:${EMAIL}`, Icon: Mail, label: EMAIL },
].filter((r) => r.href);
