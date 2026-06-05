import { Button } from '../../shared/ui/Button/Button';
import ImageGallery from '../../shared/ui/ImageGallery/ImageGallery';
import styles from './SkillPreview.module.css';
import { Modal } from '../../shared/ui/Modal/Modal';
import { Edit } from '../../shared/assets/icons';
import { getForm } from '../../features/skill/newSkillSlice';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import routes from '../../app/routes';

export function SkillPreview() {
  const form = useSelector(getForm);
  const navigate = useNavigate();
  return (
    <Modal
      withOverlay={true}
      onClose={() => navigate(-1)}
      isOpen={true}
      closeOnOverlay={false}
      closeOnEsc={false}
      position='center'
      bordered={false}
    >
      <article className={styles.skill_container}>
        <div className={styles.skill_title}>
          <h2 className={styles.skill_title__text}>Ваше предложение</h2>
          <p className={styles.skill_title__subtext}>
            Пожалуйста, проверьте и подтвердите правильность данных
          </p>
        </div>

        <div className={styles.skill_content}>
          <div className={styles.skill_content_description}>
            <div className={styles.skill_content_container}>
              <div className={styles.skill_content_description__header}>
                <h1 className={styles.skill_content_description__title}>
                  {form.form.skill.name}
                </h1>
                <p className={styles.skill_content_description__category}>
                  {form.form.skill.subCategory.category.label} /{' '}
                  {form.form.skill.subCategory.name}
                </p>
              </div>
              <p className={styles.skill_content_description__text}>
                {form.form.skill.description}
              </p>
            </div>
            <div className={styles.skill_content_actions}>
              <Button
                type='button'
                onClick={() => navigate(-1)}
                variant='secondary'
                className={styles.button_icon}
              >
                <span>Редактировать</span>
                <Edit />
              </Button>
              <Button
                type='button'
                onClick={() => navigate(routes.creationCompleteAbsolute)}
              >
                Готово
              </Button>
            </div>
          </div>

          <div className={styles.skill_content_gallery}>
            <ImageGallery
              items={form.form.skill.images}
              containerClassName='skill_content_gallery_container'
            />
          </div>
        </div>
      </article>
    </Modal>
  );
}
