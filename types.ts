
export interface CoffeeProfile {
  id: string;
  name: string;
  region: string;
  elevation: string;
  notes: string;
  description: string;
  image: string;
  tag: 'Natural' | 'Lavado' | 'Temporada';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}
