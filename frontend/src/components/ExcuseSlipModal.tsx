import React, { useState, useEffect } from 'react';
import { useClinic } from '../context/ClinicContext';
import { FileCheck2, X, Award } from 'lucide-react';

interface ExcuseSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultStudentId?: string;
}

export const ExcuseSlipModal: React.FC<ExcuseSlipModalProps> = ({
  isOpen,
  onClose,
  defaultStudentId
}) => {
  // ADDED DYNAMIC DOCTORS
  const { students, doctors, issueCertificate, setActiveTab, language } = useClinic();

  const [studentId, setStudentId] = useState(defaultStudentId || students[0]?.studentId || '');
  const [purpose, setPurpose] = useState<'MID_TERM_EXAM' | 'FINAL_EXAM' | 'CLASS_ABSENCE' | 'LAB_PRACTICAL' | 'SPORTS_EXEMPTION'>('MID_TERM_EXAM');
  const [courseDetails, setCourseDetails] = useState('Mid-Semester Examination');
  const [diagnosis, setDiagnosis] = useState('Acute Enteric (Typhoid) Fever');
  const [daysGranted, setDaysGranted] = useState(3);
  const [remarks, setRemarks] = useState('Advised complete bed rest in campus infirmary. Makeup examination recommended.');

  // DYNAMIC DOCTOR SELECTION
  const [doctorName, setDoctorName] = useState('');
  const [doctorTitle, setDoctorTitle] = useState('');
  const [doctorLicenseNo, setDoctorLicenseNo] = useState('MOH/ETH/2019/4182');

  // Set default doctor dynamically
  useEffect(() => {
    if (doctors.length > 0 && !doctorName) {
      setDoctorName(`${doctors[0].name} (${doctors[0].title})`);
    }
  }, [doctors, doctorName]);

  if (!isOpen) return null;

  const currentStudent = students.find(s => s.studentId === studentId) || students[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentStudent) return;

    const today = new Date();
    const validFrom = today.toISOString().split('T')[0];
    const until = new Date();
    until.setDate(today.getDate() + Number(daysGranted));
    const validTo = until.toISOString().split('T')[0];

    const purposeMap = {
      MID_TERM_EXAM: `Missed Mid-Semester Examination (${courseDetails})`,
      FINAL_EXAM: `Missed Final Semester Examination (${courseDetails})`,
      CLASS_ABSENCE: `Academic Class Absence & Bed Rest (${courseDetails})`,
      LAB_PRACTICAL: `Missed Laboratory / Practical Session (${courseDetails})`,
      SPORTS_EXEMPTION: `Medical Exemption from Physical Activity (${courseDetails})`
    };

    // Extract just the name part if it's in "Name (Title)" format
    const selectedDocName = doctorName.split(' (')[0];

    issueCertificate({
      studentId: currentStudent.studentId,
      studentName: currentStudent.fullName,
      department: currentStudent.department,
      yearOfStudy: currentStudent.yearOfStudy,
      validFrom,
      validTo,
      daysGranted: Number(daysGranted),
      clinicalDiagnosis: diagnosis,
      purpose,
      purposeLabel: purposeMap[purpose],
      doctorName: selectedDocName,
      doctorTitle: doctorTitle || 'Campus Medical Officer',
      doctorLicenseNo,
      facultyDeanNotified: true,
      remarks
    });

    setActiveTab('EXAM_CERTIFICATES');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-2xl my-8">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-teal-800" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {language === 'am' ? 'የፈተና ሕክምና ማስረጃ ማዘጋጃ' : 'Issue Official Exam Medical Excuse'}
              </h2>
              <p className="text-[11px] text-slate-500">Mekdela Amba University Student Health Services</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-xs">
          <div>
            <label className="font-semibold text-slate-700">Select Student</label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="mt-1 w-full rounded border border-slate-200 bg-white px-3 py-1.5 text-slate-900"
            >
              {students.map(s => (
                <option key={s.studentId} value={s.studentId}>
                  {s.fullName} ({s.studentId}) · {s.department}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700">Academic Excuse Purpose</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value as any)}
                className="mt-1 w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-slate-900"
              >
                <option value="MID_TERM_EXAM">Mid-Term Exam</option>
                <option value="FINAL_EXAM">Final Exam</option>
                <option value="LAB_PRACTICAL">Lab / Practical Exam</option>
                <option value="CLASS_ABSENCE">Class Attendance / Rest</option>
                <option value="SPORTS_EXEMPTION">Sports Exemption</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700">Rest Period (Days)</label>
              <select
                value={daysGranted}
                onChange={(e) => setDaysGranted(Number(e.target.value))}
                className="mt-1 w-full rounded border border-slate-200 bg-white px-2.5 py-1.5 text-slate-900 font-bold"
              >
                <option value={1}>1 Day (24 Hours)</option>
                <option value={2}>2 Days (48 Hours)</option>
                <option value={3}>3 Days (72 Hours)</option>
                <option value={4}>4 Days</option>
                <option value={5}>5 Days</option>
                <option value={7}>7 Days (1 Week)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700">Exam / Course Title</label>
            <input
              type="text"
              required
              value={courseDetails}
              onChange={(e) => setCourseDetails(e.target.value)}
              placeholder="e.g. Database Systems, Field Botany, Macroeconomics"
              className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700">Clinical Diagnosis (On Certificate)</label>
            <input
              type="text"
              required
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="e.g. Severe Peptic Ulcer Flare-up / Enteric Fever"
              className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700">Doctor Remarks / Senate Legislation Note</label>
            <textarea
              rows={2}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
            <div>
              <label className="font-semibold text-slate-700">Authorizing Physician</label>
              {/* DYNAMIC DOCTOR DROPDOWN */}
              <select
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="mt-1 w-full rounded border border-slate-200 px-2.5 py-1.5 text-slate-900 font-semibold text-teal-900 bg-teal-50"
              >
                {doctors.length === 0 && <option value="">Loading doctors...</option>}
                {doctors.map(doc => (
                  <option key={doc.id} value={`${doc.name} (${doc.title})`}>
                    {doc.name} ({doc.title})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700">MOH License No.</label>
              <input
                type="text"
                value={doctorLicenseNo}
                onChange={(e) => setDoctorLicenseNo(e.target.value)}
                className="mt-1 w-full rounded border border-slate-200 px-2.5 py-1.5 text-slate-900 font-mono"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md"
            >
              {language === 'am' ? 'ማስረጃውን ፍጠር እና አረጋግጥ' : 'Generate Verified Certificate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
