export type Language = 'en' | 'bn';

export interface DoctorReview {
  id: string;
  author: string;
  rating: number;
  dateText?: string;
  source: 'Google Review';
  contentEn: string;
  contentBn: string;
  isShortened?: boolean;
}

export interface MedicalCareItem {
  id: string;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  iconName: string;
}

export interface ClinicImageItem {
  id: string;
  titleEn: string;
  titleBn: string;
  categoryEn: string;
  categoryBn: string;
  imageUrl?: string | null;
  placeholderLabel: string;
}

export interface ClinicConfig {
  doctorNameEn: string;
  doctorNameBn: string;
  titleEn: string;
  titleBn: string;
  specialtyEn: string;
  specialtyBn: string;
  clinicNameEn: string;
  clinicNameBn: string;
  taglineEn: string;
  taglineBn: string;
  heroCopyEn: string;
  heroCopyBn: string;
  addressEn: string;
  addressBn: string;
  locationCode: string;
  googleRating: number;
  googleReviewCount: number;
  phoneNumber: string | null;
  emailAddress: string | null;
  openingHoursEn: string | null;
  openingHoursBn: string | null;
  googleMapsUrl: string;
  googleReviewsUrl: string | null;
  doctorImage: string | null;
  clinicImages: ClinicImageItem[];
  logoImage: string | null;
}

export interface AppointmentFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  reasonForVisit: string;
  message: string;
}
