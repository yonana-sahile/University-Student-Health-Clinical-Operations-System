export type TriagePriority = 'EMERGENCY' | 'URGENT' | 'STANDARD' | (string & {});

export type QueueStatus =
  | 'WAITING_TRIAGE'
  | 'TRIAGED'
  | 'WITH_DOCTOR'
  | 'LAB_PENDING'
  | 'PHARMACY_PENDING'
  | 'OBSERVATION'
  | 'DISCHARGED'
  | 'REFERRED';

export interface Vitals {
  bpSystolic: number;
  bpDiastolic: number;
  pulseRate: number;
  temperature: number;
  weight: number;
  spo2: number;
  painScale: number;
  respiratoryRate?: number;
  consciousness?: 'ALERT' | 'VOICE_RESPONSIVE' | 'PAIN_RESPONSIVE' | 'UNRESPONSIVE';
  recordedAt: string;
}

export interface News2Score {
  totalScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  recommendation: string;
  parameters: {
    tempScore: number;
    bpScore: number;
    pulseScore: number;
    respScore: number;
    spo2Score: number;
    consciousnessScore: number;
  };
}

export interface Student {
  id: string;
  studentId: string;
  fullName: string;
  fullNameAmharic?: string;
  gender: 'M' | 'F';
  age: number;
  department: string;
  yearOfStudy: number;
  dormBlock: string;
  phone: string;
  emergencyContact: string;
  bloodGroup: string;
  allergies: string[];
}

export interface PrescriptionItem {
  id: string;
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  dispensed: boolean;
  dispensedAt?: string;
  pharmacistName?: string;
}

export interface LabTestItem {
  testCode: string;
  testName: string;
  status: 'PENDING' | 'COMPLETED';
  resultValue?: string;
  normalRange?: string;
  flag?: 'NORMAL' | 'HIGH' | 'LOW' | 'POSITIVE' | 'NEGATIVE';
  testedAt?: string;
  technicianNotes?: string;
}

export interface MedicalCertificate {
  id: string;
  certificateNumber: string;
  studentId: string;
  studentName: string;
  department: string;
  yearOfStudy: number;
  issueDate: string;
  validFrom: string;
  validTo: string;
  daysGranted: number;
  clinicalDiagnosis: string;
  clinicalDiagnosisAmharic?: string;
  purpose: 'MID_TERM_EXAM' | 'FINAL_EXAM' | 'CLASS_ABSENCE' | 'LAB_PRACTICAL' | 'SPORTS_EXEMPTION';
  purposeLabel: string;
  doctorName: string;
  doctorTitle: string;
  doctorLicenseNo: string;
  facultyDeanNotified: boolean;
  deanApproved?: boolean;
  deanApprovedAt?: string;
  deanName?: string;
  qrVerificationCode: string;
  status: 'ACTIVE' | 'EXPIRED' | 'REVOKED';
  remarks: string;
}

export interface ConsultationRecord {
  id: string;
  studentId: string;
  encounterDate: string;
  doctorName: string;
  chiefComplaint: string;
  historyOfPresentIllness: string;
  physicalExamination: string;
  provisionalDiagnosis: string;
  provisionalDiagnosisAmharic?: string;
  treatmentPlan: string;
  prescriptions: PrescriptionItem[];
  labTests: LabTestItem[];
  requiresMedicalExcuse: boolean;
  excuseDaysRecommended?: number;
  medicalCertificateId?: string;
  admitToWard: boolean;
  observationBedNumber?: number;
  referredToHospital?: boolean;
  referralDetails?: {
    hospitalName: string;
    reason: string;
    transportMode: string;
    accompaniedBy: string;
  };
}

export interface QueueEntry {
  id: string;
  ticketNumber: string;
  student: Student;
  vitals?: Vitals;
  news2?: News2Score;
  priority: TriagePriority;
  status: QueueStatus;
  chiefComplaintSummary: string;
  arrivedAt: string;
  doctorRoom?: string;
  consultation?: ConsultationRecord;
  estimatedWaitMinutes: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'ANTIBIOTIC' | 'ANALGESIC' | 'GI_DRUG' | 'ANTIMALARIAL' | 'IV_FLUID' | 'ANTIALLEGY' | 'SUPPLY';
  stockQuantity: number;
  unit: string;
  minimumThreshold: number;
  batchNumber: string;
  expiryDate: string;
  dosageForm: string;
}

export interface WardBed {
  bedNumber: number;
  status: 'OCCUPIED' | 'VACANT';
  currentStudent?: {
    studentId: string;
    studentName: string;
    department: string;
    admittedAt: string;
    diagnosis: string;
    ivFluidStatus?: string;
    nurseNotes: string;
    attendingNurse: string;
  };
}

export interface CampusOutbreakZone {
  id: string;
  blockName: string;
  campusArea: 'Tulu Awulia Campus' | 'Main Campus';
  totalResidents: number;
  activeCases: number;
  primarySyndrome: 'Enteric / Food Poisoning' | 'Acute Respiratory Infection' | 'Typhoid / Febrile' | 'Sports Injury';
  diningHallSource: 'Cafeteria A' | 'Cafeteria B' | 'Off-Campus Canteens';
  riskLevel: 'NORMAL' | 'ELEVATED' | 'OUTBREAK_ALERT';
  sanitationDispatched: boolean;
  waterChlorinationStatus: 'VERIFIED_SAFE' | 'TESTING_PENDING' | 'RE-CHLORINATING';
  lastInspectionDate: string;
}

export interface BloodDonorRecord {
  id: string;
  studentId: string;
  fullName: string;
  gender: 'M' | 'F';
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  department: string;
  phone: string;
  dormBlock: string;
  lastDonated: string;
  eligible: boolean;
  onCallAvailable: boolean;
}

export interface AmbulanceUnit {
  id: string;
  unitName: string;
  plateNumber: string;
  baseStation: 'Tulu Awulia Health Center' | 'MAU Main Campus Infirmary';
  driverName: string;
  driverPhone: string;
  paramedicName: string;
  status: 'STATIONED_READY' | 'DISPATCHED_TO_DORM' | 'EN_ROUTE_HOSPITAL' | 'AT_REFERRAL_CENTER';
  currentMission?: {
    studentName: string;
    studentId: string;
    pickupLocation: string;
    destinationHospital: string;
    chiefCondition: string;
    departedAt: string;
    estimatedArrival: string;
  };
}

export interface AiClinicalAssessment {
  studentId: string;
  differentialDiagnoses: {
    diagnosis: string;
    confidence: 'HIGH' | 'MODERATE' | 'LOW';
    rationale: string;
  }[];
  redFlags: string[];
  recommendedWorkup: string[];
  contraindicationWarnings: string[];
  examExcuseEvaluation: {
    eligible: boolean;
    recommendedDays: number;
    academicImpactNote: string;
  };
  clinicalSummary: string;
}

// --- DYNAMIC TYPES ---
export interface Doctor {
  id: string;
  name: string;
  title: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface LabTest {
  id: string;
  code: string;
  name: string;
}

export interface Hospital {
  id: string;
  name: string;
}

export interface DiagnosisPreset {
  id: string;
  nameEn: string;
  nameAm?: string;
}

// --- UPDATED ACTIVE TAB ---
export type ActiveTab =
  | 'DASHBOARD'
  | 'TRIAGE_QUEUE'
  | 'CONSULTATION'
  | 'EXAM_CERTIFICATES'
  | 'LABORATORY'
  | 'PHARMACY'
  | 'OBSERVATION_WARD'
  | 'CAMPUS_SURVEILLANCE'
  | 'EMERGENCY_DISPATCH'
  | 'STUDENT_PORTAL'
  | 'ADMIN';
