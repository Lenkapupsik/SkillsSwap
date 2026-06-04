import { CommonForm } from '../../widgets/CommonForm/CommonForm';
import { SignInForm } from '../../widgets/SignInForm/SignInForm';
import image from '../../shared/assets/images/light-bulb.png';
import { useDispatch, useSelector } from '../../app/store';
import { getAuthStatus, loginUser } from './authSlice';
import { useLocation } from 'react-router-dom';

export const SignIn = () => {
  const dispatch = useDispatch();
  const auth = useSelector(getAuthStatus);
  let errorText = '';
  const location = useLocation();

  const handleSumbit = (email: string, password: string) => {
    dispatch(loginUser({ email, password }));
  };

  if (auth.authError) {
    errorText =
      'Email или пароль введён неверно. Пожалуйста проверьте правильность введённых данных';
  }

  console.log(location);

  return (
    <CommonForm
      title='Добро пожаловать в SkillSwap!'
      description='Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми'
      img={{
        src: image,
        alt: 'Изображение светящейся лампочки'
      }}
      totalSteps={3}
      currentStep={1}
    >
      <SignInForm onSubmit={handleSumbit} errorMessage={errorText} />
    </CommonForm>
  );
};
