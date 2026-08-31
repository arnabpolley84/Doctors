import { ClinicConfig, DoctorReview, MedicalCareItem } from '../types';
import doctorPhoto from '../assets/images/dr_mayukh_roy_portrait_1788139087114.jpg';

export const CLINIC_DATA: ClinicConfig = {
  doctorNameEn: 'Dr. Mayukh Roy',
  doctorNameBn: 'ডাঃ ময়ূখ রয়',
  titleEn: 'Internal Medicine Physician',
  titleBn: 'ইন্টারনাল মেডিসিন ফিজিশিয়ান',
  specialtyEn: 'Internal Medicine Physician',
  specialtyBn: 'ইন্টারনাল মেডিসিন ফিজিশিয়ান',
  clinicNameEn: 'Florence Clinic',
  clinicNameBn: 'ফ্লোরেন্স ক্লিনিক',
  taglineEn: 'Experienced Internal Medicine Care with a Patient-First Approach',
  taglineBn: 'রোগীকেন্দ্রিক দৃষ্টিভঙ্গি নিয়ে অভিজ্ঞ ইন্টারনাল মেডিসিন পরিষেবা',
  heroCopyEn: 'Personalized medical care focused on careful listening, thoughtful evaluation and patient-centered treatment.',
  heroCopyBn: 'রোগীর প্রতিটি কথা মনোযোগ দিয়ে শোনা, সঠিক মূল্যায়ন এবং রোগীকেন্দ্রিক চিকিৎসার মাধ্যমে ব্যক্তিগত যত্ন।',
  addressEn: 'Florence Clinic, Garia Station Rd, Mauza Tentulberia, Garia, Kolkata, Rajpur Sonarpur, West Bengal 700084',
  addressBn: 'ফ্লোরেন্স ক্লিনিক, গড়িয়া স্টেশন রোড, মৌজা তেঁতুলবেড়িয়া, গড়িয়া, কলকাতা, রাজপুর সোনারপুর, পশ্চিমবঙ্গ ৭০০০৮৪',
  locationCode: 'FC82+PM, Kolkata, West Bengal',
  googleRating: 5.0,
  googleReviewCount: 18,
  
  // Configurable fields - Set to null or string when provided
  phoneNumber: null, // Configurable: e.g. "+91 98765 43210"
  emailAddress: null, // Configurable: e.g. "contact@florenceclinic.in"
  openingHoursEn: null, // Configurable: e.g. "Mon - Sat: 5:00 PM - 8:00 PM"
  openingHoursBn: null, // Configurable: e.g. "সোম - শনি: বিকেল ৫:০০ - রাত ৮:০০"
  
  // Real Google Maps direct search query for Florence Clinic at Garia Station Road
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Florence+Clinic+Garia+Station+Rd+Mauza+Tentulberia+Garia+Kolkata+West+Bengal+700084',
  googleReviewsUrl: null, // Configurable: e.g. direct Google Business review link
  
  // Configurable images (Doctor photo configured)
  doctorImage: doctorPhoto,
  logoImage: null,
  clinicImages: [
    {
      id: 'clinic-exterior',
      titleEn: 'Clinic Exterior',
      titleBn: 'ক্লিনিকের বহির্ভাগ',
      categoryEn: 'Exterior',
      categoryBn: 'বাইরের দৃশ্য',
      imageUrl: null,
      placeholderLabel: 'Clinic Exterior Photo',
    },
    {
      id: 'clinic-interior',
      titleEn: 'Clinic Interior',
      titleBn: 'ক্লিনিকের অভ্যন্তর',
      categoryEn: 'Interior',
      categoryBn: 'ভিতরের দৃশ্য',
      imageUrl: null,
      placeholderLabel: 'Clinic Interior Photo',
    },
    {
      id: 'reception-area',
      titleEn: 'Reception Desk',
      titleBn: 'অভ্যর্থনা ও সহায়তা কেন্দ্র',
      categoryEn: 'Reception',
      categoryBn: 'অভ্যর্থনা',
      imageUrl: null,
      placeholderLabel: 'Reception Area Photo',
    },
    {
      id: 'consultation-room',
      titleEn: 'Consultation Area',
      titleBn: 'পরামর্শ ও পরীক্ষার কক্ষ',
      categoryEn: 'Consultation',
      categoryBn: 'পরামর্শ কক্ষ',
      imageUrl: null,
      placeholderLabel: 'Consultation Room Photo',
    },
    {
      id: 'clinic-location',
      titleEn: 'Garia Station Road Location',
      titleBn: 'গড়িয়া স্টেশন রোড অবস্থান',
      categoryEn: 'Location',
      categoryBn: 'অবস্থান',
      imageUrl: null,
      placeholderLabel: 'Location Reference Photo',
    },
  ],
};

// Verified Authentic Patient Google Reviews (Verbatim as provided)
export const VERIFIED_REVIEWS: DoctorReview[] = [
  {
    id: 'review-1',
    author: 'Subir Ghanty',
    rating: 5,
    source: 'Google Review',
    contentEn:
      '"Highly recommended. He listens all the issues with patience, then provide solution. Most important thing is he is very frank and don\'t bother about the time. So as patient it becomes very easy to discuss the matter even though it takes time. Absolutely amazing."',
    contentBn:
      '"অত্যন্ত সুপারিশযোগ্য। উনি সমস্ত সমস্যা খুব ধৈর্য সহকারে শোনেন, তারপর সমাধান দেন। সবচেয়ে গুরুত্বপূর্ণ বিষয় হল উনি খুব স্পষ্টভাষী এবং সময় নিয়ে কখনোই তাড়াহুড়ো করেন না। তাই রোগী হিসেবে সময় লাগলেও সমস্যা নিয়ে আলোচনা করা খুব সহজ হয়ে ওঠে। সত্যিই অসাধারণ."',
  },
  {
    id: 'review-2',
    author: 'Ratul Dasgupta',
    rating: 5,
    source: 'Google Review',
    contentEn:
      '"One of the best In my opinion. He is very polite and listens about every problems very carefully. His diagnosis and treatment methods are unbelievable. It\'s my request do visit Dr. MAYUKH ROY.. It\'s my guarantee you will not be disappointed"',
    contentBn:
      '"আমার মতে অন্যতম সেরা। উনি খুবই ভদ্র এবং প্রতিটি সমস্যা অত্যন্ত যত্ন সহকারে শোনেন। ওনার রোগ নির্ণয় ও চিকিৎসা পদ্ধতি অবিশ্বাস্য। আমার অনুরোধ ডাঃ ময়ূখ রয়ের সাথে দেখা করুন.. নিশ্চয়ই আপনি হতাশ হবেন না।"',
  },
  {
    id: 'review-3',
    author: 'Rumki Paul',
    rating: 5,
    source: 'Google Review',
    contentEn:
      '"Highly Recommend. Dr. Mayukh helped me a lot while my father was admitted in hospital. His behavior is awesome. His recommend medicine worked very fast. Thank you Mayukh Sir."',
    contentBn:
      '"অত্যন্ত সুপারিশযোগ্য। আমার বাবা যখন হাসপাতালে ভর্তি ছিলেন তখন ডাঃ ময়ূখ আমাকে অনেক সাহায্য করেছিলেন। ওনার ব্যবহার অসাধারণ। ওনার সুপারিশ করা ওষুধ খুব দ্রুত কাজ করেছে। ধন্যবাদ ময়ূখ স্যার."',
  },
];

// Medical Care Areas (8 Common Adult Internal Medicine evaluation areas)
export const MEDICAL_CARE_ITEMS: MedicalCareItem[] = [
  {
    id: 'fever-infections',
    titleEn: 'Fever & Infections',
    titleBn: 'জ্বর এবং সংক্রমণ',
    descriptionEn: 'Evaluation of common and persistent fever, infections and related symptoms.',
    descriptionBn: 'সাধারণ এবং দীর্ঘস্থায়ী জ্বর, ইনফেকশন এবং সংশ্লিষ্ট উপসর্গসমূহের সামগ্রিক মূল্যায়ন।',
    iconName: 'Thermometer',
  },
  {
    id: 'diabetes-metabolic',
    titleEn: 'Diabetes & Metabolic Health',
    titleBn: 'ডায়াবেটিস ও মেটাবলিক স্বাস্থ্য',
    descriptionEn: 'Medical evaluation and ongoing management of diabetes and related metabolic concerns.',
    descriptionBn: 'ডায়াবেটিস এবং সংশ্লিষ্ট মেটাবলিক স্বাস্থ্য সমস্যার সুনির্দিষ্ট মূল্যায়ন ও ধারাবাহিক পরিচালনা।',
    iconName: 'Activity',
  },
  {
    id: 'blood-pressure-heart',
    titleEn: 'Blood Pressure & Heart Health',
    titleBn: 'রক্তচাপ ও হৃৎপিণ্ডের স্বাস্থ্য',
    descriptionEn: 'Assessment and management of hypertension and cardiovascular risk factors.',
    descriptionBn: 'উচ্চ রক্তচাপ (Hypertension) এবং কার্ডিওভাসকুলার ঝুঁকির কারণসমূহের মূল্যায়ন ও নিয়ন্ত্রণ।',
    iconName: 'HeartPulse',
  },
  {
    id: 'thyroid-hormonal',
    titleEn: 'Thyroid & Hormonal Concerns',
    titleBn: 'থাইরয়েড ও হরমোনজনিত সমস্যা',
    descriptionEn: 'Evaluation of common thyroid and metabolic conditions.',
    descriptionBn: 'সাধারণ থাইরয়েড এবং মেটাবলিক শারীরিক পরিবর্তনের সঠিক মূল্যায়ন।',
    iconName: 'Sparkles',
  },
  {
    id: 'respiratory-problems',
    titleEn: 'Respiratory Problems',
    titleBn: 'শ্বাসযন্ত্র ও ফুসফুসের সমস্যা',
    descriptionEn: 'Assessment of cough, breathing difficulties and other common respiratory concerns.',
    descriptionBn: 'কাশি, শ্বাসকষ্ট এবং শ্বাসযন্ত্রের অন্যান্য সাধারণ শারীরিক সমস্যার মূল্যায়ন।',
    iconName: 'Wind',
  },
  {
    id: 'digestive-problems',
    titleEn: 'Digestive Problems',
    titleBn: 'হজম ও পেটের সমস্যা',
    descriptionEn: 'Evaluation of common gastrointestinal symptoms and medical conditions.',
    descriptionBn: 'পেটের গোলযোগ, বদহজম, অ্যাসিডিটি ও গ্যাস্ট্রোইনটেস্টাইনাল উপসর্গের মূল্যায়ন।',
    iconName: 'ShieldCheck',
  },
  {
    id: 'general-adult-medicine',
    titleEn: 'General Adult Medicine',
    titleBn: 'সাধারণ প্রাপ্তবয়স্ক চিকিৎসা',
    descriptionEn: 'Comprehensive evaluation of common adult health concerns and seasonal illnesses.',
    descriptionBn: 'প্রাপ্তবয়স্কদের সাধারণ শারীরিক অসুস্থতা ও দৈনন্দিন স্বাস্থ্য সমস্যার সামগ্রিক পরীক্ষণ।',
    iconName: 'Stethoscope',
  },
  {
    id: 'preventive-health',
    titleEn: 'Preventive Health',
    titleBn: 'প্রতিরোধমূলক স্বাস্থ্যসেবা',
    descriptionEn: 'General health assessment and guidance based on individual needs.',
    descriptionBn: 'ব্যক্তিগত প্রয়োজন ও ঝুঁকির ভিত্তিতে সুষম জীবনধারা এবং প্রতিরোধমূলক স্বাস্থ্য পরামর্শ।',
    iconName: 'ClipboardCheck',
  },
];

// Why Patients Trust Dr. Mayukh Roy
export const TRUST_POINTS = [
  {
    id: 'listens-carefully',
    titleEn: 'Listens Carefully',
    titleBn: 'ধৈর্য সহকারে শোনেন',
    descriptionEn: 'Patients specifically mention that he listens to their concerns patiently without rushing.',
    descriptionBn: 'রোগীরা বিশেষভাবে উল্লেখ করেছেন যে উনি কোনো তাড়াহুড়ো না করে অত্যন্ত ধৈর্য নিয়ে সব কথা শোনেন।',
    icon: 'Ear',
  },
  {
    id: 'patient-friendly',
    titleEn: 'Patient-Friendly Behaviour',
    titleBn: 'রোগীবান্ধব সদয় আচরণ',
    descriptionEn: 'Reviews highlight his polite, approachable and supportive manner that puts patients at ease.',
    descriptionBn: 'রোগীদের পর্যালোচনায় ওনার অমায়িক, নম্র এবং সহায়ক ব্যবহারের কথা উঠে এসেছে যা রোগীদের আশ্বস্ত করে।',
    icon: 'Smile',
  },
  {
    id: 'thorough-attention',
    titleEn: 'Thorough Medical Attention',
    titleBn: 'পুঙ্খানুপুঙ্খ যত্ন ও মনোযোগ',
    descriptionEn: 'Patients appreciate the dedicated time and attention given to understanding root problems.',
    descriptionBn: 'সমস্যার মূল কারণ বুঝতে প্রয়োজনীয় সময় ও গভীর মনোযোগ দেওয়ায় রোগীরা অত্যন্ত সন্তুষ্ট।',
    icon: 'Search',
  },
  {
    id: 'trusted-patients',
    titleEn: 'Trusted by Patients',
    titleBn: 'রোগীদের গভীর আস্থা',
    descriptionEn: 'Florence Clinic holds a 5.0 Google Rating from 18 verified patient reviews.',
    descriptionBn: '১৮টি যাচাইকৃত গুগল রিভিউ থেকে ফ্লোরেন্স ক্লিনিক ৫.০ রেটিং অর্জন করেছে।',
    icon: 'Star',
  },
];

// Patient Journey 3-Step Process
export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    titleEn: 'Book',
    titleBn: 'বুক করুন',
    descriptionEn: 'Request an appointment through the website or contact Florence Clinic in Garia.',
    descriptionBn: 'ওয়েবসাইটের মাধ্যমে অ্যাপয়েন্টমেন্টের অনুরোধ জানান বা সরাসরি ক্লিনিকে যোগাযোগ করুন।',
    icon: 'Calendar',
  },
  {
    step: '02',
    titleEn: 'Consult',
    titleBn: 'আলোচনা ও মূল্যায়ন',
    descriptionEn: 'Discuss your symptoms, medical concerns and health history with Dr. Mayukh Roy.',
    descriptionBn: 'আপনার লক্ষণ, শারীরিক সমস্যা এবং পূর্বের চিকিৎসার ইতিহাস নিয়ে ডাক্তারবাবুর সাথে খোলামেলা কথা বলুন।',
    icon: 'MessageSquare',
  },
  {
    step: '03',
    titleEn: 'Care Plan',
    titleBn: 'ব্যক্তিগত চিকিৎসাপত্র',
    descriptionEn: 'Receive thoughtful medical guidance, prescriptions, and follow-up based on your individual needs.',
    descriptionBn: 'আপনার স্বতন্ত্র প্রয়োজন অনুসারে দায়িত্বশীল চিকিৎসা পরামর্শ, সঠিক পথনির্দেশ ও ফলো-আপ গ্রহণ করুন।',
    icon: 'FileText',
  },
];
