import mockSkillsUrl from '/db/skills.json?url';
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

const mockSkills = await fetch(mockSkillsUrl).then((res) => res.json());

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

export function saveSkill(skill: TNewSkill): TSkill {
  const newSkill: TSkill = { ...skill, id: uuidv4() };
  skills[newSkill.id] = newSkill;
  return newSkill;
}

export function getSkillById(id: string): TSkill | undefined {
  return skills[id];
}

export function getAllSkills(): TSkill[] {
  return Object.values(skills);
}
