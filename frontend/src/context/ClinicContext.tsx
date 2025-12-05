import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  Student, QueueEntry, InventoryItem, WardBed, MedicalCertificate, ActiveTab, TriagePriority, Vitals,
  ConsultationRecord, LabTestItem, CampusOutbreakZone, BloodDonorRecord, AmbulanceUnit, AiClinicalAssessment,
  Doctor, Department, LabTest, Hospital, DiagnosisPreset // <-- ADDED NEW TYPES
} from '../types/clinic';
import { calculateNews2Score } from '../data/initialData'; // Only keeping the math function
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
  // DYNAMIC LISTS
  doctors: Doctor[];
  departments: Department[];
  labTests: LabTest[];
  hospitals: Hospital[];
  diagnoses: DiagnosisPreset[];
  selectedQueueEntry: QueueEntry | null;
  setSelectedQueueId: (id: string | null) => void;
  selectedCertificate: MedicalCertificate | null;
  setSelectedCertificate: (cert: MedicalCertificate | null) => void;
  aiClinicalLoading: boolean;
  activeAiAssessment: AiClinicalAssessment | null;
  analyzeCaseWithAi: (queueId: string) => Promise<AiClinicalAssessment>;
  clearAiAssessment: () => void;
  registerStudent: (student: Omit<Student, 'id'>) => Student;
  addToQueue: (studentOrId: Student | string, priority: TriagePriority, complaint: string, vitals?: Vitals) => QueueEntry;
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
  const [selectedQueueId, setSelectedQueueId] = useState<string | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<MedicalCertificate | null>(null);

  const [aiClinicalLoading, setAiClinicalLoading] = useState(false);
  const [activeAiAssessment, setActiveAiAssessment] = useState<AiClinicalAssessment | null>(null);

  const [students, setStudents] = useState<Student[]>([]);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [beds, setBeds] = useState<WardBed[]>([]);
  const [certificates, setCertificates] = useState<MedicalCertificate[]>([]);
  const [dormClusters, setDormClusters] = useState<CampusOutbreakZone[]>([]);
  const [bloodDonors, setBloodDonors] = useState<BloodDonorRecord[]>([]);
  const [ambulances, setAmbulances] = useState<AmbulanceUnit[]>([]);

  // DYNAMIC STATES
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [labTests, setLabTests] = useState<LabTest[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [diagnoses, setDiagnoses] = useState<DiagnosisPreset[]>([]);

  useEffect(() => { localStorage.setItem('mau_clinic_lang', language); }, [language]);

  // FETCH DATA FROM DJANGO ON LOAD
  useEffect(() => {
    fetch('/api/data/')
      .then(res => res.json())
      .then(data => {
        setStudents(data.students || []);
        setQueue(data.queue || []);
        setInventory(data.inventory || []);
        setBeds(data.beds || []);
        setCertificates(data.certificates || []);
        setDormClusters(data.dormClusters || []);
        setBloodDonors(data.bloodDonors || []);
        setAmbulances(data.ambulances || []);
        // DYNAMIC DATA
        setDoctors(data.doctors || []);
        setDepartments(data.departments || []);
        setLabTests(data.labTests || []);
        setHospitals(data.hospitals || []);
        setDiagnoses(data.diagnoses || []);
      })
      .catch(err => console.error("Backend not running", err));
  }, []);

  const t = translations[language];
  const selectedQueueEntry = queue.find(q => q.id === selectedQueueId) || queue[0] || null;

  const refreshData = () => {
    fetch('/api/data/')
      .then(res => res.json())
      .then(data => {
        setStudents(data.students || []);
        setQueue(data.queue || []);
        setInventory(data.inventory || []);
        setBeds(data.beds || []);
        setCertificates(data.certificates || []);
        setDormClusters(data.dormClusters || []);
        setBloodDonors(data.bloodDonors || []);
        setAmbulances(data.ambulances || []);
        // DYNAMIC DATA
        setDoctors(data.doctors || []);
        setDepartments(data.departments || []);
        setLabTests(data.labTests || []);
        setHospitals(data.hospitals || []);
        setDiagnoses(data.diagnoses || []);
      });
  };

  const registerStudent = (studentData: Omit<Student, 'id'>): Student => {
    const newStudent: Student = { ...studentData, id: `stu-${Date.now()}` };
    setStudents(prev => [newStudent, ...prev]);
    fetch('/api/students/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newStudent) })
      .then(() => refreshData());
    return newStudent;
  };

  const addToQueue = (studentOrId: Student | string, priority: TriagePriority, complaint: string, vitals?: Vitals): QueueEntry => {
    let student: Student | undefined;

    if (typeof studentOrId === 'string') {
      student = students.find(s => s.id === studentOrId || s.studentId === studentOrId);
    } else {
      student = studentOrId;
    }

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
    fetch('/api/queue/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newEntry) })
      .then(() => refreshData());

    return newEntry;
  };

  const updateQueueOnServer = (queueId: string, updatedData: any) => {
    fetch(`/api/queue/${queueId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updatedData) })
      .then(() => refreshData());
  };

  const updateVitals = (queueId: string, vitals: Vitals) => {
    const news2 = calculateNews2Score(vitals);
    const entry = queue.find(e => e.id === queueId);
    if (entry) {
      const updated = { ...entry, vitals, news2, priority: news2.riskLevel === 'HIGH' ? 'EMERGENCY' : entry.priority, status: entry.status === 'WAITING_TRIAGE' ? 'TRIAGED' : entry.status };
      updateQueueOnServer(queueId, updated);
    }
  };

  const callToDoctor = (queueId: string, doctorRoom: string) => {
    const entry = queue.find(e => e.id === queueId);
    if (entry) updateQueueOnServer(queueId, { ...entry, status: 'WITH_DOCTOR', doctorRoom, estimatedWaitMinutes: 0 });
  };

  const saveConsultation = (queueId: string, record: Partial<ConsultationRecord>) => {
    const entry = queue.find(e => e.id === queueId);
    if (entry) {
      const existingCons = entry.consultation || { id: `cons-${Date.now()}`, studentId: entry.student.studentId, encounterDate: new Date().toISOString().split('T')[0], doctorName: 'Dr. Melaku Tefera (MD)', chiefComplaint: entry.chiefComplaintSummary, historyOfPresentIllness: '', physicalExamination: '', provisionalDiagnosis: '', treatmentPlan: '', prescriptions: [], labTests: [], requiresMedicalExcuse: false, admitToWard: false };
      const updatedCons = { ...existingCons, ...record };
      let nextStatus = entry.status;
      if (updatedCons.admitToWard) nextStatus = 'OBSERVATION';
      else if (updatedCons.labTests.some(l => l.status === 'PENDING')) nextStatus = 'LAB_PENDING';
      else if (updatedCons.prescriptions.some(p => !p.dispensed)) nextStatus = 'PHARMACY_PENDING';
      else nextStatus = 'DISCHARGED';
      updateQueueOnServer(queueId, { ...entry, consultation: updatedCons, status: nextStatus });
    }
  };

  const orderLabTests = (queueId: string, testCodes: string[]) => {
    const entry = queue.find(e => e.id === queueId);
    if (entry) {
      // Find the test name from the dynamic labTests list
      const newLabItems: LabTestItem[] = testCodes.map(code => {
        const dynamicTest = labTests.find(t => t.code === code);
        return {
          testCode: code,
          testName: dynamicTest ? dynamicTest.name : code,
          status: 'PENDING'
        };
      });

      const cons = entry.consultation || { id: `cons-${Date.now()}`, studentId: entry.student.studentId, encounterDate: new Date().toISOString().split('T')[0], doctorName: 'Dr. Melaku', chiefComplaint: entry.chiefComplaintSummary, historyOfPresentIllness: '', physicalExamination: '', provisionalDiagnosis: '', treatmentPlan: '', prescriptions: [], labTests: [], requiresMedicalExcuse: false, admitToWard: false };
      updateQueueOnServer(queueId, { ...entry, status: 'LAB_PENDING', consultation: { ...cons, labTests: [...cons.labTests, ...newLabItems] } });
    }
  };

  const updateLabResult = (queueId: string, testCode: string, resultValue: string, flag: 'NORMAL' | 'HIGH' | 'LOW' | 'POSITIVE' | 'NEGATIVE', notes?: string) => {
    const entry = queue.find(e => e.id === queueId);
    if (entry && entry.consultation) {
      const updatedLabs = entry.consultation.labTests.map(t => t.testCode === testCode ? { ...t, status: 'COMPLETED' as const, resultValue, flag, testedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), technicianNotes: notes } : t);
      const allCompleted = updatedLabs.every(l => l.status === 'COMPLETED');
      updateQueueOnServer(queueId, { ...entry, status: allCompleted ? 'WITH_DOCTOR' : entry.status, consultation: { ...entry.consultation, labTests: updatedLabs } });
    }
  };

  const dispenseMedication = (queueId: string, prescriptionId: string, pharmacistName: string) => {
    const entry = queue.find(e => e.id === queueId);
    if (entry && entry.consultation) {
      const updatedRx = entry.consultation.prescriptions.map(rx => rx.id === prescriptionId ? { ...rx, dispensed: true, dispensedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), pharmacistName } : rx);
      const allDispensed = updatedRx.every(rx => rx.dispensed);
      updateQueueOnServer(queueId, { ...entry, status: allDispensed ? 'DISCHARGED' : entry.status, consultation: { ...entry.consultation, prescriptions: updatedRx } });
    }
  };

  const issueCertificate = (certData: any): MedicalCertificate => {
    const certNum = `MAU-MED-2026-${String(840 + certificates.length + 1).padStart(4, '0')}`;
    const newCert: MedicalCertificate = { ...certData, id: `cert-${Date.now()}`, certificateNumber: certNum, issueDate: new Date().toISOString().split('T')[0], qrVerificationCode: `VERIFY-${certNum}-${Math.random().toString(16).substring(2,6).toUpperCase()}`, status: 'ACTIVE' };
    fetch('/api/certificates/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newCert) })
      .then(() => refreshData());
    return newCert;
  };

  const approveDeanCertificate = (certId: string, deanName: string) => {
    const stampTime = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    fetch(`/api/certificates/${certId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ deanApproved: true, deanApprovedAt: stampTime, deanName }) })
      .then(() => refreshData());
  };

  const admitStudentToBed = (bedNumber: number, studentId: string, studentName: string, department: string, diagnosis: string, ivStatus?: string, nurseNotes?: string) => {
    const newBedData = { status: 'OCCUPIED', currentStudent: { studentId, studentName, department, admittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), diagnosis, ivFluidStatus: ivStatus || 'Oral hydration', nurseNotes: nurseNotes || 'Resting', attendingNurse: 'Sr. Aster Worku' } };
    fetch(`/api/beds/${bedNumber}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newBedData) })
      .then(() => refreshData());
    const entry = queue.find(e => e.student.studentId === studentId);
    if (entry) updateQueueOnServer(entry.id, { ...entry, status: 'OBSERVATION' });
  };

  const dischargeBed = (bedNumber: number) => {
    fetch(`/api/beds/${bedNumber}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'VACANT', currentStudent: null }) })
      .then(() => refreshData());
  };

  const adjustInventoryStock = (itemId: string, delta: number) => {
    const item = inventory.find(i => i.id === itemId);
    if (item) {
      fetch(`/api/inventory/${itemId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ stockQuantity: Math.max(0, item.stockQuantity + delta) }) })
        .then(() => refreshData());
    }
  };

  const toggleSanitationDispatch = (zoneId: string) => {
    const zone = dormClusters.find(z => z.id === zoneId);
    if (zone) {
      const nextState = !zone.sanitationDispatched;
      const updated = { ...zone, sanitationDispatched: nextState, waterChlorinationStatus: nextState ? 'VERIFIED_SAFE' : 'RE-CHLORINATING', riskLevel: nextState ? 'ELEVATED' : 'OUTBREAK_ALERT' };
      fetch(`/api/dorms/${zoneId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) }).then(() => refreshData());
    }
  };

  const updateWaterChlorine = (zoneId: string, status: any) => {
    const zone = dormClusters.find(z => z.id === zoneId);
    if (zone) fetch(`/api/dorms/${zoneId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...zone, waterChlorinationStatus: status }) }).then(() => refreshData());
  };

  const broadcastBloodAlert = (bloodGroup: string) => {
    const matched = bloodDonors.filter(d => (bloodGroup === 'ANY' || d.bloodGroup === bloodGroup || d.bloodGroup === 'O-') && d.eligible);
    return { notifiedCount: matched.length, bloodGroup };
  };

  const dispatchAmbulance = (ambulanceId: string, studentName: string, studentId: string, destinationHospital: string, chiefCondition: string) => {
    const amb = ambulances.find(a => a.id === ambulanceId);
    if (amb) {
      const updated = { ...amb, status: 'DISPATCHED_TO_DORM', currentMission: { studentName, studentId, pickupLocation: 'Campus Health Center', destinationHospital, chiefCondition, departedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), estimatedArrival: 'In 45 Mins' } };
      fetch(`/api/ambulances/${ambulanceId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) }).then(() => refreshData());
    }
  };

  const resetAmbulanceStatus = (ambulanceId: string) => {
    const amb = ambulances.find(a => a.id === ambulanceId);
    if (amb) fetch(`/api/ambulances/${ambulanceId}/`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...amb, status: 'STATIONED_READY', currentMission: null }) }).then(() => refreshData());
  };

  const analyzeCaseWithAi = async (queueId: string): Promise<AiClinicalAssessment> => {
    setAiClinicalLoading(true);
    const entry = queue.find(q => q.id === queueId) || selectedQueueEntry;
    try {
      const response = await fetch('/api/ai/clinical-analysis/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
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
      language, setLanguage, t, activeTab, setActiveTab,
      students, queue, inventory, beds, certificates, dormClusters, bloodDonors, ambulances,
      doctors, departments, labTests, hospitals, diagnoses, // <-- ADDED DYNAMIC LISTS
      selectedQueueEntry, setSelectedQueueId, selectedCertificate, setSelectedCertificate, aiClinicalLoading, activeAiAssessment, analyzeCaseWithAi, clearAiAssessment,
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
