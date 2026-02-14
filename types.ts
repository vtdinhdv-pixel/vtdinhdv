
export enum AppStep {
  STUDENT_INPUT = 'STUDENT_INPUT',
  AI_SUGGESTION = 'AI_SUGGESTION',
  TEACHER_REVIEW = 'TEACHER_REVIEW',
  STUDENT_DECISION = 'STUDENT_DECISION',
  EXECUTION_PLAN = 'EXECUTION_PLAN'
}

export interface StudentProfile {
  fullName: string;
  ethnicGroup: string;
  location: string;
  interests: string[];
  strengths: string[];
  localConditions: string; // e.g., "Family has medicinal herb garden", "Near tourist area"
}

export interface CareerPath {
  title: string;
  description: string;
  relevanceToLocalCulture: string;
  requiredSkills: string[];
  localSustenancePotential: string;
  roadmapSteps: string[];
}

export interface AIResponse {
  suggestions: CareerPath[];
  analysisNote: string;
}

export interface TeacherFeedback {
  approvedPaths: number[]; // indices of suggestions
  comments: string;
  adjustments: string;
}

export interface FinalDecision {
  chosenPathIndex: number;
  reason: string;
  commitment: string;
}
