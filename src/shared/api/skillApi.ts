import type { TSkill } from '../../shared/lib/types';
import skills, { addSkill, getSkillById } from '../../entities/skills/skills';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const delayTime = 3000;

export const addSkillApi = (skill: TSkill) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const skillId = addSkill(skill);
      if (skillId) {
        resolve(skillId);
      } else {
        reject('error');
      }
    });
  });
};

export const getSkillsApi = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      if (skills) {
        resolve(skills);
      } else {
        reject('error');
      }
    });
  });
};

export function getSkillbyIdApi(id: string) {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      const skill = getSkillById(id);
      if (skill) {
        resolve(skill);
      } else {
        reject('error');
      }
    });
  });
}
