import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import type { MedicalCertificate } from '../types/clinic';
import {
  FileCheck2,
  Search,
  Printer,
  ShieldCheck,
  Plus,
  QrCode,
  Calendar,
  UserCheck,
  GraduationCap,
  Award,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Stamp,
  Lock
} from 'lucide-react';

interface MedicalCertificateViewProps {
  onOpenExcuseModal: () => void;
}

export const MedicalCertificateView: React.FC<MedicalCertificateViewProps> = ({ onOpenExcuseModal }) => {
  const {
    certificates,
    selectedCertificate,
    setSelectedCertificate,
    approveDeanCertificate,
    language,
    t
  } = useClinic();

  const [searchCode, setSearchCode] = useState('');
  const [verifyInput, setVerifyInput] = useState('');
  const [verifyResult, setVerifyResult] = useState<MedicalCertificate | null | 'NOT_FOUND'>(null);
  const [deanNameInput, setDeanNameInput] = useState('Dr. Kassahun Molla (Dean of Academic Affairs)');
  const [showDeanStampPrompt, setShowDeanStampPrompt] = useState(false);

  const activeCert = selectedCertificate || certificates[0];

  const filteredCerts = certificates.filter(c =>
    c.studentName.toLowerCase().includes(searchCode.toLowerCase()) ||
    c.studentId.toLowerCase().includes(searchCode.toLowerCase()) ||
    c.certificateNumber.toLowerCase().includes(searchCode.toLowerCase()) ||
    c.department.toLowerCase().includes(searchCode.toLowerCase())
  );

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const found = certificates.find(c =>
      c.certificateNumber.toLowerCase() === verifyInput.trim().toLowerCase() ||
      c.qrVerificationCode.toLowerCase() === verifyInput.trim().toLowerCase()
    );
    if (found) {
      setVerifyResult(found);
      setSelectedCertificate(found);
    } else {
      setVerifyResult('NOT_FOUND');
    }
  };

  const handleApplyDeanStamp = () => {
    if (!activeCert) return;
    approveDeanCertificate(activeCert.id, deanNameInput);
    setShowDeanStampPrompt(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <span>{language === 'am' ? 'የተማሪዎች የፈተና ሕክምና ማስረጃ' : 'Student Exam Medical Excuses & Certificates'}</span>
            <span className="text-xs font-mono font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full">
              Senate Art 48
            </span>
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'am'
              ? 'ለመቅደላ አምባ ዩኒቨርሲቲ ዲፓርትመንቶችና ዲኖች የሚቀርብ በዲጂታል የተረጋገጠ የፈተና ማለፊያ ማስረጃ'
              : 'Tamper-proof verified medical excuse slips for university mid-terms, finals, and class absences.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenExcuseModal}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{language === 'am' ? '+ አዲስ የፈተና ማስረጃ ጻፍ' : '+ Issue New Excuse Slip'}</span>
          </button>
        </div>
      </div>

      {/* Verification Checker Box */}
      <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-4">
        <form onSubmit={handleVerify} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs font-bold text-teal-900 whitespace-nowrap">
            <ShieldCheck className="w-4 h-4 text-teal-700" />
            <span>{language === 'am' ? 'የማስረጃ ትክክለኛነት ማረጋገጫ:' : 'Verify Certificate Authenticity:'}</span>
          </div>

          <div className="relative flex-1">
            <input
              type="text"
              value={verifyInput}
              onChange={(e) => setVerifyInput(e.target.value)}
              placeholder={language === 'am' ? 'የማስረጃ ቁጥር ያስገቡ (ለምሳሌ: MAU-MED-2026-0842)' : 'Enter Certificate No or QR Code (e.g. MAU-MED-2026-0842)'}
              className="w-full rounded border border-teal-200 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-700"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded transition-colors cursor-pointer"
          >
            {language === 'am' ? 'አረጋግጥ' : 'Verify Certificate'}
          </button>
        </form>

        {verifyResult && verifyResult !== 'NOT_FOUND' && (
          <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-emerald-900 bg-emerald-100/80 px-3.5 py-2 rounded-lg border border-emerald-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                {language === 'am'
                  ? `ህጋዊ የተረጋገጠ ማስረጃ! ተማሪ: ${verifyResult.studentName} (${verifyResult.studentId}), የተሰጠበት ቀን: ${verifyResult.issueDate}`
                  : `Official Verified Certificate! Student: ${verifyResult.studentName} (${verifyResult.studentId}), Valid until: ${verifyResult.validTo}`}
              </span>
            </div>
            {verifyResult.deanApproved && (
              <span className="font-mono text-[10px] bg-emerald-800 text-white px-2 py-0.5 rounded font-bold">
                DEAN AUTHORIZED
              </span>
            )}
          </div>
        )}

        {verifyResult === 'NOT_FOUND' && (
          <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-rose-800 bg-rose-100/70 px-3 py-1.5 rounded">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            <span>
              {language === 'am'
                ? 'የገባው ቁጥር በክሊኒኩ ዳታቤዝ ውስጥ አልተገኘም! እባክዎ ቁጥሩን ያረጋግጡ።'
                : 'No certificate found with this verification number! Potential fraudulent document.'}
            </span>
          </div>
        )}
      </div>

      {/* Main Grid: Certificate List & Printable Document Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Certificate Registry */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-700">
                {language === 'am' ? 'የተሰጡ ማስረጃዎች ዝርዝር' : 'Issued Medical Records'}
              </span>
              <span className="text-xs font-mono font-bold text-teal-800">
                {certificates.length} Total
              </span>
            </div>

            <div className="mt-3 relative">
              <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                placeholder="Filter by student, ID, or certificate..."
                className="w-full rounded border border-slate-200 pl-8 pr-2.5 py-1.5 text-xs text-slate-800"
              />
            </div>

            <div className="mt-3 space-y-2 max-h-[540px] overflow-y-auto">
              {filteredCerts.map((cert) => {
                const isSelected = activeCert?.id === cert.id;
                return (
                  <button
                    key={cert.id}
                    onClick={() => {
                      setSelectedCertificate(cert);
                      setVerifyResult(null);
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-teal-700 bg-teal-50/50 shadow-sm'
                        : 'border-slate-100 bg-slate-50/40 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-teal-900">
                        {cert.certificateNumber}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        {cert.issueDate}
                      </span>
                    </div>

                    <div className="mt-1 font-semibold text-xs text-slate-900">
                      {cert.studentName}
                    </div>

                    <div className="text-[11px] text-slate-500">
                      {cert.studentId} · {cert.department}
                    </div>

                    <div className="mt-1.5 flex items-center justify-between text-[11px]">
                      <span className="text-emerald-700 font-medium">
                        {cert.daysGranted} Days Granted
                      </span>
                      <span className={`font-semibold ${cert.deanApproved ? 'text-teal-800' : 'text-slate-400'}`}>
                        {cert.deanApproved ? '✓ Dean Approved' : 'Dean Pending'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Printable Official Certificate Document */}
        <div className="lg:col-span-7">
          {activeCert ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  {activeCert.deanApproved ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{language === 'am' ? 'በዲኑ ጸድቋል' : `Dean Authorized: ${activeCert.deanName}`}</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => setShowDeanStampPrompt(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-teal-900 bg-teal-100 hover:bg-teal-200 border border-teal-300 transition-colors cursor-pointer"
                    >
                      <Stamp className="w-3.5 h-3.5 text-teal-800" />
                      <span>{language === 'am' ? 'የኮሌጅ ዲን ማረጋገጫ ማህተም ምታ' : 'Dean / DAC Authorization Stamp'}</span>
                    </button>
                  )}
                </div>

                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded shadow-sm cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-600" />
                  <span>{language === 'am' ? 'ማስረጃውን አትም (Print Slip)' : 'Print Official Certificate'}</span>
                </button>
              </div>

              {/* Dean Stamp Prompt Box */}
              {showDeanStampPrompt && (
                <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-teal-900">
                      Dean / Examination Commission Endorsement
                    </span>
                    <button onClick={() => setShowDeanStampPrompt(false)} className="text-slate-400 hover:text-slate-600 text-xs">
                      ✕
                    </button>
                  </div>
                  <input
                    type="text"
                    value={deanNameInput}
                    onChange={(e) => setDeanNameInput(e.target.value)}
                    className="w-full rounded border border-teal-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                    placeholder="Enter Dean Name & Faculty Title"
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      onClick={handleApplyDeanStamp}
                      className="px-3.5 py-1 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded"
                    >
                      Authorize & Sign Make-up Exam
                    </button>
                  </div>
                </div>
              )}

              {/* Printable Official Document Sheet */}
              <div
                id="printable-certificate"
                className="relative overflow-hidden rounded-xl border border-slate-300 bg-white p-8 shadow-sm"
              >
                {/* Official University Header */}
                <div className="border-b-2 border-slate-900 pb-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Award className="w-6 h-6 text-teal-800" />
                    <span className="text-sm font-bold tracking-widest text-slate-600 uppercase">
                      Federal Democratic Republic of Ethiopia
                    </span>
                  </div>

                  <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 uppercase">
                    Mekdela Amba University
                  </h2>
                  <div className="text-xs font-bold text-teal-900">
                    መቅደላ አምባ ዩኒቨርሲቲ · የተማሪዎች ጤና አገልግሎት ዳይሬክቶሬት
                  </div>
                  <div className="text-xs font-medium text-slate-600">
                    Directorate of Student Health Services · Tulu Awulia Campus
                  </div>

                  <div className="mt-3 inline-block bg-slate-900 px-4 py-1 text-xs font-bold text-white uppercase tracking-wider rounded">
                    Official Student Medical Certificate & Exam Excuse
                  </div>
                </div>

                {/* Reference Number & Date */}
                <div className="mt-4 flex items-center justify-between text-xs font-mono border-b border-slate-100 pb-2">
                  <div>
                    <span className="text-slate-500">Ref. No: </span>
                    <span className="font-bold text-slate-900">{activeCert.certificateNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Date of Issue: </span>
                    <span className="font-bold text-slate-900">{activeCert.issueDate}</span>
                  </div>
                </div>

                {/* To: Faculty / Academic Commission */}
                <div className="mt-4 rounded bg-slate-50 p-3 text-xs leading-relaxed text-slate-800">
                  <span className="font-bold">TO: </span>
                  Dean, College / Faculty of <strong>{activeCert.department}</strong>, Department Academic Commission (DAC) & Registrar Directorate.
                </div>

                {/* Student Clinical Particulars */}
                <div className="mt-4 space-y-3 text-xs">
                  <p className="leading-relaxed text-slate-700">
                    This is to officially certify that the student whose particulars appear below was examined and treated at the Mekdela Amba University Student Health Center:
                  </p>

                  <div className="grid grid-cols-2 gap-y-2 rounded-lg border border-slate-200 p-3.5">
                    <div>
                      <span className="text-slate-400">Student Full Name:</span>
                      <div className="font-bold text-slate-900 text-sm">{activeCert.studentName}</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Student ID Number:</span>
                      <div className="font-mono font-bold text-slate-900 text-sm">{activeCert.studentId}</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Department & Year:</span>
                      <div className="font-semibold text-slate-800">{activeCert.department} (Year {activeCert.yearOfStudy})</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Medical Reason / Purpose:</span>
                      <div className="font-semibold text-teal-900">{activeCert.purposeLabel}</div>
                    </div>
                  </div>

                  {/* Clinical Evaluation & Excuse Period */}
                  <div className="rounded-lg bg-teal-50/60 border border-teal-100 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Clinical Diagnosis:</span>
                      <span className="text-[11px] font-mono text-teal-800">ICD Verified</span>
                    </div>
                    <div className="font-semibold text-slate-800">
                      {activeCert.clinicalDiagnosis}
                    </div>

                    <div className="mt-2 flex items-center justify-between border-t border-teal-100 pt-2">
                      <span className="text-slate-600">Recommended Medical Bed Rest:</span>
                      <span className="font-bold text-teal-900 text-sm">
                        {activeCert.daysGranted} Days ({activeCert.validFrom} to {activeCert.validTo})
                      </span>
                    </div>
                  </div>

                  {/* Remarks / Senate Legislation Reference */}
                  <div className="text-[11px] leading-relaxed text-slate-600 italic">
                    Note: As per Mekdela Amba University Senate Legislation Article 48 regarding illness during examinations, this authentic document authorizes the department to administer make-up examinations or laboratory practical assessments without penalty.
                  </div>
                </div>

                {/* Dean Endorsement Stamp if approved */}
                {activeCert.deanApproved && (
                  <div className="mt-4 rounded-lg border border-teal-300 bg-teal-50/50 p-3 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-teal-900 text-xs">
                        COLLEGE DEAN & DAC ENDORSEMENT STAMP
                      </div>
                      <div className="text-[11px] text-teal-800">
                        Authorized by: {activeCert.deanName} on {activeCert.deanApprovedAt}
                      </div>
                    </div>
                    <span className="font-mono font-bold text-xs text-teal-900 bg-teal-100 px-2 py-1 rounded">
                      SEALED & GRANTED
                    </span>
                  </div>
                )}

                {/* Signatures & Tamper-proof Verification Stamp */}
                <div className="mt-8 flex items-end justify-between border-t border-slate-200 pt-6">
                  {/* Left: QR Verification Stamp */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-16 items-center justify-center rounded border border-slate-300 bg-slate-50 p-1">
                      <QrCode className="h-full w-full text-slate-800" />
                    </div>
                    <div className="text-[10px] space-y-0.5 text-slate-500">
                      <div className="font-mono font-bold text-slate-700">{activeCert.qrVerificationCode}</div>
                      <div>MAU Digital Health Verification</div>
                      <div className="text-emerald-700 font-semibold">Status: VALID & ACTIVE</div>
                    </div>
                  </div>

                  {/* Right: Medical Officer Stamp & Signature */}
                  <div className="text-right">
                    <div className="font-script text-lg text-teal-900 font-bold">
                      {activeCert.doctorName}
                    </div>
                    <div className="border-t border-slate-400 pt-1 text-[11px] font-bold text-slate-900">
                      {activeCert.doctorTitle}
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono">
                      MOH License: {activeCert.doctorLicenseNo}
                    </div>
                    <div className="text-[10px] text-teal-800 font-semibold">
                      Student Health Directorate Seal
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-400">
              Select or issue a certificate to view details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
