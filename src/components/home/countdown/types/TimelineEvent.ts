export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  image?: string;
  location?: string;
  type?: string;
  emoji?: string;
}