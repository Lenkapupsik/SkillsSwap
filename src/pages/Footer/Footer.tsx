import { routes } from '../../app/routes';
import {
  FooterInterface,
  type FooterLink
} from '../../widgets/FooterInterface/FooterInterface';

export const Footer = () => {
  const footerLinks: FooterLink[] = [
    { label: 'О проекте', to: routes.about },
    { label: 'Все навыки', to: routes.allSkills },
    { label: 'Контакты', disabled: true },
    { label: 'Блог', disabled: true },
    { label: 'Политика конфиденциальности', disabled: true },
    { label: 'Пользовательское соглашение', disabled: true }
  ];

  return <FooterInterface footerLinks={footerLinks} />;
};
