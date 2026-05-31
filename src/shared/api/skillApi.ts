import type { TSkill } from '../../shared/lib/types';
import skills, {
  saveSkill,
  getSkillById,
  getAllSkills
} from '../../entities/skills/skills';
import { delay } from '../lib/delay';

const delayTime = 3000;

export const saveSkillApi = (skill: TSkill) => {
  return new Promise<TSkill>((resolve, reject) => {
    delay(delayTime).then(() => {
      const newSkill = saveSkill(skill);
      if (newSkill) resolve(newSkill);
      reject('Skill not saved');
    });
  });
};

export const getSkillsApi = () => {
  return new Promise<TSkill[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      if (skills) resolve(getAllSkills());
      reject('Skills not found');
    });
  });
};

export function getSkillbyIdApi(id: string) {
  return new Promise<TSkill>((resolve, reject) => {
    delay(3000).then(() => {
      const skill = getSkillById(id);
      if (skill) resolve(skill);
      reject('Skill not found');
    });
  });
}
