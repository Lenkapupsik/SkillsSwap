import routes from '../../app/routes';
import {
  FooterInterface,
  type FooterLink
} from '../../widgets/FooterInterface/FooterInterface';

export const Footer = () => {
  const footerLinks: FooterLink[] = [
    { label: 'О проекте', to: routes.about, withLocation: false },
    { label: 'Все навыки', to: routes.allSkills, withLocation: true },
    { label: 'Контакты', disabled: true, withLocation: false },
    { label: 'Блог', disabled: true, withLocation: false },
    { label: 'Политика конфиденциальности', disabled: true, withLocation: false },
    { label: 'Пользовательское соглашение', disabled: true, withLocation: false }
  ];

  return <FooterInterface footerLinks={footerLinks} />;
};
