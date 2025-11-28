export interface UserData {
  name: string;
  email: string;
  password: string;
  interest: string;
  createdAt: string;
  progress: {
    coursesCompleted: number;
    pathsCompleted: number;
    totalHours: number;
  };
  assessments?: AssessmentResult[];
}

export interface AssessmentResult {
  assessmentId: number;
  assessmentTitle: string;
  category: string;
  score: number;
  maxScore: number;
  percentage: string;
  level: string;
  date: string;
  recommendations: string[];
}

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  level: string;
  thumbnail: string;
  progress?: number;
}

export interface LearningPath {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  courses: number;
  progress: number;
  thumbnail: string;
  coursesList: string[];
}

export interface Assessment {
  id: number;
  title: string;
  category: string;
  description: string;
  questions: Question[];
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Option {
  value: number;
  label: string;
}

export interface WeeklyProgress {
  date: string;
  hours: number;
}

