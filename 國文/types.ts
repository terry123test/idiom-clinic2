
export interface RoastResponse {
  idiom: string;
  explanation: string;
  example: string;
  fullText: string;
}

export interface TeacherState {
  status: 'idle' | 'grading' | 'angry' | 'success';
  message: string;
}
