import mockSkills from '../../../public/db/skills.json';
import type { TNewSkill, TSkill } from '../../shared/lib/types';
import subcategories from '../subCategories/subCategories';
import { v4 as uuidv4 } from 'uuid';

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

export function saveSkill(skill: TNewSkill): string {
  const newSkill: TSkill = { ...skill, id: uuidv4() };
  skills[newSkill.id] = newSkill;
  return newSkill.id;
}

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
