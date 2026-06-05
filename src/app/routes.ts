export const routes = {
  home: '/',
  about: '/about',
  login: '/login',
  loginRequest: '/authrequest',
  create: '/create',
  newSkill: 'skill',
  newSkillAbsolute: '/create/skill',
  skillPreview: `preview`,
  skillPreviewAbsolute: '/create/preview',
  creationComplete: 'complete',
  creationCompleteAbsolute: '/create/complete',
  currentSkill: '/skill/:userId',
  swapRequest: 'change',
  swapRequestAbsolute: '/skill/:userId/change',
  profile: '/profile',
  favorites: '/favorites',
  allSkills: '/skills',
  messages: '/messages',
  search: '/search'
};

export default routes;
