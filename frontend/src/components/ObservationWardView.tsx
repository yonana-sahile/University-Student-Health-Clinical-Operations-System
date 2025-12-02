import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  Bed,
  CheckCircle2,
  Clock,
  HeartPulse,
  Droplet,
  UserCheck,
  Ambulance,
  AlertTriangle,
  Plus,
  LogOut
} from 'lucide-react';

export const ObservationWardView: React.FC = () => {
  const { beds, dischargeBed, admitStudentToBed, students, queue, language, t } = useClinic();

  const [admitModalBedNum, setAdmitModalBedNum] = useState<number | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.studentId || '');
  const [diagnosisInput, setDiagnosisInput] = useState('Severe dehydration & acute gastroenteritis');
  const [ivStatusInput, setIvStatusInput] = useState('Normal Saline 1000ml IV @ 50 drops/min');
  const [nurseNotesInput, setNurseNotesInput] = useState('Patient resting. Monitoring vital signs every 30 minutes.');

  const handleOpenAdmit = (bedNum: number) => {
    setAdmitModalBedNum(bedNum);
  };

  const handleConfirmAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!admitModalBedNum) return;

    const student = students.find(s => s.studentId === selectedStudentId);
    if (!student) return;

    admitStudentToBed(
      admitModalBedNum,
      student.studentId,
      student.fullName,
      student.department,
      diagnosisInput,
      ivStatusInput,
      nurseNotesInput
    );

    setAdmitModalBedNum(null);
  };

  const referredStudents = queue.filter(q => q.consultation?.referredToHospital);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            {language === 'am' ? 'የተማሪዎች ማቆያ ክፍልና አልጋዎች (Observation Infirmary)' : 'Campus Observation Ward & Infirmary'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'am'
              ? 'የደም ስር ፈሳሽ (IV drip) እና አጣዳፊ ህመም ክትትል ማቆያ 6 አልጋዎች'
              : '6 short-stay observation beds for IV rehydration, post-injection monitoring, and emergency referral stabilization.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-md">
            {beds.filter(b => b.status === 'OCCUPIED').length} / 6 {language === 'am' ? 'አልጋዎች ተይዘዋል' : 'Beds Occupied'}
          </span>
        </div>
      </div>

      {/* 6-Bed Visual Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {beds.map((bed) => {
          const isOccupied = bed.status === 'OCCUPIED';
          return (
            <div
              key={bed.bedNumber}
              className={`rounded-xl border p-5 transition-all ${
                isOccupied
                  ? 'border-blue-200 bg-white shadow-sm'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Bed className={`w-5 h-5 ${isOccupied ? 'text-blue-700' : 'text-slate-400'}`} />
                  <span className="text-sm font-bold text-slate-900">
                    Bed #{bed.bedNumber}
                  </span>
                </div>

                {isOccupied ? (
                  <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                    {language === 'am' ? 'የተያዘ (Occupied)' : 'Occupied'}
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {language === 'am' ? 'ክፍት (Vacant)' : 'Vacant'}
                  </span>
                )}
              </div>

              {isOccupied && bed.currentStudent ? (
                <div className="mt-3 space-y-3 text-xs">
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      {bed.currentStudent.studentName}
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      {bed.currentStudent.studentId} · {bed.currentStudent.department}
                    </div>
                  </div>

                  <div className="rounded bg-slate-50 p-2.5 space-y-1">
                    <div className="text-[11px] text-slate-400">Diagnosis:</div>
                    <div className="font-semibold text-slate-800">
                      {bed.currentStudent.diagnosis}
                    </div>
                  </div>

                  <div className="flex items-start gap-1.5 rounded bg-blue-50/70 p-2.5 text-blue-900">
                    <Droplet className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <div className="text-[11px]">
                      <span className="font-bold">IV Infusion: </span>
                      {bed.currentStudent.ivFluidStatus}
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500">
                    <span className="font-medium text-slate-700">Admitted: </span>
                    {bed.currentStudent.admittedAt} · Nurse: {bed.currentStudent.attendingNurse}
                  </div>

                  <div className="border-t border-slate-100 pt-3">
                    <button
                      onClick={() => dischargeBed(bed.bedNumber)}
                      className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{language === 'am' ? 'ተማሪ አሰናብት / አልጋ አጽዳ' : 'Discharge & Vacate Bed'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-6 text-center space-y-3">
                  <p className="text-xs text-slate-400">
                    {language === 'am' ? 'ይህ አልጋ ለአዲስ ተማሪ ዝግጁ ነው' : 'Bed is clean and ready for admission.'}
                  </p>
                  <button
                    onClick={() => handleOpenAdmit(bed.bedNumber)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{language === 'am' ? 'ተማሪ አስኝ' : 'Admit Student'}</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Referral Transport Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Ambulance className="w-4 h-4 text-rose-600" />
            <h2 className="text-sm font-bold text-slate-900">
              {language === 'am' ? 'የሆስፒታል ድንገተኛ ሪፈራል ዝውውር' : 'Hospital Emergency Referrals & Dispatch'}
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Mekdela Amba Campus Ambulance Hub
          </span>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {referredStudents.length === 0 ? (
            <p className="py-4 text-xs text-slate-400 text-center">
              No hospital emergency referrals dispatched today.
            </p>
          ) : (
            referredStudents.map(ref => (
              <div key={ref.id} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                <div>
                  <div className="font-bold text-slate-900">
                    {ref.student.fullName} ({ref.student.studentId})
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Transferred to: <strong>{ref.consultation?.referralDetails?.hospitalName}</strong>
                  </div>
                  <div className="text-[11px] text-rose-700">
                    Reason: {ref.consultation?.referralDetails?.reason}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-rose-800 bg-rose-50 px-2.5 py-1 rounded">
                    Ambulance En Route
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Admit Modal */}
      {admitModalBedNum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              Admit Student to Bed #{admitModalBedNum}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Mekdela Amba University Student Infirmary
            </p>

            <form onSubmit={handleConfirmAdmission} className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700">Select Student</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                >
                  {students.map(s => (
                    <option key={s.studentId} value={s.studentId}>
                      {s.fullName} ({s.studentId} · {s.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Admission Diagnosis</label>
                <input
                  type="text"
                  required
                  value={diagnosisInput}
                  onChange={(e) => setDiagnosisInput(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">IV Fluid / Treatment Status</label>
                <input
                  type="text"
                  value={ivStatusInput}
                  onChange={(e) => setIvStatusInput(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Initial Nurse Note</label>
                <textarea
                  rows={2}
                  value={nurseNotesInput}
                  onChange={(e) => setNurseNotesInput(e.target.value)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                />
              </div>

              <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setAdmitModalBedNum(null)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded"
                >
                  Confirm Bed Admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
