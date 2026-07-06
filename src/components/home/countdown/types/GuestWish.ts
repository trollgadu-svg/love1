export interface GuestWish {
  id: string;
  name: string;
  relationship: string;
  avatar?: string;
  message: string;
  date: Date;
  featured?: boolean;
}