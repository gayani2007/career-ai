export type ActiveView =
  | 'home'
  | 'assessment'
  | 'pathways'
  | 'careers'
  | 'colleges'
  | 'scholarships'
  | 'chat';

export interface AssessmentRequestPayload {
  interests: string[];
  favoriteSubjects: string[];
  strengths: string[];
  workingStyle: string;
  financialContext: string;
  locationFocus: string;
  studentGoalNote: string;
}

export interface AssessmentPathwayRec {
  pathwayCode: string;
  pathwayTitle: string;
  whyItFits: string;
  keySubjectsAndExams: string;
}

export interface AssessmentCareerRec {
  careerTitle: string;
  explanation: string;
  nextStepsAfter10th: string;
}

export interface AssessmentResult {
  reflectionSummary: string;
  disclaimer: string;
  recommendedPathways: AssessmentPathwayRec[];
  careerSuggestions: AssessmentCareerRec[];
  practicalQuestionsToExplore: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sourceType?: string;
}
