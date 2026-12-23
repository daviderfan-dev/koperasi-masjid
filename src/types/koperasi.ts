export type ServiceIconName = "wallet" | "landmark" | "briefcase" | "heart";

export type RegistrationStatus = "PENDING" | "VERIFIED" | "REJECTED";

export interface KoperasiProfile {
  name: string;
  tagline: string;
  subtitle: string;
  whatsappNumber: string;
  address: string;
  dpsNote: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  akad: string;
  summary: string;
  highlight: string;
  iconName: ServiceIconName;
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface ActivityItem {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CreateRegistrationInput {
  fullName: string;
  whatsapp: string;
  serviceInterest: string;
  idempotencyKey?: string;
}

export interface RegistrationRecord extends CreateRegistrationInput {
  id: string;
  status: RegistrationStatus;
  createdAt: string;
}

export interface ApiErrorShape {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export interface Item {
  id?: string;
  judul: string;
  isi: string;
  label?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  akad?: string;
  highlight?: string;
  category?: string;
  date?: string;
}