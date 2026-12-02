import type {
  Student,
  QueueEntry,
  InventoryItem,
  WardBed,
  MedicalCertificate,
  CampusOutbreakZone,
  BloodDonorRecord,
  AmbulanceUnit,
  Vitals,
  News2Score
} from '../types/clinic';

export const calculateNews2Score = (vitals?: Vitals): News2Score => {
  if (!vitals) {
    return {
      totalScore: 0,
      riskLevel: 'LOW',
      recommendation: 'Baseline assessment pending',
      parameters: { tempScore: 0, bpScore: 0, pulseScore: 0, respScore: 0, spo2Score: 0, consciousnessScore: 0 }
    };
  }

  let respScore = 0;
  const rr = vitals.respiratoryRate ?? (vitals.pulseRate > 100 ? 24 : 16);
  if (rr <= 8 || rr >= 25) respScore = 3;
  else if (rr >= 21) respScore = 2;
  else if (rr >= 9 && rr <= 11) respScore = 1;

  let spo2Score = 0;
  if (vitals.spo2 <= 91) spo2Score = 3;
  else if (vitals.spo2 <= 93) spo2Score = 2;
  else if (vitals.spo2 <= 95) spo2Score = 1;

  let bpScore = 0;
  if (vitals.bpSystolic <= 90 || vitals.bpSystolic >= 220) bpScore = 3;
  else if (vitals.bpSystolic <= 100) bpScore = 2;
  else if (vitals.bpSystolic <= 110) bpScore = 1;

  let pulseScore = 0;
  if (vitals.pulseRate <= 40 || vitals.pulseRate >= 131) pulseScore = 3;
  else if (vitals.pulseRate >= 111) pulseScore = 2;
  else if (vitals.pulseRate >= 91 || vitals.pulseRate <= 50) pulseScore = 1;

  let tempScore = 0;
  if (vitals.temperature <= 35.0) tempScore = 3;
  else if (vitals.temperature >= 39.1) tempScore = 2;
  else if (vitals.temperature >= 38.1 || vitals.temperature <= 36.0) tempScore = 1;

  const consciousnessScore = vitals.consciousness && vitals.consciousness !== 'ALERT' ? 3 : 0;

  const totalScore = respScore + spo2Score + bpScore + pulseScore + tempScore + consciousnessScore;

  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
  let recommendation = 'Low Clinical Risk: Routine 4-6 hourly monitoring.';
  if (totalScore >= 7 || respScore === 3 || bpScore === 3 || consciousnessScore === 3) {
    riskLevel = 'HIGH';
    recommendation = 'High Clinical Risk / Critical: Stat physician review, continuous vitals, prepare emergency IV & referral standby.';
  } else if (totalScore >= 5 || tempScore === 2 || pulseScore === 2) {
    riskLevel = 'MEDIUM';
    recommendation = 'Medium Clinical Risk: Urgent medical officer assessment within 30 minutes, hourly monitoring.';
  }

  return {
    totalScore,
    riskLevel,
    recommendation,
    parameters: {
      tempScore,
      bpScore,
      pulseScore,
      respScore,
      spo2Score,
      consciousnessScore
    }
  };
};

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'stu-1',
    studentId: 'MAU/UGR/14201/15',
    fullName: 'Yared Bekele Tadesse',
    fullNameAmharic: 'ያሬድ በቀለ ታደሰ',
    gender: 'M',
    age: 21,
    department: 'Software Engineering',
    yearOfStudy: 3,
    dormBlock: 'Block 12, Room 304',
    phone: '+251 91 123 4567',
    emergencyContact: '+251 92 345 6789 (Father)',
    bloodGroup: 'O+',
    allergies: ['Penicillin']
  },
  {
    id: 'stu-2',
    studentId: 'MAU/UGR/15890/16',
    fullName: 'Bethlehem Alemu Worku',
    fullNameAmharic: 'ቤተልሔም ዓለሙ ወርቁ',
    gender: 'F',
    age: 20,
    department: 'Plant Science',
    yearOfStudy: 2,
    dormBlock: 'Block 04, Room 112',
    phone: '+251 94 567 8901',
    emergencyContact: '+251 91 876 5432 (Sister)',
    bloodGroup: 'A+',
    allergies: ['None']
  },
  {
    id: 'stu-3',
    studentId: 'MAU/UGR/13445/14',
    fullName: 'Dawit Mengistu Kebede',
    fullNameAmharic: 'ዳዊት መንግስቱ ከበደ',
    gender: 'M',
    age: 23,
    department: 'Civil Engineering',
    yearOfStudy: 4,
    dormBlock: 'Block 09, Room 202',
    phone: '+251 93 456 7890',
    emergencyContact: '+251 91 234 5678 (Brother)',
    bloodGroup: 'B+',
    allergies: ['Sulfa drugs']
  },
  {
    id: 'stu-4',
    studentId: 'MAU/UGR/16012/16',
    fullName: 'Selamawit Girma Haile',
    fullNameAmharic: 'ሰላማዊት ግርማ ኃይሌ',
    gender: 'F',
    age: 19,
    department: 'Nursing',
    yearOfStudy: 1,
    dormBlock: 'Block 03, Room 405',
    phone: '+251 92 678 9012',
    emergencyContact: '+251 94 321 0987 (Mother)',
    bloodGroup: 'AB+',
    allergies: ['None']
  },
  {
    id: 'stu-5',
    studentId: 'MAU/UGR/12988/14',
    fullName: 'Kidus Yohannes Assefa',
    fullNameAmharic: 'ኪዱስ ዮሐንስ አሰፋ',
    gender: 'M',
    age: 22,
    department: 'Law',
    yearOfStudy: 4,
    dormBlock: 'Block 15, Room 108',
    phone: '+251 96 789 0123',
    emergencyContact: '+251 91 098 7654 (Uncle)',
    bloodGroup: 'O-',
    allergies: ['Aspirin', 'Ibuprofen']
  },
  {
    id: 'stu-6',
    studentId: 'MAU/UGR/14552/15',
    fullName: 'Rahel Tesfaye Mekonnen',
    fullNameAmharic: 'ራሔል ተስፋዬ መኮንን',
    gender: 'F',
    age: 21,
    department: 'Agricultural Economics',
    yearOfStudy: 3,
    dormBlock: 'Block 05, Room 218',
    phone: '+251 95 890 1234',
    emergencyContact: '+251 93 456 1230 (Aunt)',
    bloodGroup: 'A-',
    allergies: ['None']
  }
];

export const INITIAL_QUEUE: QueueEntry[] = [
  {
    id: 'q-101',
    ticketNumber: 'Q-101',
    student: INITIAL_STUDENTS[0], // Yared Bekele
    vitals: {
      bpSystolic: 122,
      bpDiastolic: 78,
      pulseRate: 84,
      temperature: 38.6,
      weight: 64,
      spo2: 98,
      painScale: 6,
      respiratoryRate: 18,
      consciousness: 'ALERT',
      recordedAt: '08:15 AM'
    },
    news2: {
      totalScore: 2,
      riskLevel: 'LOW',
      recommendation: 'Low Clinical Risk: Routine 4-6 hourly monitoring.',
      parameters: { tempScore: 1, bpScore: 0, pulseScore: 0, respScore: 0, spo2Score: 0, consciousnessScore: 0 }
    },
    priority: 'URGENT',
    status: 'WITH_DOCTOR',
    chiefComplaintSummary: 'High intermittent fever, chills, severe retro-orbital headache, body aches for 3 days.',
    arrivedAt: '08:10 AM',
    doctorRoom: 'OPD Room 2 (Dr. Melaku)',
    estimatedWaitMinutes: 0,
    consultation: {
      id: 'cons-1',
      studentId: 'MAU/UGR/14201/15',
      encounterDate: '2026-10-08',
      doctorName: 'Dr. Melaku Tefera (MD, Campus Medical Officer)',
      chiefComplaint: 'Fever, severe headache, abdominal cramps, loss of appetite for 3 days',
      historyOfPresentIllness: 'Student has had progressive evening fevers, generalized chills, and headache prior to mid-term exam schedule.',
      physicalExamination: 'Febrile (38.6°C), coated tongue, mild epigastric tenderness, no neck stiffness, lungs clear.',
      provisionalDiagnosis: 'Enteric (Typhoid) Fever vs. Acute Malaria',
      provisionalDiagnosisAmharic: 'ታይፎይድ ትኩሳት ወይንም ወባ ተጠርጥሯል',
      treatmentPlan: 'Stat laboratory investigations: Widal slide agglutination & Blood Film for Malaria. IV hydration pending results.',
      prescriptions: [
        {
          id: 'rx-1',
          medicationName: 'Ciprofloxacin 500mg',
          dosage: '500mg',
          frequency: 'PO BID (Twice daily)',
          duration: '7 Days',
          instructions: 'Take with plenty of water after meal. Do not skip.',
          dispensed: false
        },
        {
          id: 'rx-2',
          medicationName: 'Paracetamol 1000mg',
          dosage: '1000mg',
          frequency: 'PO TID PRN (For fever > 38°C)',
          duration: '3 Days',
          instructions: 'Take 2 tablets for high body temperature.',
          dispensed: true,
          dispensedAt: '08:40 AM',
          pharmacistName: 'Pharm. Senait G.'
        }
      ],
      labTests: [
        {
          testCode: 'WIDAL',
          testName: 'Widal Slide Agglutination (O & H Titre)',
          status: 'COMPLETED',
          resultValue: 'O: 1:160 Positive, H: 1:160 Positive',
          normalRange: '< 1:80',
          flag: 'HIGH',
          testedAt: '08:35 AM',
          technicianNotes: 'Significant elevation of Salmonella typhi titers.'
        },
        {
          testCode: 'BF_MALARIA',
          testName: 'Blood Film / Malaria Rapid Test',
          status: 'COMPLETED',
          resultValue: 'Negative for trophozoites / gametocytes',
          normalRange: 'Negative',
          flag: 'NEGATIVE',
          testedAt: '08:35 AM'
        }
      ],
      requiresMedicalExcuse: true,
      excuseDaysRecommended: 3,
      medicalCertificateId: 'MAU-MED-2026-0842',
      admitToWard: true,
      observationBedNumber: 2
    }
  },
  {
    id: 'q-102',
    ticketNumber: 'Q-102',
    student: INITIAL_STUDENTS[1], // Bethlehem Alemu
    vitals: {
      bpSystolic: 110,
      bpDiastolic: 70,
      pulseRate: 76,
      temperature: 36.8,
      weight: 53,
      spo2: 99,
      painScale: 8,
      respiratoryRate: 16,
      consciousness: 'ALERT',
      recordedAt: '08:25 AM'
    },
    news2: {
      totalScore: 0,
      riskLevel: 'LOW',
      recommendation: 'Low Clinical Risk: Routine 4-6 hourly monitoring.',
      parameters: { tempScore: 0, bpScore: 0, pulseScore: 0, respScore: 0, spo2Score: 0, consciousnessScore: 0 }
    },
    priority: 'URGENT',
    status: 'PHARMACY_PENDING',
    chiefComplaintSummary: 'Sharp epigastric burning pain aggravated after skipping breakfast before morning class.',
    arrivedAt: '08:20 AM',
    doctorRoom: 'OPD Room 1 (Dr. Rahel)',
    estimatedWaitMinutes: 5,
    consultation: {
      id: 'cons-2',
      studentId: 'MAU/UGR/15890/16',
      encounterDate: '2026-10-08',
      doctorName: 'Dr. Rahel Kassa (Health Officer)',
      chiefComplaint: 'Severe burning epigastric pain radiating to back, nausea, heartburn',
      historyOfPresentIllness: 'Student reports 2-month history of dyspepsia, acute flare after prolonged night study and irregular cafeteria meals.',
      physicalExamination: 'Moderate epigastric tenderness on deep palpation. No guarding, no rebound.',
      provisionalDiagnosis: 'Acute Exacerbation of Peptic Ulcer Disease / Gastritis',
      provisionalDiagnosisAmharic: 'አጣዳፊ የጨጓራ ህመም እና ቃጠሎ',
      treatmentPlan: 'Oral proton pump inhibitor, antacid suspension, dietary counseling (avoid spicy dormitory snacks, maintain regular meals).',
      prescriptions: [
        {
          id: 'rx-3',
          medicationName: 'Omeprazole 20mg Capsules',
          dosage: '20mg',
          frequency: 'PO Daily (30 min before breakfast)',
          duration: '14 Days',
          instructions: 'Swallow whole with warm water.',
          dispensed: false
        },
        {
          id: 'rx-4',
          medicationName: 'Magnesium Trisilicate Compound (Antacid)',
          dosage: '10ml Suspension',
          frequency: 'PO TID after meals & at bedtime',
          duration: '5 Days',
          instructions: 'Shake bottle well before use.',
          dispensed: false
        }
      ],
      labTests: [
        {
          testCode: 'HP_AG',
          testName: 'H. Pylori Stool Antigen',
          status: 'COMPLETED',
          resultValue: 'Positive (+)',
          flag: 'POSITIVE',
          testedAt: '08:50 AM'
        }
      ],
      requiresMedicalExcuse: true,
      excuseDaysRecommended: 2,
      medicalCertificateId: 'MAU-MED-2026-0843',
      admitToWard: false
    }
  },
  {
    id: 'q-103',
    ticketNumber: 'Q-103',
    student: INITIAL_STUDENTS[2], // Dawit Mengistu
    vitals: {
      bpSystolic: 128,
      bpDiastolic: 82,
      pulseRate: 90,
      temperature: 37.1,
      weight: 71,
      spo2: 98,
      painScale: 7,
      respiratoryRate: 18,
      consciousness: 'ALERT',
      recordedAt: '08:45 AM'
    },
    news2: {
      totalScore: 0,
      riskLevel: 'LOW',
      recommendation: 'Low Clinical Risk: Routine monitoring.',
      parameters: { tempScore: 0, bpScore: 0, pulseScore: 0, respScore: 0, spo2Score: 0, consciousnessScore: 0 }
    },
    priority: 'STANDARD',
    status: 'TRIAGED',
    chiefComplaintSummary: 'Right ankle inversion injury during intra-college football tournament on campus field.',
    arrivedAt: '08:40 AM',
    estimatedWaitMinutes: 12
  },
  {
    id: 'q-104',
    ticketNumber: 'Q-104',
    student: INITIAL_STUDENTS[3], // Selamawit Girma
    vitals: {
      bpSystolic: 104,
      bpDiastolic: 68,
      pulseRate: 78,
      temperature: 37.0,
      weight: 50,
      spo2: 99,
      painScale: 3,
      respiratoryRate: 16,
      consciousness: 'ALERT',
      recordedAt: '08:55 AM'
    },
    news2: {
      totalScore: 1,
      riskLevel: 'LOW',
      recommendation: 'Low Clinical Risk: Routine monitoring.',
      parameters: { tempScore: 0, bpScore: 1, pulseScore: 0, respScore: 0, spo2Score: 0, consciousnessScore: 0 }
    },
    priority: 'STANDARD',
    status: 'WAITING_TRIAGE',
    chiefComplaintSummary: 'Sore throat, nasal congestion, dry cough, dry throat for past 24 hours.',
    arrivedAt: '08:50 AM',
    estimatedWaitMinutes: 20
  },
  {
    id: 'q-105',
    ticketNumber: 'Q-105',
    student: INITIAL_STUDENTS[4], // Kidus Yohannes
    vitals: {
      bpSystolic: 88,
      bpDiastolic: 56,
      pulseRate: 114,
      temperature: 38.9,
      weight: 62,
      spo2: 96,
      painScale: 9,
      respiratoryRate: 24,
      consciousness: 'ALERT',
      recordedAt: '09:05 AM'
    },
    news2: {
      totalScore: 8,
      riskLevel: 'HIGH',
      recommendation: 'High Clinical Risk / Critical: Stat physician review, continuous vitals, prepare emergency IV & referral standby.',
      parameters: { tempScore: 1, bpScore: 3, pulseScore: 2, respScore: 2, spo2Score: 0, consciousnessScore: 0 }
    },
    priority: 'EMERGENCY',
    status: 'OBSERVATION',
    chiefComplaintSummary: 'Frequent watery diarrhea (6 times since midnight), persistent vomiting, extreme fatigue and dehydration.',
    arrivedAt: '09:00 AM',
    doctorRoom: 'Emergency Ward',
    estimatedWaitMinutes: 0,
    consultation: {
      id: 'cons-3',
      studentId: 'MAU/UGR/12988/14',
      encounterDate: '2026-10-08',
      doctorName: 'Dr. Melaku Tefera (MD, Campus Medical Officer)',
      chiefComplaint: 'Profuse watery diarrhea and persistent vomiting with severe weakness',
      historyOfPresentIllness: 'Sudden onset vomiting at 2 AM in Block 15 dorm, followed by non-bloody watery stools. Dry mouth and thirst.',
      physicalExamination: 'Lethargic, sunken eyes, dry oral mucosa, skin pinch goes back slowly (>2 sec), tachycardia 114 bpm, hypotension.',
      provisionalDiagnosis: 'Acute Gastroenteritis with Moderate-to-Severe Dehydration & Hypovolemic Strain',
      provisionalDiagnosisAmharic: 'አጣዳፊ የሆድ ቁርጠትና ተቅማጥ ከድርቀት ጋር',
      treatmentPlan: 'Stat IV Normal Saline 1000ml infusion over 1 hour, followed by Ringer Lactate. Metronidazole IV, ORS as tolerated.',
      prescriptions: [
        {
          id: 'rx-5',
          medicationName: 'Normal Saline 0.9% 1000ml IV',
          dosage: '1000ml',
          frequency: 'Stat IV wide open',
          duration: 'Now',
          instructions: 'Monitor vitals every 30 minutes.',
          dispensed: true,
          dispensedAt: '09:12 AM',
          pharmacistName: 'Nurse Sister Aster'
        },
        {
          id: 'rx-6',
          medicationName: 'Metronidazole 500mg IV',
          dosage: '500mg',
          frequency: 'IV TID',
          duration: '3 Days',
          instructions: 'Infuse over 30 minutes.',
          dispensed: true,
          dispensedAt: '09:15 AM'
        }
      ],
      labTests: [
        {
          testCode: 'STOOL_EXAM',
          testName: 'Stool Wet Mount Microscopy',
          status: 'COMPLETED',
          resultValue: 'Many pus cells, Entamoeba histolytica cysts present',
          normalRange: 'No parasites',
          flag: 'POSITIVE',
          testedAt: '09:30 AM'
        }
      ],
      requiresMedicalExcuse: true,
      excuseDaysRecommended: 4,
      medicalCertificateId: 'MAU-MED-2026-0844',
      admitToWard: true,
      observationBedNumber: 1
    }
  }
];

export const INITIAL_CERTIFICATES: MedicalCertificate[] = [
  {
    id: 'cert-1',
    certificateNumber: 'MAU-MED-2026-0841',
    studentId: 'MAU/UGR/14552/15',
    studentName: 'Rahel Tesfaye Mekonnen',
    department: 'Agricultural Economics',
    yearOfStudy: 3,
    issueDate: '2026-10-07',
    validFrom: '2026-10-07',
    validTo: '2026-10-09',
    daysGranted: 3,
    clinicalDiagnosis: 'Acute Enteric Fever (Typhoid) with High Fever',
    clinicalDiagnosisAmharic: 'ከፍተኛ ትኩሳት ያለው ታይፎይድ',
    purpose: 'MID_TERM_EXAM',
    purposeLabel: 'Missed Mid-Semester Examination (Macroeconomics II)',
    doctorName: 'Dr. Melaku Tefera',
    doctorTitle: 'Campus Medical Director (MD)',
    doctorLicenseNo: 'MOH/ETH/2019/4182',
    facultyDeanNotified: true,
    deanApproved: true,
    deanApprovedAt: '2026-10-07 14:20',
    deanName: 'Dr. Kassahun Molla (Dean of Agriculture)',
    qrVerificationCode: 'VERIFY-MAU-841-A89E',
    status: 'ACTIVE',
    remarks: 'Student was strictly advised bed rest in dormitory infirmary. Makeup examination recommended as per Senate Legislation Art 48.'
  },
  {
    id: 'cert-2',
    certificateNumber: 'MAU-MED-2026-0842',
    studentId: 'MAU/UGR/14201/15',
    studentName: 'Yared Bekele Tadesse',
    department: 'Software Engineering',
    yearOfStudy: 3,
    issueDate: '2026-10-08',
    validFrom: '2026-10-08',
    validTo: '2026-10-10',
    daysGranted: 3,
    clinicalDiagnosis: 'Enteric (Typhoid) Fever (Widal O: 1:160, H: 1:160)',
    clinicalDiagnosisAmharic: 'ታይፎይድ ትኩሳት',
    purpose: 'MID_TERM_EXAM',
    purposeLabel: 'Missed Mid-Semester Examination (Database Systems)',
    doctorName: 'Dr. Melaku Tefera',
    doctorTitle: 'Campus Medical Director (MD)',
    doctorLicenseNo: 'MOH/ETH/2019/4182',
    facultyDeanNotified: true,
    deanApproved: true,
    deanApprovedAt: '2026-10-08 10:15',
    deanName: 'Dr. Tewodros G. (Dean of Technology & Computing)',
    qrVerificationCode: 'VERIFY-MAU-842-B91F',
    status: 'ACTIVE',
    remarks: 'Bed rest granted. Recommended for department-level make-up exam without academic penalty.'
  },
  {
    id: 'cert-3',
    certificateNumber: 'MAU-MED-2026-0843',
    studentId: 'MAU/UGR/15890/16',
    studentName: 'Bethlehem Alemu Worku',
    department: 'Plant Science',
    yearOfStudy: 2,
    issueDate: '2026-10-08',
    validFrom: '2026-10-08',
    validTo: '2026-10-09',
    daysGranted: 2,
    clinicalDiagnosis: 'Severe Peptic Ulcer Disease / Acute Gastritis',
    clinicalDiagnosisAmharic: 'አጣዳፊ የጨጓራ ህመም',
    purpose: 'LAB_PRACTICAL',
    purposeLabel: 'Missed Practical / Laboratory Session (Field Botany)',
    doctorName: 'Dr. Rahel Kassa',
    doctorTitle: 'Health Officer / Clinical Lead',
    doctorLicenseNo: 'MOH/ETH/2021/8834',
    facultyDeanNotified: true,
    deanApproved: false,
    qrVerificationCode: 'VERIFY-MAU-843-C72D',
    status: 'ACTIVE',
    remarks: 'Excused from strenuous laboratory and field walking for 48 hours.'
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    name: 'Amoxicillin 500mg',
    category: 'ANTIBIOTIC',
    stockQuantity: 1840,
    unit: 'Capsules',
    minimumThreshold: 400,
    batchNumber: 'AMX-2026-04',
    expiryDate: '2027-11-30',
    dosageForm: 'Capsule'
  },
  {
    id: 'inv-2',
    name: 'Ciprofloxacin 500mg',
    category: 'ANTIBIOTIC',
    stockQuantity: 820,
    unit: 'Tablets',
    minimumThreshold: 300,
    batchNumber: 'CIP-2026-02',
    expiryDate: '2027-08-15',
    dosageForm: 'Tablet'
  },
  {
    id: 'inv-3',
    name: 'Omeprazole 20mg',
    category: 'GI_DRUG',
    stockQuantity: 140, // Low stock indicator!
    unit: 'Capsules',
    minimumThreshold: 350,
    batchNumber: 'OMP-2025-11',
    expiryDate: '2027-04-20',
    dosageForm: 'Capsule'
  },
  {
    id: 'inv-4',
    name: 'Paracetamol 500mg',
    category: 'ANALGESIC',
    stockQuantity: 3600,
    unit: 'Tablets',
    minimumThreshold: 800,
    batchNumber: 'PAR-2026-06',
    expiryDate: '2028-02-28',
    dosageForm: 'Tablet'
  },
  {
    id: 'inv-5',
    name: 'Oral Rehydration Salts (ORS)',
    category: 'GI_DRUG',
    stockQuantity: 95, // Low stock indicator!
    unit: 'Sachets',
    minimumThreshold: 200,
    batchNumber: 'ORS-2026-01',
    expiryDate: '2027-06-30',
    dosageForm: 'Sachet'
  },
  {
    id: 'inv-6',
    name: 'Normal Saline 0.9% (1000ml)',
    category: 'IV_FLUID',
    stockQuantity: 42,
    unit: 'Bottles',
    minimumThreshold: 30,
    batchNumber: 'NS-2026-03',
    expiryDate: '2027-12-31',
    dosageForm: 'IV Infusion'
  },
  {
    id: 'inv-7',
    name: 'Artemether + Lumefantrine 20/120mg (Coartem)',
    category: 'ANTIMALARIAL',
    stockQuantity: 480,
    unit: 'Tablets',
    minimumThreshold: 150,
    batchNumber: 'AL-2026-08',
    expiryDate: '2027-10-15',
    dosageForm: 'Tablet'
  },
  {
    id: 'inv-8',
    name: 'Metronidazole 400mg',
    category: 'GI_DRUG',
    stockQuantity: 1100,
    unit: 'Tablets',
    minimumThreshold: 300,
    batchNumber: 'MTZ-2026-05',
    expiryDate: '2027-09-30',
    dosageForm: 'Tablet'
  },
  {
    id: 'inv-9',
    name: 'Ibuprofen 400mg',
    category: 'ANALGESIC',
    stockQuantity: 1250,
    unit: 'Tablets',
    minimumThreshold: 400,
    batchNumber: 'IBU-2026-03',
    expiryDate: '2028-01-15',
    dosageForm: 'Tablet'
  },
  {
    id: 'inv-10',
    name: 'Cetirizine 10mg',
    category: 'ANTIALLEGY',
    stockQuantity: 650,
    unit: 'Tablets',
    minimumThreshold: 200,
    batchNumber: 'CET-2026-02',
    expiryDate: '2027-12-10',
    dosageForm: 'Tablet'
  }
];

export const INITIAL_BEDS: WardBed[] = [
  {
    bedNumber: 1,
    status: 'OCCUPIED',
    currentStudent: {
      studentId: 'MAU/UGR/12988/14',
      studentName: 'Kidus Yohannes Assefa',
      department: 'Law (Year 4)',
      admittedAt: '09:05 AM',
      diagnosis: 'Acute Gastroenteritis & Severe Dehydration',
      ivFluidStatus: 'Normal Saline 1000ml @ 60 drops/min (Drip 2 running)',
      nurseNotes: 'Patient vomiting subsided after antiemetic. Skin turgor improving, alert and responsive.',
      attendingNurse: 'Sr. Aster Worku'
    }
  },
  {
    bedNumber: 2,
    status: 'OCCUPIED',
    currentStudent: {
      studentId: 'MAU/UGR/14201/15',
      studentName: 'Yared Bekele Tadesse',
      department: 'Software Engineering (Year 3)',
      admittedAt: '08:30 AM',
      diagnosis: 'Enteric (Typhoid) Fever with High Fever Spike (38.6°C)',
      ivFluidStatus: 'Dextrose 5% in Normal Saline + IV Paracetamol infusion',
      nurseNotes: 'Temperature reduced to 37.4°C after paracetamol. Tolerating oral fluids well.',
      attendingNurse: 'Nurse Ermias T.'
    }
  },
  { bedNumber: 3, status: 'VACANT' },
  { bedNumber: 4, status: 'VACANT' },
  { bedNumber: 5, status: 'VACANT' },
  { bedNumber: 6, status: 'VACANT' }
];

export const CAMPUS_DISEASE_SURVEILLANCE = [
  { disease: 'Acute Gastritis & Dyspepsia', casesThisWeek: 48, trend: '+14%', note: 'Exam period dietary irregularities' },
  { disease: 'Upper Respiratory Infection / Tonsillitis', casesThisWeek: 64, trend: '+8%', note: 'Highland evening chilly winds in Tulu Awulia' },
  { disease: 'Amoebiasis & Enteric Upset', casesThisWeek: 29, trend: '-5%', note: 'Routine water inspection conducted in Block dining' },
  { disease: 'Enteric (Typhoid) Fever', casesThisWeek: 16, trend: '+2%', note: 'Follow-up on student cafeteria workers screening' },
  { disease: 'Sports Trauma & Sprains', casesThisWeek: 21, trend: '+18%', note: 'Inter-department university sports tournaments' },
];

export const INITIAL_DORM_CLUSTERS: CampusOutbreakZone[] = [
  {
    id: 'zone-15',
    blockName: 'Block 15 (Law & Social Science Dorm)',
    campusArea: 'Tulu Awulia Campus',
    totalResidents: 420,
    activeCases: 11,
    primarySyndrome: 'Enteric / Food Poisoning',
    diningHallSource: 'Cafeteria B',
    riskLevel: 'OUTBREAK_ALERT',
    sanitationDispatched: true,
    waterChlorinationStatus: 'RE-CHLORINATING',
    lastInspectionDate: 'Today 08:30 AM'
  },
  {
    id: 'zone-12',
    blockName: 'Block 12 (Engineering & Technology Dorm)',
    campusArea: 'Tulu Awulia Campus',
    totalResidents: 450,
    activeCases: 7,
    primarySyndrome: 'Typhoid / Febrile',
    diningHallSource: 'Cafeteria B',
    riskLevel: 'ELEVATED',
    sanitationDispatched: false,
    waterChlorinationStatus: 'TESTING_PENDING',
    lastInspectionDate: 'Yesterday 04:00 PM'
  },
  {
    id: 'zone-04',
    blockName: 'Block 04 (Freshman Female Dorm)',
    campusArea: 'Main Campus',
    totalResidents: 380,
    activeCases: 5,
    primarySyndrome: 'Acute Respiratory Infection',
    diningHallSource: 'Cafeteria A',
    riskLevel: 'NORMAL',
    sanitationDispatched: true,
    waterChlorinationStatus: 'VERIFIED_SAFE',
    lastInspectionDate: '2 Days Ago'
  },
  {
    id: 'zone-03',
    blockName: 'Block 03 (Health & Nursing Female Dorm)',
    campusArea: 'Main Campus',
    totalResidents: 360,
    activeCases: 3,
    primarySyndrome: 'Enteric / Food Poisoning',
    diningHallSource: 'Cafeteria A',
    riskLevel: 'NORMAL',
    sanitationDispatched: false,
    waterChlorinationStatus: 'VERIFIED_SAFE',
    lastInspectionDate: '3 Days Ago'
  },
  {
    id: 'zone-09',
    blockName: 'Block 09 (Civil & Construction Male Dorm)',
    campusArea: 'Tulu Awulia Campus',
    totalResidents: 410,
    activeCases: 4,
    primarySyndrome: 'Sports Injury',
    diningHallSource: 'Cafeteria A',
    riskLevel: 'NORMAL',
    sanitationDispatched: false,
    waterChlorinationStatus: 'VERIFIED_SAFE',
    lastInspectionDate: '1 Day Ago'
  }
];

export const INITIAL_BLOOD_DONORS: BloodDonorRecord[] = [
  {
    id: 'bd-1',
    studentId: 'MAU/UGR/12988/14',
    fullName: 'Kidus Yohannes Assefa',
    gender: 'M',
    bloodGroup: 'O-',
    department: 'Law (Year 4)',
    phone: '+251 96 789 0123',
    dormBlock: 'Block 15, Room 108',
    lastDonated: '2026-05-12',
    eligible: false, // Currently sick
    onCallAvailable: true
  },
  {
    id: 'bd-2',
    studentId: 'MAU/UGR/13445/14',
    fullName: 'Dawit Mengistu Kebede',
    gender: 'M',
    bloodGroup: 'B+',
    department: 'Civil Engineering (Year 4)',
    phone: '+251 93 456 7890',
    dormBlock: 'Block 09, Room 202',
    lastDonated: '2026-07-20',
    eligible: true,
    onCallAvailable: true
  },
  {
    id: 'bd-3',
    studentId: 'MAU/UGR/16012/16',
    fullName: 'Selamawit Girma Haile',
    gender: 'F',
    bloodGroup: 'AB+',
    department: 'Nursing (Year 1)',
    phone: '+251 92 678 9012',
    dormBlock: 'Block 03, Room 405',
    lastDonated: '2026-08-04',
    eligible: true,
    onCallAvailable: true
  },
  {
    id: 'bd-4',
    studentId: 'MAU/UGR/17210/16',
    fullName: 'Amanuel Teshome Wolde',
    gender: 'M',
    bloodGroup: 'O+',
    department: 'Computer Science (Year 2)',
    phone: '+251 91 555 4321',
    dormBlock: 'Block 11, Room 114',
    lastDonated: '2026-06-18',
    eligible: true,
    onCallAvailable: true
  },
  {
    id: 'bd-5',
    studentId: 'MAU/UGR/16892/16',
    fullName: 'Tigist Birhanu Desta',
    gender: 'F',
    bloodGroup: 'A-',
    department: 'Public Health (Year 2)',
    phone: '+251 92 444 8899',
    dormBlock: 'Block 02, Room 301',
    lastDonated: '2026-04-10',
    eligible: true,
    onCallAvailable: true
  },
  {
    id: 'bd-6',
    studentId: 'MAU/UGR/15104/15',
    fullName: 'Biniyam Hailemariam',
    gender: 'M',
    bloodGroup: 'O-',
    department: 'Mechanical Engineering (Year 3)',
    phone: '+251 94 777 1234',
    dormBlock: 'Block 14, Room 210',
    lastDonated: '2026-07-15',
    eligible: true,
    onCallAvailable: true
  }
];

export const INITIAL_AMBULANCE_UNITS: AmbulanceUnit[] = [
  {
    id: 'amb-1',
    unitName: 'MAU Ambulance Unit 01 (Campus Fast Response)',
    plateNumber: 'MAU-AMB-01-ET',
    baseStation: 'Tulu Awulia Health Center',
    driverName: 'Ato Abebaw Sisay',
    driverPhone: '+251 91 333 4455',
    paramedicName: 'Nurse Sister Aster Worku',
    status: 'STATIONED_READY'
  },
  {
    id: 'amb-2',
    unitName: 'MAU Intensive Transfer Unit 02',
    plateNumber: 'MAU-AMB-02-ET',
    baseStation: 'MAU Main Campus Infirmary',
    driverName: 'Ato Worku Damte',
    driverPhone: '+251 92 888 9900',
    paramedicName: 'Sr. Tsedale Melaku',
    status: 'DISPATCHED_TO_DORM',
    currentMission: {
      studentName: 'Kidus Yohannes Assefa',
      studentId: 'MAU/UGR/12988/14',
      pickupLocation: 'Campus Infirmary Ward Bed #1',
      destinationHospital: 'Dessie Comprehensive Specialized Hospital',
      chiefCondition: 'Severe Dehydration & Hypovolemic Strain referral standby',
      departedAt: '09:20 AM',
      estimatedArrival: '10:45 AM'
    }
  }
];
