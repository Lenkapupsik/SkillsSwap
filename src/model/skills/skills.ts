import mockSkills from '../../../public/db/skills.json';
import type { TSkill } from '../../shared/lib/types';
import subcategories from '../subCategories/subCategories';

type TMockSkill = {
  id: string;
  name: string;
  description: string;
  subCategoryId: string;
  images: string[];
};

type SkillMap = {
  [key: string]: TSkill;
};

const skills: SkillMap = (mockSkills as TMockSkill[]).reduce((acc, skill) => {
  acc[skill.id] = {
    id: skill.id,
    name: skill.name,
    description: skill.description,
    subCategory: subcategories[skill.subCategoryId],
    images: skill.images
  };
  return acc;
}, {} as SkillMap);

export default skills;

export function getSkillById(id: string): TSkill {
  if (skills[id]) {
    return skills[id];
  } else {
    throw new Error(`Skill with id ${id} not found`);
  }
}

export function getAllSkills(): TSkill[] {
  return Object.values(skills);
}
