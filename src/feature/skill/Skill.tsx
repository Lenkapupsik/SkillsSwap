import { Button } from '../../shared/ui/Button/Button';
import { Like, MoreSquare, Share } from '../../shared/assets/icons';
import type { TSkill } from '../../shared/lib/types';
import ImageGallery from '../../shared/ui/ImageGallery/ImageGallery';
import styles from './Skill.module.css';

type SkillProps = {
  skill: TSkill;
  likeValue?: number;
  onClick?: (skill: TSkill) => void;
};

export function Skill({ skill, likeValue, onClick }: SkillProps) {
  return (
    <article className={styles.skill_container}>
      <div className={styles.skill_actions}>
        <MoreSquare />
        <Share />
        <div className={styles.skill_actions_likes}>
          <p className={styles.skill_actions_likes__value}>
            {likeValue && likeValue}
          </p>
          <Like />
        </div>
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
          <Button type='button' onClick={() => onClick?.(skill)}>
            Предложить обмен
          </Button>
        </div>

        <div className={styles.skill_content_gallery}>
          <ImageGallery items={skill.images} containerClassName='skill_content_gallery_container'/>
        </div>
      </div>
    </article>
  );
}
