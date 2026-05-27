import { Button } from '../../shared/ui/Button/Button';
import { Like, MoreSquare, Share } from '../../shared/assets/icons';
import type { TSkill } from '../../shared/lib/types';
import ImageGallery from '../../shared/ui/ImageGallery/ImageGallery';

type SkillProps = {
  skill: TSkill;
};

export function Skill(skill: SkillProps) {
  return (
    <article className='skill_container'>
      <div className='skill_actions'>
        <div className='skill_actions_likes'>
          <p className='skill_actions_likes__value'></p>
          <Like />
        </div>
        <Share />
        <MoreSquare />
      </div>
      <div className='skill_content'>
        <div className='skill_content_description'>
          <h2 className='skill_content_description__title'>
            {skill.skill.name}
          </h2>
          <p className='skill_content_description__category'>
            {skill.skill.description}
          </p>
          <p className='skill_content_description__text'>
            {skill.skill.subCategory.category.name} /{' '}
            {skill.skill.subCategory.name}
          </p>
          <Button>Предложить обмен</Button>
        </div>
        <div className='skill_content_gallery'>
          <ImageGallery items={skill.skill.images} />
        </div>
      </div>
    </article>
  );
}
