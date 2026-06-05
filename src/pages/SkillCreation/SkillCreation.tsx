import { CommonForm } from '../../widgets/CommonForm/CommonForm';
import { SkillRegistrationForm } from '../../widgets/SkillRegistrationForm/SkillRegistrationForm';
import image from '../../shared/assets/images/school-board.png';
import styles from './SkillCreation.module.css';

export const SkillCreationPage = () => {
  return (
    <CommonForm
      title='Укажите, чем вы готовы поделиться'
      description='Так другие люди смогут увидеть ваши предложения и предложить вам обмен!'
      img={{ src: image, alt: 'Изображение классной доски' }}
      totalSteps={3}
      currentStep={3}
    >
      <SkillRegistrationForm />
    </CommonForm>
  );
};
