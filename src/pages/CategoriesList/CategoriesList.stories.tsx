import type { Meta, StoryObj } from '@storybook/react-vite';

import { CategoriesList } from './CategoriesList';
import { Modal } from '../../shared/ui/Modal/Modal';
import { useState } from 'react';

const categories = [
  {
    id: '1',
    label: 'Бизнес и карьера',
    name: 'business',
    url: '/db/icons/briefcase.svg'
  },
  {
    id: '2',
    label: 'Иностранные языки',
    name: 'languages',
    url: '/db/icons/global.svg'
  },
  {
    id: '3',
    label: 'Дом и уют',
    name: 'home',
    url: '/db/icons/home.svg'
  },
  {
    id: '4',
    label: 'Творчество и искусство',
    name: 'art',
    url: '/db/icons/palette.svg'
  },
  {
    id: '5',
    label: 'Образование и развитие',
    name: 'education',
    url: '/db/icons/book.svg'
  },
  {
    id: '6',
    label: 'Здоровье и лайфстайл',
    name: 'health',
    url: '/db/icons/lifestyle.svg'
  }
];

const subCategories = [
  {
    id: '1',
    name: 'Управление командой',
    category: {
      id: '1',
      label: 'Бизнес и карьера',
      name: 'business',
      url: '/db/icons/briefcase.svg'
    }
  },
  {
    id: '2',
    name: 'Маркетинг и реклама',
    category: {
      id: '1',
      label: 'Бизнес и карьера',
      name: 'business',
      url: '/db/icons/briefcase.svg'
    }
  },
  {
    id: '3',
    name: 'Продажи и переговоры',
    category: {
      id: '1',
      label: 'Бизнес и карьера',
      name: 'business',
      url: '/db/icons/briefcase.svg'
    }
  },
  {
    id: '4',
    name: 'Личный бренд',
    category: {
      id: '1',
      label: 'Бизнес и карьера',
      name: 'business',
      url: '/db/icons/briefcase.svg'
    }
  },
  {
    id: '5',
    name: 'Резюме и собеседование',
    category: {
      id: '1',
      label: 'Бизнес и карьера',
      name: 'business',
      url: '/db/icons/briefcase.svg'
    }
  },
  {
    id: '6',
    name: 'Тайм-менеджмент',
    category: {
      id: '1',
      label: 'Бизнес и карьера',
      name: 'business',
      url: '/db/icons/briefcase.svg'
    }
  },
  {
    id: '7',
    name: 'Проектное управление',
    category: {
      id: '1',
      label: 'Бизнес и карьера',
      name: 'business',
      url: '/db/icons/briefcase.svg'
    }
  },
  {
    id: '8',
    name: 'Предпринимательство',
    category: {
      id: '1',
      label: 'Бизнес и карьера',
      name: 'business',
      url: '/db/icons/briefcase.svg'
    }
  },
  {
    id: '9',
    name: 'Английский',
    category: {
      id: '2',
      label: 'Иностранные языки',
      name: 'languages',
      url: '/db/icons/global.svg'
    }
  },
  {
    id: '10',
    name: 'Французский',
    category: {
      id: '2',
      label: 'Иностранные языки',
      name: 'languages',
      url: '/db/icons/global.svg'
    }
  },
  {
    id: '11',
    name: 'Испанский',
    category: {
      id: '2',
      label: 'Иностранные языки',
      name: 'languages',
      url: '/db/icons/global.svg'
    }
  },
  {
    id: '12',
    name: 'Немецкий',
    category: {
      id: '2',
      label: 'Иностранные языки',
      name: 'languages',
      url: '/db/icons/global.svg'
    }
  },
  {
    id: '13',
    name: 'Китайский',
    category: {
      id: '2',
      label: 'Иностранные языки',
      name: 'languages',
      url: '/db/icons/global.svg'
    }
  },
  {
    id: '14',
    name: 'Японский',
    category: {
      id: '2',
      label: 'Иностранные языки',
      name: 'languages',
      url: '/db/icons/global.svg'
    }
  },
  {
    id: '15',
    name: 'Подготовка к экзаменам (IELTS, TOEFL)',
    category: {
      id: '2',
      label: 'Иностранные языки',
      name: 'languages',
      url: '/db/icons/global.svg'
    }
  },
  {
    id: '16',
    name: 'Уборка и организация',
    category: {
      id: '3',
      label: 'Дом и уют',
      name: 'home',
      url: '/db/icons/home.svg'
    }
  },
  {
    id: '17',
    name: 'Домашние финансы',
    category: {
      id: '3',
      label: 'Дом и уют',
      name: 'home',
      url: '/db/icons/home.svg'
    }
  },
  {
    id: '18',
    name: 'Приготовление еды',
    category: {
      id: '3',
      label: 'Дом и уют',
      name: 'home',
      url: '/db/icons/home.svg'
    }
  },
  {
    id: '19',
    name: 'Домашние растения',
    category: {
      id: '3',
      label: 'Дом и уют',
      name: 'home',
      url: '/db/icons/home.svg'
    }
  },
  {
    id: '20',
    name: 'Ремонт',
    category: {
      id: '3',
      label: 'Дом и уют',
      name: 'home',
      url: '/db/icons/home.svg'
    }
  },
  {
    id: '21',
    name: 'Хранение вещей',
    category: {
      id: '3',
      label: 'Дом и уют',
      name: 'home',
      url: '/db/icons/home.svg'
    }
  },
  {
    id: '22',
    name: 'Рисование и иллюстрация',
    category: {
      id: '4',
      label: 'Творчество и искусство',
      name: 'art',
      url: '/db/icons/palette.svg'
    }
  },
  {
    id: '23',
    name: 'Фотография',
    category: {
      id: '4',
      label: 'Творчество и искусство',
      name: 'art',
      url: '/db/icons/palette.svg'
    }
  },
  {
    id: '24',
    name: 'Видеомонтаж',
    category: {
      id: '4',
      label: 'Творчество и искусство',
      name: 'art',
      url: '/db/icons/palette.svg'
    }
  },
  {
    id: '25',
    name: 'Музыка и звук',
    category: {
      id: '4',
      label: 'Творчество и искусство',
      name: 'art',
      url: '/db/icons/palette.svg'
    }
  },
  {
    id: '26',
    name: 'Актёрское мастерство',
    category: {
      id: '4',
      label: 'Творчество и искусство',
      name: 'art',
      url: '/db/icons/palette.svg'
    }
  },
  {
    id: '27',
    name: 'Креативное письмо',
    category: {
      id: '4',
      label: 'Творчество и искусство',
      name: 'art',
      url: '/db/icons/palette.svg'
    }
  },
  {
    id: '28',
    name: 'Арт-терапия',
    category: {
      id: '4',
      label: 'Творчество и искусство',
      name: 'art',
      url: '/db/icons/palette.svg'
    }
  },
  {
    id: '29',
    name: 'Декор и DIY',
    category: {
      id: '4',
      label: 'Творчество и искусство',
      name: 'art',
      url: '/db/icons/palette.svg'
    }
  },
  {
    id: '30',
    name: 'Личностное развитие',
    category: {
      id: '5',
      label: 'Образование и развитие',
      name: 'education',
      url: '/db/icons/book.svg'
    }
  },
  {
    id: '31',
    name: 'Навыки обучения',
    category: {
      id: '5',
      label: 'Образование и развитие',
      name: 'education',
      url: '/db/icons/book.svg'
    }
  },
  {
    id: '32',
    name: 'Когнитивные техники',
    category: {
      id: '5',
      label: 'Образование и развитие',
      name: 'education',
      url: '/db/icons/book.svg'
    }
  },
  {
    id: '33',
    name: 'Скорочтение',
    category: {
      id: '5',
      label: 'Образование и развитие',
      name: 'education',
      url: '/db/icons/book.svg'
    }
  },
  {
    id: '34',
    name: 'Навыки преподавания',
    category: {
      id: '5',
      label: 'Образование и развитие',
      name: 'education',
      url: '/db/icons/book.svg'
    }
  },
  {
    id: '35',
    name: 'Коучинг',
    category: {
      id: '5',
      label: 'Образование и развитие',
      name: 'education',
      url: '/db/icons/book.svg'
    }
  },
  {
    id: '36',
    name: 'Йога и медитация',
    category: {
      id: '6',
      label: 'Здоровье и лайфстайл',
      name: 'health',
      url: '/db/icons/lifestyle.svg'
    }
  },
  {
    id: '37',
    name: 'Питание и ЗОЖ',
    category: {
      id: '6',
      label: 'Здоровье и лайфстайл',
      name: 'health',
      url: '/db/icons/lifestyle.svg'
    }
  },
  {
    id: '38',
    name: 'Ментальное здоровье',
    category: {
      id: '6',
      label: 'Здоровье и лайфстайл',
      name: 'health',
      url: '/db/icons/lifestyle.svg'
    }
  },
  {
    id: '39',
    name: 'Осознанность',
    category: {
      id: '6',
      label: 'Здоровье и лайфстайл',
      name: 'health',
      url: '/db/icons/lifestyle.svg'
    }
  },
  {
    id: '40',
    name: 'Физические тренировки',
    category: {
      id: '6',
      label: 'Здоровье и лайфстайл',
      name: 'health',
      url: '/db/icons/lifestyle.svg'
    }
  },
  {
    id: '41',
    name: 'Сон и восстановление',
    category: {
      id: '6',
      label: 'Здоровье и лайфстайл',
      name: 'health',
      url: '/db/icons/lifestyle.svg'
    }
  },
  {
    id: '42',
    name: 'Баланс жизни и работы',
    category: {
      id: '6',
      label: 'Здоровье и лайфстайл',
      name: 'health',
      url: '/db/icons/lifestyle.svg'
    }
  }
];

const meta: Meta<typeof CategoriesList> = {
  title: 'Pages/CategoriesList',
  component: CategoriesList
};

export default meta;

type Story = StoryObj<typeof CategoriesList>;

const style = {
  height: '4000px',
  overflow: 'scroll'
};

const render = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div style={style}>
      <p style={style}>CategoriesList</p>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        closeOnOverlay={true}
        closeOnEsc={true}
        withOverlay={false}
        position='topLeft'
        bordered={true}
      >
        <CategoriesList
          categories={categories}
          subCategories={subCategories}
          isOpen
          onClose={() => {}}
        />
      </Modal>
    </div>
  );
};

export const Default: Story = {
  render: render
};
