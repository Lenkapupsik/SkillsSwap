// src/pages/UserCreation/UserCreation.tsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './UserCreation.module.css';
import userInfoImage from '../../shared/assets/images/user_info.png';
import { UserCreationForm } from '../../widgets/UserCreationForm/UserCreationForm';
import type { TCategory, TSubcategory, TTown } from '../../shared/lib/types';
import { RegistrationProgress } from '../../widgets/RegistrationProgress/RegistrationProgress';
import { Header } from '../Header/Header';

// Временные мок-данные 
const mockCategories: TCategory[] = [
  { id: '1', name: 'Бизнес и карьера', label: 'business', url: '/db/icons/briefcase.svg' },
  { id: '2', name: 'Иностранные языки', label: 'languages', url: '/db/icons/global.svg' },
  { id: '3', name: 'Дом и уют', label: 'home', url: '/db/icons/home.svg' },
  { id: '4', name: 'Творчество и искусство', label: 'art', url: '/db/icons/palette.svg' },
  { id: '5', name: 'Образование и развитие', label: 'education', url: '/db/icons/book.svg' },
  { id: '6', name: 'Здоровье и лайфстайл', label: 'health', url: '/db/icons/lifestyle.svg' },
];

const mockSubcategories: TSubcategory[] = [
  { id: '1', name: 'Управление командой', category: mockCategories[0] },
  { id: '2', name: 'Маркетинг и реклама', category: mockCategories[0] },
  { id: '3', name: 'Продажи и переговоры', category: mockCategories[0] },
  { id: '9', name: 'Английский', category: mockCategories[1] },
  { id: '10', name: 'Французский', category: mockCategories[1] },
  { id: '22', name: 'Рисование и иллюстрация', category: mockCategories[3] },
  { id: '23', name: 'Фотография', category: mockCategories[3] },
  { id: '24', name: 'Видеомонтаж', category: mockCategories[3] },
  { id: '25', name: 'Музыка и звук', category: mockCategories[3] },
  { id: '33', name: 'Скорочтение', category: mockCategories[4] },
  { id: '36', name: 'Йога и медитация', category: mockCategories[5] },
];

const mockTowns: TTown[] = [
  { id: '1', name: 'Санкт-Петербург' },
  { id: '2', name: 'Кемерово' },
  { id: '3', name: 'Сочи' },
  { id: '4', name: 'Краснодар' },
  { id: '5', name: 'Красноярск' },
];




export const UserCreation = () => {
  const navigate = useNavigate();

  // Состояния формы
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [gender, setGender] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [avatarSrc, setAvatarSrc] = useState<string | undefined>(undefined);

  const handleAvatarChange = (file: File) => {
    const url = URL.createObjectURL(file);
    setAvatarSrc(url);
  };

  const handleBack = () => {
    navigate(-1); // возврат на предыдущий шаг (логин)
  };

  const handleContinue = () => {
    // TODO:  перейти  или следующий шаг
    navigate('/');
  };

  return (
    <div className={styles.page}>
     
<Header/>
      <main className={styles.main}>
        <section className={styles.content} aria-labelledby="creation-title">
           <div className={styles.progressWrapper}>
  <RegistrationProgress totalSteps={3} currentStep={2} />
</div>

          <div className={styles.cards}>
            <div className={styles.formCard}>
              <UserCreationForm
                name={name}
                birthDate={birthDate}
                gender={gender}
                city={city}
                selectedCategoryIds={selectedCategories}
                selectedSubcategoryIds={selectedSubcategories}
                onNameChange={(e) => setName(e.target.value)}
                onBirthDateChange={setBirthDate}
                onGenderChange={setGender}
                onCityChange={setCity}
                onCategoriesChange={setSelectedCategories}
                onSubcategoriesChange={setSelectedSubcategories}
                categories={mockCategories}
                subcategories={mockSubcategories}
                towns={mockTowns}
                avatarSrc={avatarSrc}
                onAvatarChange={handleAvatarChange}
                onBack={handleBack}
                onContinue={handleContinue}
              />
            </div>

            <aside className={styles.infoCard}>
              <img
                src={userInfoImage}
                alt="Информация о пользователе"
                className={styles.infoImage}
              />

              <h2 className={styles.infoTitle}>Расскажите немного о себе</h2>

              <p className={styles.infoText}>
                Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена
              </p>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
};

export default UserCreation;