export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type CompetencyCategory =
  | 'Critical Reading & Inference'
  | 'Main Idea & Purpose'
  | 'Vocabulary & Restatement'
  | 'Evidence & Argument Evaluation'
  | 'Intertextual Synthesis';

export interface ForumRow {
  author: string;
  date: string;
  content: string;
  isStarter?: boolean;
  /** Optional italic emphasis term inside the post */
  emphasizedTerm?: string;
}

export interface TextParagraph {
  number: number;
  text: string;
  /** Exact word or phrase to italicize for reference questions */
  italicPhrase?: string;
  /** Exact word or phrase to softly underline/highlight as target quote */
  quotePhrase?: string;
}

export interface PassageBlock {
  label: string;
  subtitle?: string;
  paragraphs: TextParagraph[];
}

export type StimulusGroup =
  | {
      id: 'group-1';
      slideNumber: 1;
      title: string;
      subtitle: string;
      type: 'forum-table';
      questionRange: [number, number];
      forumTitle: string;
      forumRows: ForumRow[];
      sourceNote: string;
    }
  | {
      id: 'group-2' | 'group-3';
      slideNumber: 2 | 3;
      title: string;
      subtitle: string;
      type: 'paired-texts';
      questionRange: [number, number];
      passages: PassageBlock[];
      sourceNote: string;
    };

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface FormalExplanation {
  stimulusAnalysis: string;
  keyInformation: string;
  questionIntent: string;
  logicalLink: string;
  optionEvaluations: Record<OptionKey, string>;
  conclusion: string;
}

export interface FastExplanation {
  skimmingStrategy: string;
  keywords: string[];
  targetSection: string;
  eliminationTip: string;
  efficientPath: string;
  snbtTip: string;
}

export interface QuestionItem {
  number: number;
  groupId: 'group-1' | 'group-2' | 'group-3';
  type: 'single-choice';
  competency: CompetencyCategory;
  stem: string;
  /** Optional phrase inside stem rendered in italics */
  stemItalic?: string;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  /** 2PL IRT discrimination parameter (a > 0) */
  irtA: number;
  /** 2PL IRT difficulty parameter (b typically in [-2, +2.5]) */
  irtB: number;
  formalExplanation: FormalExplanation;
  fastExplanation: FastExplanation;
}

export interface SlideMotivation {
  header: string;
  footer: string;
}

export type AppView = 'cover' | 'exam' | 'results';

export type ReadingFontScale = 'sm' | 'md' | 'lg' | 'xl';

export interface ExamProgress {
  answers: Record<number, OptionKey>;
  flagged: Record<number, boolean>;
  currentSlide: number;
  focusedQuestion: number;
  remainingSeconds: number;
  submitted: boolean;
  submittedAt: string | null;
}

export interface CompetencyBreakdownItem {
  category: CompetencyCategory;
  correct: number;
  total: number;
  accuracy: number;
  avgDifficulty: number;
}

export interface IrtResult {
  score: number;
  theta: number;
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  levelLabel: string;
  levelSummary: string;
  competencies: CompetencyBreakdownItem[];
  recommendations: string[];
}
