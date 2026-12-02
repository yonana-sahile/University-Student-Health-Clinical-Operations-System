import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  User,
  QrCode,
  FileCheck2,
  Pill,
  Clock,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Plus,
  ArrowRight,
  Award,
  Sparkles,
  Search,
  Droplet
} from 'lucide-react';
import type { TriagePriority } from '../types/clinic';

export const StudentPortalView: React.FC = () => {
  const {
    students,
    queue,
    certificates,
    addToQueue,
    setActiveTab,
    setSelectedCertificate,
    language,
    t
  } = useClinic();

  const [activeStudentId, setActiveStudentId] = useState<string>(students[0]?.studentId || '');
  const [showSelfCheckIn, setShowSelfCheckIn] = useState(false);

  // Self check-in form
  const [complaintText, setComplaintText] = useState('Severe cramp, headache, and inability to concentrate on morning exam');
  const [selectedSeverity, setSelectedSeverity] = useState<TriagePriority>('URGENT');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const currentStudent = students.find(s => s.studentId === activeStudentId) || students[0];

  // Current queue ticket for this student
  const myQueueEntry = queue.find(q => q.student.studentId === currentStudent?.studentId);

  // Certificates for this student
  const myCertificates = certificates.filter(c => c.studentId === currentStudent?.studentId);

  // Prescriptions for this student
  const myPrescriptions = myQueueEntry?.consultation?.prescriptions || [];

  const handleSelfCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentStudent) return;

    addToQueue(currentStudent.studentId, selectedSeverity, complaintText);
    setSuccessToast(`Ticket created successfully for ${currentStudent.fullName}! Please proceed to the clinic intake desk.`);
    setShowSelfCheckIn(false);
    setTimeout(() => setSuccessToast(null), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Student Switcher / Kiosk Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
              <Award className="w-3.5 h-3.5" />
              <span>{language === 'am' ? 'የተማሪዎች ራስ-አገዝ ፖርታል' : 'Mekdela Amba University Student Health Portal'}</span>
            </div>
            <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
              {language === 'am' ? 'የተማሪ ዲጂታል ጤና ካርድና አገልግሎቶች' : 'Digital Student Health Pass & Self-Service'}
            </h1>
          </div>

          {/* Student Selector Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              {language === 'am' ? 'ተማሪ ምረጥ:' : 'Switch Student:'}
            </span>
            <select
              value={activeStudentId}
              onChange={(e) => setActiveStudentId(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-teal-700"
            >
              {students.map(s => (
                <option key={s.studentId} value={s.studentId}>
                  {s.fullName} ({s.studentId}) · {s.department.split(' ')[0]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {successToast && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-900 flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Main Student Pass Profile Card */}
      {currentStudent && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Digital Health Pass Token */}
          <div className="rounded-2xl border border-teal-800 bg-gradient-to-br from-teal-900 to-slate-900 p-6 text-white shadow-xl lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-teal-700/50 pb-3">
                <span className="text-xs font-mono tracking-widest text-teal-300 uppercase">
                  MAU Student Health Pass
                </span>
                <span className="text-[10px] bg-teal-800/80 text-teal-100 font-bold px-2 py-0.5 rounded">
                  VERIFIED
                </span>
              </div>

              <div className="mt-4 space-y-1">
                <div className="text-lg font-bold tracking-tight">
                  {currentStudent.fullName}
                </div>
                <div className="font-mono text-xs text-teal-200">
                  {currentStudent.studentId}
                </div>
                <div className="text-xs text-slate-300">
                  {currentStudent.department} · Year {currentStudent.yearOfStudy}
                </div>
                <div className="text-xs text-slate-400">
                  {currentStudent.dormBlock}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 text-xs border-t border-teal-800/60 pt-3 text-slate-300">
                <div>
                  <span className="text-teal-400">Blood Group: </span>
                  <span className="font-bold text-white">{currentStudent.bloodGroup}</span>
                </div>
                <div>
                  <span className="text-teal-400">Allergies: </span>
                  <span className="font-semibold text-amber-200">{currentStudent.allergies.join(', ') || 'None'}</span>
                </div>
              </div>
            </div>

            {/* QR Token for Verification by Dean or Doctor */}
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-white/10 p-3 backdrop-blur-sm border border-white/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white p-1 text-slate-900 shrink-0">
                <QrCode className="h-full w-full" />
              </div>
              <div className="text-[10px] space-y-0.5 text-slate-300 font-mono">
                <div className="font-bold text-white">ID-TOKEN-{currentStudent.studentId.replace(/\//g, '')}</div>
                <div>Valid for Clinic Access & Exam Makeups</div>
              </div>
            </div>
          </div>

          {/* Right: Live Queue Status, Exam Excuses, and Self-Triage */}
          <div className="space-y-6 lg:col-span-8">
            {/* Live Queue Ticket Status */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-800" />
                  <h3 className="font-bold text-slate-900 text-sm">
                    {language === 'am' ? 'የዛሬው የህክምና ሰልፍ ሁኔታ' : 'Today’s Live Clinic Queue Status'}
                  </h3>
                </div>

                {!myQueueEntry && (
                  <button
                    onClick={() => setShowSelfCheckIn(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{language === 'am' ? '+ የህክምና ሰልፍ ያዝ' : '+ Self-Triage & Join Queue'}</span>
                  </button>
                )}
              </div>

              {myQueueEntry ? (
                <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-lg bg-slate-50 p-4 border border-slate-100">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-teal-800 bg-teal-100 px-2 py-0.5 rounded">
                        {myQueueEntry.ticketNumber}
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        Status: {myQueueEntry.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Chief Complaint: {myQueueEntry.chiefComplaintSummary}
                    </p>
                    <div className="text-[11px] text-slate-500">
                      Arrived at: {myQueueEntry.arrivedAt} {myQueueEntry.doctorRoom ? `· Assigned to ${myQueueEntry.doctorRoom}` : ''}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-slate-500">Estimated Wait:</div>
                    <div className="font-mono text-xl font-bold text-teal-900 tabular-nums">
                      {myQueueEntry.estimatedWaitMinutes} mins
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-3 py-4 text-center text-xs text-slate-400">
                  {language === 'am'
                    ? 'በአሁኑ ሰዓት በሰልፍ ላይ አልተመዘገቡም። መታመም ከተሰማዎት "+ የህክምና ሰልፍ ያዝ" የሚለውን ይጫኑ።'
                    : 'You are not currently in the clinic queue. If unwell, click "+ Self-Triage & Join Queue" to book intake.'}
                </div>
              )}
            </div>

            {/* Self-Triage Check-in Form */}
            {showSelfCheckIn && (
              <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-teal-950">
                    Quick Self-Triage Questionnaire & Symptom Intake
                  </h4>
                  <button onClick={() => setShowSelfCheckIn(false)} className="text-slate-400 hover:text-slate-600 text-sm">
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSelfCheckIn} className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-slate-700">What symptoms are you experiencing?</label>
                    <input
                      type="text"
                      required
                      value={complaintText}
                      onChange={(e) => setComplaintText(e.target.value)}
                      placeholder="e.g. High fever, burning stomach pain, sprained ankle"
                      className="mt-1 w-full rounded border border-slate-200 bg-white px-3 py-2 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700">Severity Assessment</label>
                    <div className="mt-1 flex items-center gap-2">
                      {(['STANDARD', 'URGENT', 'EMERGENCY'] as TriagePriority[]).map(sev => (
                        <button
                          key={sev}
                          type="button"
                          onClick={() => setSelectedSeverity(sev)}
                          className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                            selectedSeverity === sev
                              ? 'bg-teal-800 text-white shadow-sm'
                              : 'bg-white text-slate-700 border border-slate-200'
                          }`}
                        >
                          {sev}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSelfCheckIn(false)}
                      className="px-3 py-1.5 text-xs text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded"
                    >
                      Generate My Queue Ticket
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* My Verified Exam Medical Certificates */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-emerald-700" />
                  <h3 className="font-bold text-slate-900 text-sm">
                    {language === 'am' ? 'የተረጋገጡ የፈተና ሕክምና ማስረጃዎቼ' : 'My Official Exam Excuse Certificates'}
                  </h3>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-700">
                  {myCertificates.length} Valid Slip(s)
                </span>
              </div>

              <div className="mt-3 space-y-3">
                {myCertificates.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-400">
                    No active medical certificates issued for this student.
                  </p>
                ) : (
                  myCertificates.map(cert => (
                    <div key={cert.id} className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5 text-xs space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="font-mono font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded text-[11px]">
                            {cert.certificateNumber}
                          </span>
                          <h4 className="mt-1 font-bold text-slate-900 text-xs">
                            {cert.purposeLabel}
                          </h4>
                          <p className="text-[11px] text-slate-500">
                            Diagnosis: <strong>{cert.clinicalDiagnosis}</strong>
                          </p>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedCertificate(cert);
                            setActiveTab('EXAM_CERTIFICATES');
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded cursor-pointer whitespace-nowrap"
                        >
                          View Official Slip & QR
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-600 border-t border-slate-200/60 pt-2">
                        <span>
                          Valid Period: <strong>{cert.validFrom} to {cert.validTo}</strong> ({cert.daysGranted} Days Granted)
                        </span>
                        <span className={`font-semibold ${cert.deanApproved ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {cert.deanApproved ? '✓ Dean Authorized' : 'Pending Dean Signature'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* My Active Prescriptions & Dispensary Status */}
            {myPrescriptions.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Pill className="w-4 h-4 text-teal-800" />
                  <h3 className="font-bold text-slate-900 text-sm">
                    Prescribed Medications & Pharmacy Status
                  </h3>
                </div>

                <div className="mt-3 space-y-2">
                  {myPrescriptions.map(rx => (
                    <div key={rx.id} className="flex items-center justify-between rounded bg-slate-50 p-2.5 text-xs">
                      <div>
                        <div className="font-bold text-slate-900">
                          {rx.medicationName} ({rx.dosage})
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {rx.frequency} · {rx.instructions}
                        </div>
                      </div>

                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                        rx.dispensed ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {rx.dispensed ? `Ready / Dispensed (${rx.dispensedAt})` : 'Preparing at Pharmacy'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
