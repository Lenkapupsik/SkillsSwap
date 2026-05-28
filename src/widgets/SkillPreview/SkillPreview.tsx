import { Button } from '../../shared/ui/Button/Button';
import type { TSkill } from '../../shared/lib/types';
import ImageGallery from '../../shared/ui/ImageGallery/ImageGallery';
import styles from './SkillPreview.module.css';
import { Modal } from '../../shared/ui/Modal/Modal';
import { Edit } from '../../shared/assets/icons';

type SkillPreviewProps = {
  skill: TSkill;
  onEdit?: () => void;
  onComplete?: () => void;
  onClose?: () => void;
};

export function SkillPreview({
  skill,
  onEdit,
  onComplete,
  onClose
}: SkillPreviewProps) {
  return (
    <Modal
      withOverlay={true}
      onClose={onClose}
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
                  {skill.name}
                </h1>
                <p className={styles.skill_content_description__category}>
                  {skill.subCategory.category.label} / {skill.subCategory.name}
                </p>
              </div>
              <p className={styles.skill_content_description__text}>
                {skill.description}
              </p>
            </div>
            <div className={styles.skill_content_actions}>
              <Button
                type='button'
                onClick={onEdit}
                variant='secondary'
                className={styles.button_icon}
              >
                <span>Редактировать</span>
                <Edit />
              </Button>
              <Button type='button' onClick={onComplete}>
                Готово
              </Button>
            </div>
          </div>

          <div className={styles.skill_content_gallery}>
            <ImageGallery
              items={skill.images}
              containerClassName='skill_content_gallery_container'
            />
          </div>
        </div>
      </article>
    </Modal>
  );
}
