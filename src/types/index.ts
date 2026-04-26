export type CategoryId = "frontend" | "backend" | "database" | "frameworks";

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
  icon: string;
  color: string;
  glowClass: string;
  borderClass: string;
  techs: Tech[];
}

export interface Tech {
  id: string;
  label: string;
  description: string;
  icon: string;
  badge: string;
}

export interface TopicContent {
  id: string;
  techId: string;
  categoryId: string;
  title: string;
  theory: string;
  useCases: string[];
  codeExample: string;
  nextTopics: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  color: string;
  glowClass: string;
  chapters: ProjectChapter[];
}

export interface ProjectChapter {
  id: string;
  title: string;
  description: string;
  content: string;
  codeExample: string;
}

export interface DictionaryEntry {
  term: string;
  definition: string;
  category: string;
  example?: string;
}

export interface DebugScenario {
  id: string;
  title: string;
  category: string;
  severity: "Rookie trap" | "Mid-level" | "Senior catch";
  stack: string[];
  symptoms: string[];
  firstInstinct: string;
  whereToLook: string[];
  rootCause: string;
  theFix: string;
  codeExample?: string;
  prevention: string;
  lesson: string;
}
