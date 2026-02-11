
export interface QuizResponse {
  question: string;
  answer: string;
}

export interface QuizSubmission {
  id?: string;
  email: string;
  responses: QuizResponse[];
  approved: boolean;
  submittedAt: any;
}

export interface NewsPost {
  id?: string;
  title: string;
  content: string;
  postedAt: any;
}

export interface UserSession {
  email: string | null;
  uid: string;
}
