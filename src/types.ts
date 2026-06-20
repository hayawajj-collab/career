export interface Recommendation {
  category: "일자리" | "사회공헌" | "취미반" | string;
  title: string;
  description: string;
  reason: string;
  link: string;
}

export interface ConsultingResult {
  summary: string;
  recommendations: Recommendation[];
}

export interface ConsultingInput {
  desiredJob: string;
  careerSummary: string;
  interests: string;
  location: string;
}
