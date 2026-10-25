export interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
  barAssociation?: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  description?: string;
  iconName: 'scale' | 'gavel' | 'balance' | 'file-text' | 'shield';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}
