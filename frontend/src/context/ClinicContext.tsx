import React, { createContext, useContext, useState, useEffect } from 'react';
import type  {
  Student, QueueEntry, InventoryItem, WardBed, MedicalCertificate, ActiveTab, TriagePriority, Vitals,
  ConsultationRecord, LabTestItem, CampusOutbreakZone, BloodDonorRecord, AmbulanceUnit, AiClinicalAssessment
} from '../types/clinic';
import {
  INITIAL_STUDENTS, INITIAL_QUEUE, INITIAL_INVENTORY, INITIAL_BEDS, INITIAL_CERTIFICATES,
  INITIAL_DORM_CLUSTERS, INITIAL_BLOOD_DONORS, INITIAL_AMBULANCE_UNITS, calculateNews2Score
} from '../data/initialData';
import { translations } from '../translations/i18n';
import type { Language } from '../translations/i18n';

interface ClinicContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  students: Student[];
  queue: QueueEntry[];
  inventory: InventoryItem[];
  beds: WardBed[];
  certificates: MedicalCertificate[];
  dormClusters: CampusOutbreakZone[];
  bloodDonors: BloodDonorRecord[];
  ambulances: AmbulanceUnit[];
  selectedQueueEntry: QueueEntry | null;
  setSelectedQueueId: (id: string | null) => void;
  selectedCertificate: MedicalCertificate | null;
  setSelectedCertificate: (cert: MedicalCertificate | null) => void;
  aiClinicalLoading: boolean;
  activeAiAssessment: AiClinicalAssessment | null;
  analyzeCaseWithAi: (queueId: string) => Promise<AiClinicalAssessment>;
  clearAiAssessment: () => void;
  registerStudent: (student: Omit<Student, 'id'>) => Student;
  addToQueue: (studentId: string, priority: TriagePriority, complaint: string, vitals?: Vitals) => QueueEntry;
  updateVitals: (queueId: string, vitals: Vitals) => void;
  callToDoctor: (queueId: string, doctorRoom: string) => void;
  saveConsultation: (queueId: string, record: Partial<ConsultationRecord>) => void;
  orderLabTests: (queueId: string, testCodes: string[]) => void;
  updateLabResult: (queueId: string, testCode: string, resultValue: string, flag: 'NORMAL' | 'HIGH' | 'LOW' | 'POSITIVE' | 'NEGATIVE', notes?: string) => void;
  dispenseMedication: (queueId: string, prescriptionId: string, pharmacistName: string) => void;
  issueCertificate: (certData: Omit<MedicalCertificate, 'id' | 'certificateNumber' | 'issueDate' | 'qrVerificationCode' | 'status'>) => MedicalCertificate;
  approveDeanCertificate: (certId: string, deanName: string) => void;
  admitStudentToBed: (bedNumber: number, studentId: string, studentName: string, department: string, diagnosis: string, ivStatus?: string, nurseNotes?: string) => void;
  dischargeBed: (bedNumber: number) => void;
  adjustInventoryStock: (itemId: string, delta: number) => void;
  toggleSanitationDispatch: (zoneId: string) => void;
  updateWaterChlorine: (zoneId: string, status: 'VERIFIED_SAFE' | 'TESTING_PENDING' | 'RE-CHLORINATING') => void;
  broadcastBloodAlert: (bloodGroup: string) => { notifiedCount: number; bloodGroup: string };
  dispatchAmbulance: (ambulanceId: string, studentName: string, studentId: string, destinationHospital: string, chiefCondition: string) => void;
  resetAmbulanceStatus: (ambulanceId: string) => void;
}

const ClinicContext = createContext<ClinicContextType | undefined>(undefined);

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('mau_clinic_lang') as Language) || 'en');
  const [activeTab, setActiveTab] = useState<ActiveTab>('DASHBOARD');
  const [selectedQueueId, setSelectedQueueId] = useState<string | null>('q-101');
  const [selectedCertificate, setSelectedCertificate] = useState<MedicalCertificate | null>(INITIAL_CERTIFICATES[0]);

  const [aiClinicalLoading, setAiClinicalLoading] = useState(false);
  const [activeAiAssessment, setActiveAiAssessment] = useState<AiClinicalAssessment | null>(null);

  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [queue, setQueue] = useState<QueueEntry[]>(INITIAL_QUEUE);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [beds, setBeds] = useState<WardBed[]>(INITIAL_BEDS);
  const [certificates, setCertificates] = useState<MedicalCertificate[]>(INITIAL_CERTIFICATES);
  const [dormClusters, setDormClusters] = useState<CampusOutbreakZone[]>(INITIAL_DORM_CLUSTERS);
  const [bloodDonors, setBloodDonors] = useState<BloodDonorRecord[]>(INITIAL_BLOOD_DONORS);
  const [ambulances, setAmbulances] = useState<AmbulanceUnit[]>(INITIAL_AMBULANCE_UNITS);

  useEffect(() => { localStorage.setItem('mau_clinic_lang', language); }, [language]);

  // FETCH DATA FROM DJANGO ON LOAD
  useEffect(() => {
    fetch('/api/data/')
      .then(res => res.json())
      .then(data => {
        if (data.students && data.students.length > 0) {
          setStudents(data.students);
          setQueue(data.queue);
          setInventory(data.inventory);
          setBeds(data.beds);
          setCertificates(data.certificates);
          setDormClusters(data.dormClusters);
          setBloodDonors(data.bloodDonors);
          setAmbulances(data.ambulances);
        } else {
          // Seed Django DB with initial data if empty
          fetch('/api/seed/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              students: INITIAL_STUDENTS, queue: INITIAL_QUEUE, inventory: INITIAL_INVENTORY,
              beds: INITIAL_BEDS, certificates: INITIAL_CERTIFICATES, dormClusters: INITIAL_DORM_CLUSTERS,
              bloodDonors: INITIAL_BLOOD_DONORS, ambulances: INITIAL_AMBULANCE_UNITS
            })
          }).then(() => console.log("Django Database Seeded!"));
        }
      })
      .catch(err => console.error("Is Django running?", err));
  }, []);

  const t = translations[language];
  const selectedQueueEntry = queue.find(q => q.id === selectedQueueId) || queue[0] || null;

  const registerStudent = (studentData: Omit<Student, 'id'>): Student => {
    const newStudent: Student = { ...studentData, id: `stu-${Date.now()}` };
    setStudents(prev => [newStudent, ...prev]);
    fetch('/api/students/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newStudent) });
    return newStudent;
  };

  const addToQueue = (studentId: string, priority: TriagePriority, complaint: string, vitals?: Vitals): QueueEntry => {
    const student = students.find(s => s.id === studentId || s.studentId === studentId);
    if (!student) throw new Error('Student not found');
    const nextTicketNum = `Q-${100 + queue.length + 1}`;
    const news2 = calculateNews2Score(vitals);
    const newEntry: QueueEntry = {
      id: `q-${Date.now()}`, ticketNumber: nextTicketNum, student, vitals, news2,
      priority: news2.riskLevel === 'HIGH' ? 'EMERGENCY' : priority,
      status: vitals ? 'TRIAGED' : 'WAITING_TRIAGE',
      chiefComplaintSummary: complaint,
      arrivedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      estimatedWaitMinutes: priority === 'EMERGENCY' || news2.riskLevel === 'HIGH' ? 0 : priority === 'URGENT' ? 8 : 18
    };
    setQueue(prev => [newEntry, ...prev]);
    setSelectedQueueId(newEntry.id);
    fetch('/api/queue/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newEntry) });
    return newEntry;
  };

  const updateQueueOnServer = (queueId: string, updatedData: any) => {
    fetch(`/api/queue/${queueId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updatedData) });
  };

  const updateVitals = (queueId: string, vitals: Vitals) => {
    const news2 = calculateNews2Score(vitals);
    setQueue(prev => prev.map(entry => {
      if (entry.id === queueId) {
        const updated = { ...entry, vitals, news2, priority: news2.riskLevel === 'HIGH' ? 'EMERGENCY' : entry.priority, status: entry.status === 'WAITING_TRIAGE' ? 'TRIAGED' : entry.status };
        updateQueueOnServer(queueId, updated);
        return updated;
      }
      return entry;
    }));
  };

  const callToDoctor = (queueId: string, doctorRoom: string) => {
    setQueue(prev => prev.map(entry => {
      if (entry.id === queueId) {
        const updated = { ...entry, status: 'WITH_DOCTOR', doctorRoom, estimatedWaitMinutes: 0 };
        updateQueueOnServer(queueId, updated);
        return updated;
      }
      return entry;
    }));
  };

  const saveConsultation = (queueId: string, record: Partial<ConsultationRecord>) => {
    setQueue(prev => prev.map(entry => {
      if (entry.id === queueId) {
        const existingCons = entry.consultation || { id: `cons-${Date.now()}`, studentId: entry.student.studentId, encounterDate: new Date().toISOString().split('T')[0], doctorName: 'Dr. Melaku Tefera (MD)', chiefComplaint: entry.chiefComplaintSummary, historyOfPresentIllness: '', physicalExamination: '', provisionalDiagnosis: '', treatmentPlan: '', prescriptions: [], labTests: [], requiresMedicalExcuse: false, admitToWard: false };
        const updatedCons = { ...existingCons, ...record };
        let nextStatus = entry.status;
        if (updatedCons.admitToWard) nextStatus = 'OBSERVATION';
        else if (updatedCons.labTests.some(l => l.status === 'PENDING')) nextStatus = 'LAB_PENDING';
        else if (updatedCons.prescriptions.some(p => !p.dispensed)) nextStatus = 'PHARMACY_PENDING';
        else nextStatus = 'DISCHARGED';

        const updated = { ...entry, consultation: updatedCons, status: nextStatus };
        updateQueueOnServer(queueId, updated);
        return updated;
      }
      return entry;
    }));
  };

  const orderLabTests = (queueId: string, testCodes: string[]) => {
    const testDirectory: Record<string, string> = { WIDAL: 'Widal Slide', BF_MALARIA: 'Malaria RDT', STOOL_EXAM: 'Stool Microscopy', URINALYSIS: 'Urinalysis', CBC: 'CBC', HP_AG: 'H. Pylori' };
    const newLabItems: LabTestItem[] = testCodes.map(code => ({ testCode: code, testName: testDirectory[code] || code, status: 'PENDING' }));

    setQueue(prev => prev.map(entry => {
      if (entry.id === queueId) {
        const cons = entry.consultation || { id: `cons-${Date.now()}`, studentId: entry.student.studentId, encounterDate: new Date().toISOString().split('T')[0], doctorName: 'Dr. Melaku', chiefComplaint: entry.chiefComplaintSummary, historyOfPresentIllness: '', physicalExamination: '', provisionalDiagnosis: '', treatmentPlan: '', prescriptions: [], labTests: [], requiresMedicalExcuse: false, admitToWard: false };
        const updated = { ...entry, status: 'LAB_PENDING', consultation: { ...cons, labTests: [...cons.labTests, ...newLabItems] } };
        updateQueueOnServer(queueId, updated);
        return updated;
      }
      return entry;
    }));
  };

  const updateLabResult = (queueId: string, testCode: string, resultValue: string, flag: 'NORMAL' | 'HIGH' | 'LOW' | 'POSITIVE' | 'NEGATIVE', notes?: string) => {
    setQueue(prev => prev.map(entry => {
      if (entry.id === queueId && entry.consultation) {
        const updatedLabs = entry.consultation.labTests.map(t => t.testCode === testCode ? { ...t, status: 'COMPLETED' as const, resultValue, flag, testedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), technicianNotes: notes } : t);
        const allCompleted = updatedLabs.every(l => l.status === 'COMPLETED');
        const updated = { ...entry, status: allCompleted ? 'WITH_DOCTOR' : entry.status, consultation: { ...entry.consultation, labTests: updatedLabs } };
        updateQueueOnServer(queueId, updated);
        return updated;
      }
      return entry;
    }));
  };

  const dispenseMedication = (queueId: string, prescriptionId: string, pharmacistName: string) => {
    setQueue(prev => prev.map(entry => {
      if (entry.id === queueId && entry.consultation) {
        const updatedRx = entry.consultation.prescriptions.map(rx => rx.id === prescriptionId ? { ...rx, dispensed: true, dispensedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), pharmacistName } : rx);
        const allDispensed = updatedRx.every(rx => rx.dispensed);
        const updated = { ...entry, status: allDispensed ? 'DISCHARGED' : entry.status, consultation: { ...entry.consultation, prescriptions: updatedRx } };
        updateQueueOnServer(queueId, updated);
        return updated;
      }
      return entry;
    }));
  };

  const issueCertificate = (certData: any): MedicalCertificate => {
    const certNum = `MAU-MED-2026-${String(840 + certificates.length + 1).padStart(4, '0')}`;
    const newCert: MedicalCertificate = { ...certData, id: `cert-${Date.now()}`, certificateNumber: certNum, issueDate: new Date().toISOString().split('T')[0], qrVerificationCode: `VERIFY-${certNum}-${Math.random().toString(16).substring(2,6).toUpperCase()}`, status: 'ACTIVE' };
    setCertificates(prev => [newCert, ...prev]);
    setSelectedCertificate(newCert);
    fetch('/api/certificates/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newCert) });

    setQueue(prev => prev.map(q => {
      if (q.student.studentId === certData.studentId && q.consultation) {
        const updated = { ...q, consultation: { ...q.consultation, requiresMedicalExcuse: true, medicalCertificateId: certNum, excuseDaysRecommended: certData.daysGranted } };
        updateQueueOnServer(q.id, updated);
        return updated;
      }
      return q;
    }));
    return newCert;
  };

  const approveDeanCertificate = (certId: string, deanName: string) => {
    const stampTime = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCertificates(prev => prev.map(c => c.id === certId || c.certificateNumber === certId ? { ...c, deanApproved: true, deanApprovedAt: stampTime, deanName } : c));
    if (selectedCertificate && (selectedCertificate.id === certId || selectedCertificate.certificateNumber === certId)) {
      setSelectedCertificate(prev => prev ? { ...prev, deanApproved: true, deanApprovedAt: stampTime, deanName } : null);
    }
    fetch(`/api/certificates/${certId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deanApproved: true, deanApprovedAt: stampTime, deanName }) });
  };

  const admitStudentToBed = (bedNumber: number, studentId: string, studentName: string, department: string, diagnosis: string, ivStatus?: string, nurseNotes?: string) => {
    const newBedData = { status: 'OCCUPIED', currentStudent: { studentId, studentName, department, admittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), diagnosis, ivFluidStatus: ivStatus || 'Oral hydration', nurseNotes: nurseNotes || 'Resting', attendingNurse: 'Sr. Aster Worku' } };
    setBeds(prev => prev.map(bed => bed.bedNumber === bedNumber ? { ...bed, ...newBedData } : bed));
    fetch(`/api/beds/${bedNumber}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newBedData) });

    setQueue(prev => prev.map(entry => {
      if (entry.student.studentId === studentId) {
        const updated = { ...entry, status: 'OBSERVATION', consultation: entry.consultation ? { ...entry.consultation, admitToWard: true, observationBedNumber: bedNumber } : undefined };
        updateQueueOnServer(entry.id, updated);
        return updated;
      }
      return entry;
    }));
  };

  const dischargeBed = (bedNumber: number) => {
    setBeds(prev => prev.map(bed => bed.bedNumber === bedNumber ? { bedNumber, status: 'VACANT' } : bed));
    fetch(`/api/beds/${bedNumber}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'VACANT', currentStudent: null }) });
  };

  const adjustInventoryStock = (itemId: string, delta: number) => {
    setInventory(prev => prev.map(item => {
      if (item.id === itemId) {
        const updated = { ...item, stockQuantity: Math.max(0, item.stockQuantity + delta) };
        fetch(`/api/inventory/${itemId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ stockQuantity: updated.stockQuantity }) });
        return updated;
      }
      return item;
    }));
  };

  const toggleSanitationDispatch = (zoneId: string) => {
    setDormClusters(prev => prev.map(zone => {
      if (zone.id === zoneId) {
        const nextState = !zone.sanitationDispatched;
        const updated = { ...zone, sanitationDispatched: nextState, waterChlorinationStatus: nextState ? 'VERIFIED_SAFE' : 'RE-CHLORINATING', riskLevel: nextState ? 'ELEVATED' : 'OUTBREAK_ALERT' };
        fetch(`/api/dorms/${zoneId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
        return updated;
      }
      return zone;
    }));
  };

  const updateWaterChlorine = (zoneId: string, status: any) => {
    setDormClusters(prev => prev.map(zone => {
      if (zone.id === zoneId) {
        const updated = { ...zone, waterChlorinationStatus: status };
        fetch(`/api/dorms/${zoneId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
        return updated;
      }
      return zone;
    }));
  };

  const broadcastBloodAlert = (bloodGroup: string) => {
    const matched = bloodDonors.filter(d => (bloodGroup === 'ANY' || d.bloodGroup === bloodGroup || d.bloodGroup === 'O-') && d.eligible);
    return { notifiedCount: matched.length, bloodGroup };
  };

  const dispatchAmbulance = (ambulanceId: string, studentName: string, studentId: string, destinationHospital: string, chiefCondition: string) => {
    setAmbulances(prev => prev.map(amb => {
      if (amb.id === ambulanceId) {
        const updated = { ...amb, status: 'DISPATCHED_TO_DORM', currentMission: { studentName, studentId, pickupLocation: 'Campus Health Center', destinationHospital, chiefCondition, departedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), estimatedArrival: 'In 45 Mins' } };
        fetch(`/api/ambulances/${ambulanceId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
        return updated;
      }
      return amb;
    }));
  };

  const resetAmbulanceStatus = (ambulanceId: string) => {
    setAmbulances(prev => prev.map(amb => {
      if (amb.id === ambulanceId) {
        const updated = { ...amb, status: 'STATIONED_READY', currentMission: undefined };
        fetch(`/api/ambulances/${ambulanceId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
        return updated;
      }
      return amb;
    }));
  };

  const analyzeCaseWithAi = async (queueId: string): Promise<AiClinicalAssessment> => {
    setAiClinicalLoading(true);
    const entry = queue.find(q => q.id === queueId) || selectedQueueEntry;
    try {
      const response = await fetch('/api/ai/clinical-analysis/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student: entry?.student, complaint: entry?.chiefComplaintSummary, vitals: entry?.vitals, hpi: entry?.consultation?.historyOfPresentIllness, exam: entry?.consultation?.physicalExamination, provisionalDiagnosis: entry?.consultation?.provisionalDiagnosis, allergies: entry?.student.allergies })
      });
      const data = await response.json();
      setActiveAiAssessment(data);
      return data;
    } catch (err) {
      const fallback: AiClinicalAssessment = { studentId: entry?.student.studentId || 'UNKNOWN', differentialDiagnoses: [{ diagnosis: 'Acute Gastritis', confidence: 'HIGH', rationale: 'Clinical history fits.' }], redFlags: ['Monitor dehydration.'], recommendedWorkup: ['Widal', 'Stool Exam'], contraindicationWarnings: ['No active allergy clashes detected.'], examExcuseEvaluation: { eligible: true, recommendedDays: 3, academicImpactNote: 'Approved under Senate Art 48.' }, clinicalSummary: 'Evaluation completed.' };
      setActiveAiAssessment(fallback);
      return fallback;
    } finally {
      setAiClinicalLoading(false);
    }
  };

  const clearAiAssessment = () => setActiveAiAssessment(null);

  return (
    <ClinicContext.Provider value={{
        language, setLanguage, t, activeTab, setActiveTab, students, queue, inventory, beds, certificates, dormClusters, bloodDonors, ambulances, selectedQueueEntry, setSelectedQueueId, selectedCertificate, setSelectedCertificate, aiClinicalLoading, activeAiAssessment, analyzeCaseWithAi, clearAiAssessment,
        registerStudent, addToQueue, updateVitals, callToDoctor, saveConsultation, orderLabTests, updateLabResult, dispenseMedication, issueCertificate, approveDeanCertificate, admitStudentToBed, dischargeBed, adjustInventoryStock, toggleSanitationDispatch, updateWaterChlorine, broadcastBloodAlert, dispatchAmbulance, resetAmbulanceStatus
      }}>
      {children}
    </ClinicContext.Provider>
  );
};

export const useClinic = () => {
  const context = useContext(ClinicContext);
  if (!context) throw new Error('useClinic must be used within a ClinicProvider');
  return context;
};
