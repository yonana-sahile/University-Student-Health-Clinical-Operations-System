import React, { useState, useEffect } from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  Stethoscope,
  FlaskConical,
  Pill,
  FileCheck2,
  Bed,
  Ambulance,
  CheckCircle2,
  Plus,
  Trash2,
  HeartPulse,
  ShieldAlert,
  Sparkles,
  Activity
} from 'lucide-react';
import type { PrescriptionItem, LabTestItem } from '../types/clinic';
import { SmartClinicalAiModal } from './SmartClinicalAiModal';

interface DoctorConsultationViewProps {
  onOpenExcuseModal: (studentId?: string) => void;
}

export const DoctorConsultationView: React.FC<DoctorConsultationViewProps> = ({ onOpenExcuseModal }) => {
  const {
    t,
    language,
    queue,
    selectedQueueEntry,
    setSelectedQueueId,
    saveConsultation,
    orderLabTests,
    admitStudentToBed,
    beds,
    inventory,
    doctors, // <-- ADDED DYNAMIC DOCTORS
    setActiveTab,
    analyzeCaseWithAi,
    aiClinicalLoading
  } = useClinic();

  const currentEntry = selectedQueueEntry || queue[0];

  // Consultation local form states
  const [complaint, setComplaint] = useState(currentEntry?.chiefComplaintSummary || '');
  const [hpi, setHpi] = useState(currentEntry?.consultation?.historyOfPresentIllness || '');
  const [exam, setExam] = useState(currentEntry?.consultation?.physicalExamination || '');
  const [diagnosis, setDiagnosis] = useState(currentEntry?.consultation?.provisionalDiagnosis || '');
  const [plan, setPlan] = useState(currentEntry?.consultation?.treatmentPlan || '');

  // DYNAMIC DOCTOR SELECTION STATE
  const [selectedDoctor, setSelectedDoctor] = useState(currentEntry?.consultation?.doctorName || '');

  // Set default doctor when the list loads
  useEffect(() => {
    if (doctors.length > 0 && !selectedDoctor) {
      setSelectedDoctor(`${doctors[0].name} (${doctors[0].title})`);
    }
  }, [doctors, selectedDoctor]);

  // Prescription builder state
  const [rxDrug, setRxDrug] = useState(inventory[0]?.name || 'Amoxicillin 500mg');
  const [rxDosage, setRxDosage] = useState('500mg');
  const [rxFreq, setRxFreq] = useState('PO TID (3 times daily after meal)');
  const [rxDuration, setRxDuration] = useState('5 Days');
  const [rxInstruction, setRxInstruction] = useState('Take with full glass of water.');

  // Lab order checkboxes
  const [selectedLabs, setSelectedLabs] = useState<string[]>([]);

  // Bed admission state
  const [selectedBedToAdmit, setSelectedBedToAdmit] = useState<number>(3);
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [referralHospital, setReferralHospital] = useState('Dessie Comprehensive Specialized Hospital');
  const [referralReason, setReferralReason] = useState('Requires emergency ultrasound & surgical evaluation.');

  // AI Modal state
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  if (!currentEntry) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
        <Stethoscope className="mx-auto w-12 h-12 text-slate-300" />
        <h3 className="mt-3 text-base font-bold text-slate-900">
          {language === 'am' ? 'ምንም ተማሪ አልተመረጠም' : 'No Student in Queue'}
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          {language === 'am' ? 'እባክዎ ከሰልፉ ውስጥ ተማሪ ይምረጡ' : 'Select a student from the triage queue.'}
        </p>
      </div>
    );
  }

  const existingRx: PrescriptionItem[] = currentEntry.consultation?.prescriptions || [];
  const existingLabs: LabTestItem[] = currentEntry.consultation?.labTests || [];

  // Real-time Drug-Allergy Conflict Detection
  const studentAllergies = currentEntry.student.allergies || [];
  const isPenicillinConflict =
    studentAllergies.some(a => a.toLowerCase().includes('penicillin')) &&
    (rxDrug.toLowerCase().includes('amoxicillin') || rxDrug.toLowerCase().includes('penicillin') || rxDrug.toLowerCase().includes('augmentin'));

  const isAspirinNsaidConflict =
    studentAllergies.some(a => a.toLowerCase().includes('aspirin') || a.toLowerCase().includes('nsaid')) &&
    (rxDrug.toLowerCase().includes('ibuprofen') || rxDrug.toLowerCase().includes('aspirin') || rxDrug.toLowerCase().includes('diclofenac'));

  const isSulfaConflict =
    studentAllergies.some(a => a.toLowerCase().includes('sulfa')) &&
    (rxDrug.toLowerCase().includes('cotrimoxazole') || rxDrug.toLowerCase().includes('bactrim'));

  const hasAllergyConflict = isPenicillinConflict || isAspirinNsaidConflict || isSulfaConflict;

  const handleAddPrescription = () => {
    const newRxItem: PrescriptionItem = {
      id: `rx-${Date.now()}`,
      medicationName: rxDrug,
      dosage: rxDosage,
      frequency: rxFreq,
      duration: rxDuration,
      instructions: rxInstruction,
      dispensed: false
    };

    saveConsultation(currentEntry.id, {
      chiefComplaint: complaint || currentEntry.chiefComplaintSummary,
      historyOfPresentIllness: hpi,
      physicalExamination: exam,
      provisionalDiagnosis: diagnosis,
      treatmentPlan: plan,
      doctorName: selectedDoctor, // <-- SAVE SELECTED DOCTOR
      prescriptions: [...existingRx, newRxItem]
    });
  };

  const handleRemovePrescription = (rxId: string) => {
    saveConsultation(currentEntry.id, {
      doctorName: selectedDoctor, // <-- SAVE SELECTED DOCTOR
      prescriptions: existingRx.filter(rx => rx.id !== rxId)
    });
  };

  const handleSaveNotes = () => {
    saveConsultation(currentEntry.id, {
      chiefComplaint: complaint || currentEntry.chiefComplaintSummary,
      historyOfPresentIllness: hpi,
      physicalExamination: exam,
      provisionalDiagnosis: diagnosis,
      treatmentPlan: plan,
      doctorName: selectedDoctor // <-- SAVE SELECTED DOCTOR
    });
  };

  const handleSendLabOrder = () => {
    if (selectedLabs.length === 0) return;
    orderLabTests(currentEntry.id, selectedLabs);
    setSelectedLabs([]);
  };

  const handleTriggerAiAnalysis = async () => {
    setIsAiModalOpen(true);
    await analyzeCaseWithAi(currentEntry.id);
  };

  const handleAdmitBedConfirm = () => {
    admitStudentToBed(
      selectedBedToAdmit,
      currentEntry.student.studentId,
      currentEntry.student.fullName,
      currentEntry.student.department,
      diagnosis || currentEntry.chiefComplaintSummary,
      'Normal Saline IV drip & vitals monitoring',
      'Admitted to student infirmary observation.'
    );
    setShowAdmitModal(false);
  };

  const handleConfirmReferral = () => {
    saveConsultation(currentEntry.id, {
      doctorName: selectedDoctor, // <-- SAVE SELECTED DOCTOR
      referredToHospital: true,
      referralDetails: {
        hospitalName: referralHospital,
        reason: referralReason,
        transportMode: 'MAU Campus Ambulance Dispatch',
        accompaniedBy: 'Clinical Nurse on duty'
      }
    });
    setShowReferralModal(false);
  };

  const quickDiagnoses = [
    { en: 'Acute Gastritis / Peptic Ulcer Disease', am: 'አጣዳፊ የጨጓራ ህመም' },
    { en: 'Acute Enteric (Typhoid) Fever', am: 'ታይፎይድ ትኩሳት' },
    { en: 'Upper Respiratory Infection / Tonsillitis', am: 'የጉሮሮ ኢንፌክሽን' },
    { en: 'Amoebic Dysentery / Enteritis', am: 'የአሜባ / የሆድ ቁርጠት' },
    { en: 'Primary Severe Dysmenorrhea', am: 'የወር አበባ ህመም' },
    { en: 'Ankle Sprain / Soft Tissue Trauma', am: 'የስፖርት መወለም' },
  ];

  return (
    <div className="space-y-6">
      {/* Student Switcher Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
          {language === 'am' ? 'የሰልፍ ተማሪዎች:' : 'Queue Students:'}
        </span>
        {queue.slice(0, 8).map(q => {
          const isSelected = q.id === currentEntry.id;
          return (
            <button
              key={q.id}
              onClick={() => {
                setSelectedQueueId(q.id);
                setComplaint(q.chiefComplaintSummary);
                setHpi(q.consultation?.historyOfPresentIllness || '');
                setExam(q.consultation?.physicalExamination || '');
                setDiagnosis(q.consultation?.provisionalDiagnosis || '');
                setPlan(q.consultation?.treatmentPlan || '');
                setSelectedDoctor(q.consultation?.doctorName || (doctors[0] ? `${doctors[0].name} (${doctors[0].title})` : ''));
              }}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                isSelected
                  ? 'border-teal-700 bg-teal-50 text-teal-900 font-bold shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="font-mono text-[11px] text-teal-700">{q.ticketNumber}</span>
              <span>{q.student.fullName.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Student Demographics & Clinical Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Student Header & Vitals Snapshot */}
        <div className="space-y-6 lg:col-span-4">
          {/* Student Profile Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
                  {currentEntry.ticketNumber}
                </span>
                <h2 className="mt-2 text-lg font-bold text-slate-900">
                  {language === 'am' && currentEntry.student.fullNameAmharic ? currentEntry.student.fullNameAmharic : currentEntry.student.fullName}
                </h2>
                <p className="text-xs font-mono text-slate-500">
                  {currentEntry.student.studentId}
                </p>
              </div>

              <div className="flex flex-col items-end">
                <span className="text-xs font-semibold text-slate-700">
                  {currentEntry.student.department}
                </span>
                <span className="text-[11px] text-slate-500">
                  Year {currentEntry.student.yearOfStudy} · {currentEntry.student.dormBlock}
                </span>
              </div>
            </div>

            {/* Demographics Details */}
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs border-t border-slate-100 pt-3">
              <div>
                <span className="text-slate-400">Gender: </span>
                <span className="font-semibold text-slate-700">{currentEntry.student.gender === 'M' ? 'Male' : 'Female'}, Age {currentEntry.student.age}</span>
              </div>
              <div>
                <span className="text-slate-400">Blood Group: </span>
                <span className="font-semibold text-slate-700">{currentEntry.student.bloodGroup}</span>
              </div>
              <div>
                <span className="text-slate-400">Phone: </span>
                <span className="font-semibold text-slate-700">{currentEntry.student.phone}</span>
              </div>
              <div>
                <span className="text-slate-400">Next of Kin: </span>
                <span className="font-semibold text-slate-700">{currentEntry.student.emergencyContact}</span>
              </div>
            </div>

            {/* Allergies Alert */}
            {currentEntry.student.allergies.length > 0 && currentEntry.student.allergies[0] !== 'None' && (
              <div className="mt-3 flex items-center gap-1.5 rounded bg-rose-50 border border-rose-100 px-2.5 py-1.5 text-xs text-rose-800 font-semibold">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>Allergies: {currentEntry.student.allergies.join(', ')}</span>
              </div>
            )}
          </div>

          {/* Vitals Summary & NEWS2 Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <HeartPulse className="w-3.5 h-3.5 text-teal-700" />
                <span>{language === 'am' ? 'የቅርብ ምልክቶችና አጣዳፊነት' : 'Recorded Vitals & NEWS2'}</span>
              </h3>
              <span className="text-[11px] font-mono text-slate-400">
                {currentEntry.vitals?.recordedAt || 'Recent'}
              </span>
            </div>

            {currentEntry.vitals ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg bg-slate-50 p-2.5">
                    <div className="text-[11px] text-slate-500">Blood Pressure</div>
                    <div className="text-sm font-mono font-bold text-slate-900 tabular-nums">
                      {currentEntry.vitals.bpSystolic}/{currentEntry.vitals.bpDiastolic} <span className="text-[10px] font-normal text-slate-400">mmHg</span>
                    </div>
                  </div>

                  <div className={`rounded-lg p-2.5 ${currentEntry.vitals.temperature >= 38.0 ? 'bg-rose-50 text-rose-900' : 'bg-slate-50'}`}>
                    <div className="text-[11px] text-slate-500">Body Temperature</div>
                    <div className="text-sm font-mono font-bold tabular-nums">
                      {currentEntry.vitals.temperature} °C
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-50 p-2.5">
                    <div className="text-[11px] text-slate-500">Pulse / Heart Rate</div>
                    <div className="text-sm font-mono font-bold text-slate-900 tabular-nums">
                      {currentEntry.vitals.pulseRate} <span className="text-[10px] font-normal text-slate-400">bpm</span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-50 p-2.5">
                    <div className="text-[11px] text-slate-500">Oxygen Saturation</div>
                    <div className="text-sm font-mono font-bold text-slate-900 tabular-nums">
                      {currentEntry.vitals.spo2} %
                    </div>
                  </div>
                </div>

                {/* Calculated NEWS2 Alert Badge */}
                {currentEntry.news2 && (
                  <div className={`rounded-lg p-2.5 border text-xs ${
                    currentEntry.news2.riskLevel === 'HIGH' ? 'bg-rose-50 border-rose-200 text-rose-950' :
                    currentEntry.news2.riskLevel === 'MEDIUM' ? 'bg-amber-50 border-amber-200 text-amber-950' :
                    'bg-emerald-50 border-emerald-200 text-emerald-950'
                  }`}>
                    <div className="flex items-center justify-between font-bold text-xs">
                      <span className="flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5" />
                        <span>NEWS2 Acuity Index:</span>
                      </span>
                      <span className="font-mono">{currentEntry.news2.totalScore} ({currentEntry.news2.riskLevel})</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-tight">
                      {currentEntry.news2.recommendation}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                {language === 'am' ? 'ምልክቶች ገና አልተመዘገቡም' : 'No vitals logged yet.'}
              </p>
            )}
          </div>

          {/* Quick Doctor Action Triggers */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              {language === 'am' ? 'ፈጣን የህክምና ውሳኔዎች' : 'Clinical Directives'}
            </h3>

            {/* Smart Clinical AI Co-pilot Trigger Button */}
            <button
              onClick={handleTriggerAiAnalysis}
              className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md transition-colors cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-200" />
                <span>{language === 'am' ? 'AI ክሊኒካል ረዳት ክፈት' : 'AI Clinical Co-Pilot'}</span>
              </div>
              <span className="text-[10px] font-mono bg-teal-700 px-1.5 py-0.5 rounded">Smart</span>
            </button>

            <button
              onClick={() => onOpenExcuseModal(currentEntry.student.studentId)}
              className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-800 bg-emerald-50 hover:bg-emerald-100 rounded-md border border-emerald-200 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-emerald-700" />
                <span>{language === 'am' ? 'የፈተና ሕክምና ማስረጃ ጻፍ' : 'Issue Exam Excuse Certificate'}</span>
              </div>
              <span className="text-[11px] font-mono text-emerald-700">Senate 48</span>
            </button>

            <button
              onClick={() => setShowAdmitModal(true)}
              className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-800 bg-blue-50 hover:bg-blue-100 rounded-md border border-blue-200 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Bed className="w-4 h-4 text-blue-700" />
                <span>{language === 'am' ? 'የማቆያ አልጋ ላይ አስኝ' : 'Admit to Infirmary Ward'}</span>
              </div>
              <span className="text-[11px] font-mono text-blue-700">6 Beds</span>
            </button>

            <button
              onClick={() => setShowReferralModal(true)}
              className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-800 bg-rose-50 hover:bg-rose-100 rounded-md border border-rose-200 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Ambulance className="w-4 h-4 text-rose-700" />
                <span>{language === 'am' ? 'ሪፈር ወደ ሪፈራል ሆስፒታል' : 'Emergency Referral Slip'}</span>
              </div>
              <span className="text-[11px] font-mono text-rose-700">Hospital</span>
            </button>
          </div>
        </div>

        {/* Right Column: Clinical Encounter Form & Prescriptions & Lab */}
        <div className="space-y-6 lg:col-span-8">
          {/* Clinical SOAP Encounter */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {language === 'am' ? 'የሐኪም ምርመራ ቅጽ (Clinical Encounter)' : 'Clinical OPD Encounter'}
                </h3>
                {/* DYNAMIC DOCTOR SELECTION DROPDOWN */}
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-500">Attending Physician:</span>
                  <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="rounded border border-slate-200 px-2 py-1 text-xs font-semibold text-teal-900 bg-teal-50 focus:outline-none focus:border-teal-700 cursor-pointer"
                  >
                    {doctors.length === 0 && <option value="">Loading doctors...</option>}
                    {doctors.map(doc => (
                      <option key={doc.id} value={`${doc.name} (${doc.title})`}>
                        {doc.name} ({doc.title})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleSaveNotes}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md transition-colors cursor-pointer"
              >
                {language === 'am' ? 'ማስታወሻዎችን መዝግብ' : 'Save Clinical Notes'}
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {/* Chief Complaint */}
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  {language === 'am' ? 'ዋነኛ ህመም (Chief Complaint)' : 'Chief Complaint'}
                </label>
                <input
                  type="text"
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                  placeholder="e.g. Epigastric burning pain, high fever with chills..."
                />
              </div>

              {/* History of Presenting Illness */}
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  {language === 'am' ? 'የህመሙ ታሪክ (History of Presenting Illness)' : 'History of Presenting Illness (HPI)'}
                </label>
                <textarea
                  rows={2}
                  value={hpi}
                  onChange={(e) => setHpi(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                  placeholder="Duration, aggravating factors, cafeteria meals, fever timing..."
                />
              </div>

              {/* Physical Examination */}
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  {language === 'am' ? 'የአካል ምርመራ ውጤት (Physical Examination)' : 'Physical Examination'}
                </label>
                <textarea
                  rows={2}
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                  placeholder="General condition, abdominal tenderness, throat injection, chest clear..."
                />
              </div>

              {/* Quick Diagnosis Presets */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    {language === 'am' ? 'ምርመራ / በሽታ (Provisional Diagnosis)' : 'Provisional Diagnosis'}
                  </label>
                  <span className="text-[11px] text-slate-400">Quick presets:</span>
                </div>

                <div className="mt-1 flex flex-wrap gap-1.5">
                  {quickDiagnoses.map((d, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setDiagnosis(d.en)}
                      className="rounded bg-slate-100 hover:bg-slate-200 px-2 py-1 text-[11px] text-slate-700 cursor-pointer"
                    >
                      {language === 'am' ? d.am : d.en}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="mt-2 w-full rounded border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900"
                  placeholder="Enter clinical diagnosis..."
                />
              </div>
            </div>
          </div>

          {/* Laboratory Orders Block */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-purple-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  {language === 'am' ? 'የላብራቶሪ ምርመራ ትዕዛዞች' : 'Laboratory Requisition'}
                </h3>
              </div>
              <button
                onClick={handleSendLabOrder}
                disabled={selectedLabs.length === 0}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-purple-700 hover:bg-purple-800 disabled:opacity-50 rounded transition-colors cursor-pointer"
              >
                {language === 'am' ? 'ላብራቶሪ ላክ' : 'Send to Lab'}
              </button>
            </div>

            {/* Test Selection Checkboxes */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 text-xs">
              {[
                { code: 'WIDAL', label: 'Widal Slide (Typhoid)' },
                { code: 'BF_MALARIA', label: 'Blood Film (Malaria)' },
                { code: 'STOOL_EXAM', label: 'Stool Wet Mount' },
                { code: 'URINALYSIS', label: 'Urinalysis Strip' },
                { code: 'CBC', label: 'Complete Blood Count' },
                { code: 'HP_AG', label: 'H. Pylori Stool Ag' },
              ].map(test => {
                const isChecked = selectedLabs.includes(test.code);
                return (
                  <label
                    key={test.code}
                    className={`flex items-center gap-2 rounded border p-2 cursor-pointer transition-colors ${
                      isChecked ? 'border-purple-600 bg-purple-50 text-purple-900 font-semibold' : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedLabs([...selectedLabs, test.code]);
                        } else {
                          setSelectedLabs(selectedLabs.filter(c => c !== test.code));
                        }
                      }}
                      className="rounded accent-purple-700"
                    />
                    <span>{test.label}</span>
                  </label>
                );
              })}
            </div>

            {/* Ordered Lab Results List */}
            {existingLabs.length > 0 && (
              <div className="mt-4 border-t border-slate-100 pt-3 space-y-2">
                <span className="text-xs font-bold text-slate-700">Lab Results for this Encounter:</span>
                {existingLabs.map(lab => (
                  <div key={lab.testCode} className="flex items-center justify-between rounded bg-slate-50 p-2.5 text-xs">
                    <div>
                      <span className="font-semibold text-slate-900">{lab.testName}</span>
                      {lab.testedAt && <span className="text-[11px] text-slate-400"> · Tested at {lab.testedAt}</span>}
                      {lab.resultValue && (
                        <div className="mt-0.5 font-mono text-teal-800 font-bold">
                          Result: {lab.resultValue}
                        </div>
                      )}
                    </div>
                    <div>
                      {lab.status === 'COMPLETED' ? (
                        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                          Ready
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          Processing
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Electronic Prescription Writer */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Pill className="w-4 h-4 text-teal-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  {language === 'am' ? 'የመድኃኒት ትዕዛዝ (Campus Pharmacy Prescription)' : 'Prescription Order'}
                </h3>
              </div>
            </div>

            {/* Smart Drug-Allergy Safety Banner */}
            {hasAllergyConflict && (
              <div className="rounded-lg bg-rose-50 border border-rose-300 p-3 text-xs text-rose-950 flex items-start gap-2 animate-bounce-short">
                <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">CRITICAL CONTRAINDICATION ALERT!</div>
                  <div className="text-[11px] mt-0.5">
                    {isPenicillinConflict && `Patient has a known allergy to Penicillin. Prescribing ${rxDrug} is contraindicated!`}
                    {isAspirinNsaidConflict && `Patient has an allergy/intolerance to NSAIDs/Aspirin. Prescribing ${rxDrug} is unsafe!`}
                    {isSulfaConflict && `Patient has a Sulfa drug allergy. Prescribing ${rxDrug} is unsafe!`}
                  </div>
                </div>
              </div>
            )}

            {/* Prescribe Drug Form */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="text-[11px] font-semibold text-slate-600">Medication (Campus Stock)</label>
                <select
                  value={rxDrug}
                  onChange={(e) => setRxDrug(e.target.value)}
                  className={`mt-1 w-full rounded border px-2.5 py-1.5 text-xs text-slate-900 ${
                    hasAllergyConflict ? 'border-rose-400 bg-rose-50 font-bold text-rose-950' : 'border-slate-200 bg-white'
                  }`}
                >
                  {inventory.map(drug => (
                    <option key={drug.id} value={drug.name}>
                      {drug.name} ({drug.stockQuantity} {drug.unit} in stock)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600">Dosage</label>
                <input
                  type="text"
                  value={rxDosage}
                  onChange={(e) => setRxDosage(e.target.value)}
                  placeholder="e.g. 500mg, 1 tab"
                  className="mt-1 w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600">Duration</label>
                <input
                  type="text"
                  value={rxDuration}
                  onChange={(e) => setRxDuration(e.target.value)}
                  placeholder="e.g. 5 Days"
                  className="mt-1 w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="text-[11px] font-semibold text-slate-600">Frequency & Intake Instructions</label>
                <input
                  type="text"
                  value={rxFreq}
                  onChange={(e) => setRxFreq(e.target.value)}
                  placeholder="e.g. PO TID after food"
                  className="mt-1 w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleAddPrescription}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{language === 'am' ? 'መድኃኒት ጨምር' : 'Add Drug'}</span>
                </button>
              </div>
            </div>

            {/* Existing Prescriptions List */}
            {existingRx.length > 0 && (
              <div className="mt-4 border-t border-slate-100 pt-3 space-y-2">
                <span className="text-xs font-bold text-slate-700">Prescribed Medications:</span>
                {existingRx.map(rx => (
                  <div key={rx.id} className="flex items-center justify-between rounded bg-slate-50 p-2.5 text-xs">
                    <div>
                      <div className="font-semibold text-slate-900">
                        {rx.medicationName} — <span className="text-teal-800">{rx.dosage}</span> ({rx.duration})
                      </div>
                      <div className="text-[11px] text-slate-500">{rx.frequency} · {rx.instructions}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {rx.dispensed ? (
                        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                          Dispensed ({rx.dispensedAt})
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          Awaiting Dispensary
                        </span>
                      )}
                      <button
                        onClick={() => handleRemovePrescription(rx.id)}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Smart Clinical AI Modal */}
      <SmartClinicalAiModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onAdoptDiagnosis={(diag, newPlan) => {
          setDiagnosis(diag);
          if (!plan) setPlan(newPlan);
        }}
        onAddLabs={(testCodes) => {
          orderLabTests(currentEntry.id, testCodes);
        }}
      />

      {/* Bed Admission Modal */}
      {showAdmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              {language === 'am' ? 'የክሊኒኩ ማቆያ አልጋ ላይ አስኝ' : 'Admit to Infirmary Bed'}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Select an available observation bed in the Mekdela Amba University infirmary.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700">Bed Number</label>
                <select
                  value={selectedBedToAdmit}
                  onChange={(e) => setSelectedBedToAdmit(Number(e.target.value))}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                >
                  {beds.map(b => (
                    <option key={b.bedNumber} value={b.bedNumber} disabled={b.status === 'OCCUPIED'}>
                      Bed {b.bedNumber} {b.status === 'OCCUPIED' ? `(Occupied - ${b.currentStudent?.studentName})` : '(Available)'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowAdmitModal(false)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={handleAdmitBedConfirm}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded"
              >
                Confirm Admission
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Referral Modal */}
      {showReferralModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              {language === 'am' ? 'ድንገተኛ ሪፈራል ወረቀት' : 'Emergency Hospital Referral'}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Generate dispatch referral for specialized treatment outside campus.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700">Target Hospital</label>
                <select
                  value={referralHospital}
                  onChange={(e) => setReferralHospital(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                >
                  <option value="Dessie Comprehensive Specialized Hospital">Dessie Comprehensive Specialized Hospital</option>
                  <option value="Tulu Awulia Primary Hospital">Tulu Awulia Primary Hospital</option>
                  <option value="Kombolcha General Hospital">Kombolcha General Hospital</option>
                  <option value="Mekdela Woreda Hospital">Mekdela Woreda Hospital</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Clinical Reason for Transfer</label>
                <textarea
                  rows={2}
                  value={referralReason}
                  onChange={(e) => setReferralReason(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowReferralModal(false)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReferral}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded"
              >
                Dispatch Referral & Ambulance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
