export const INSTITUTION_CATEGORIES = {
  UNIVERSITY: "University",
  AFFILIATED: "Affiliated",
  AUTONOMOUS: "Autonomous",
};

export const COLLEGE_TYPES = {
  [INSTITUTION_CATEGORIES.UNIVERSITY]: [
    { id: "general", name: "General" },
    { id: "health_science", name: "Health Science" },
    { id: "skill_intensive", name: "Skill Intensive" },
    { id: "legal_education", name: "Legal Education" },
    { id: "research_intensive", name: "Research Intensive" },
    {
      id: "community_engagement",
      name: "Community Engagement and Service",
    },
    { id: "teaching_intensive", name: "Teaching Intensive" },
    {
      id: "multi_disciplinary",
      name: "Multi Disciplinary Education and Research Intensive",
    },
    { id: "rural_remote", name: "Rural and Remote Location" },
  ],
  [INSTITUTION_CATEGORIES.AFFILIATED]: [
    { id: "general", name: "General" },
    { id: "health_science", name: "Health Science" },
    { id: "legal_education", name: "Legal Education" },
    { id: "teacher_education", name: "Teacher Education" },
    { id: "teaching_intensive", name: "Teaching Intensive" },
    {
      id: "community_engagement",
      name: "Community Engagement and Service",
    },
    { id: "rural_remote", name: "Rural and Remote Location" },
    {
      id: "multi_disciplinary",
      name: "Multi Disciplinary Education and Research Intensive",
    },
    { id: "research_intensive", name: "Research Intensive" },
  ],
  [INSTITUTION_CATEGORIES.AUTONOMOUS]: [
    { id: "general", name: "General" },
    { id: "teaching_intensive", name: "Teaching Intensive" },
    {
      id: "community_engagement",
      name: "Community Engagement and Service",
    },
    { id: "rural_remote", name: "Rural and Remote Location" },
    {
      id: "multi_disciplinary",
      name: "Multi Disciplinary Education and Research Intensive",
    },
    { id: "research_intensive", name: "Research Intensive" },
  ],
};

export const getCollegeTypeKey = (institutionCategory, collegeTypeId) => {
  return `${institutionCategory.toLowerCase()}_${collegeTypeId}`;
};

export const getCollegeTypeDisplayName = (
  institutionCategory,
  collegeTypeId,
) => {
  const types = COLLEGE_TYPES[institutionCategory] || [];
  const type = types.find((t) => t.id === collegeTypeId);
  return type ? type.name : "";
};
