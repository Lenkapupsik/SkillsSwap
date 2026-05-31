import type { TSkill } from '../../shared/lib/types';
import skills, { saveSkill, getSkillById } from '../../entities/skills/skills';
import { delay } from '../lib/delay';

const delayTime = 3000;

export const saveSkillApi = (skill: TSkill) => {
  return new Promise<TSkill>(() => {
    delay(delayTime).then(() => {
      const newSkill = saveSkill(skill);
      if (newSkill) return newSkill;
      throw new Error('Skill not saved');
    });
  });
};

export const getSkillsApi = () => {
  return new Promise<TSkill[]>(() => {
    delay(delayTime).then(() => {
      if (skills) return Object.values(skills);
      throw new Error('Skills not found');
    });
  });
};

export function getSkillbyIdApi(id: string) {
  return new Promise<TSkill>(() => {
    delay(3000).then(() => {
      const skill = getSkillById(id);
      if (skill) return skill;
      throw new Error('Skill not found');
    });
  });
}
