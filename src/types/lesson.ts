export type CalloutVariant = 'tip' | 'warning' | 'fix' | 'info';

export interface CodeExampleBlock {
  type: 'code';
  id: string;
  title: string;
  description?: string;
  code: string;
  sampleInput?: string;
  expectedOutput?: string;
  pdfNote?: string;
  runnable?: boolean;
}

export interface AlgorithmBlock {
  type: 'algorithm';
  title?: string;
  variables?: { name: string; role: string }[];
  steps: string[];
}

export interface TableBlock {
  type: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
  ltrColumns?: number[];
}

export interface CalloutBlock {
  type: 'callout';
  variant: CalloutVariant;
  title: string;
  text: string;
}

export interface DiagramBlock {
  type: 'diagram';
  kind: 'for-loop' | 'memory-f1' | 'pointer-basic' | 'pointer-assign';
  caption?: string;
}

export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface ListBlock {
  type: 'list';
  ordered?: boolean;
  items: string[];
}

export interface SyntaxBoxBlock {
  type: 'syntax';
  title?: string;
  code: string;
  caption?: string;
}

export interface AsciiReferenceBlock {
  type: 'ascii-reference';
}

export type ContentBlock =
  | ParagraphBlock
  | ListBlock
  | CalloutBlock
  | TableBlock
  | AlgorithmBlock
  | CodeExampleBlock
  | DiagramBlock
  | SyntaxBoxBlock
  | AsciiReferenceBlock;

export interface Section {
  id: string;
  title: string;
  pdfPages?: string;
  blocks: ContentBlock[];
}

export interface Exercise {
  id: string;
  number: number;
  prompt: string;
  hint?: string;
  solutionCode: string;
  sampleInput?: string;
  expectedOutput?: string;
  starterCode?: string;
  testCases?: { input: string; expectedOutput: string }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Chapter {
  id: string;
  number: number;
  partTitle: string;
  title: string;
  subtitle: string;
  bookPages: string;
  pdfPages: string;
  exercisePdfPages?: string;
  estimatedMinutes: number;
  sections: Section[];
  exercises: Exercise[];
  quiz: QuizQuestion[];
}
