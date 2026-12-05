import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  FlaskConical,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Microscope,
  FileText
} from 'lucide-react';
import type { LabTestItem } from '../types/clinic';

export const LaboratoryView: React.FC = () => {
  const { queue, updateLabResult, language, t } = useClinic();

  const [activeTestModal, setActiveTestModal] = useState<{
    queueId: string;
    studentName: string;
    studentId: string;
    test: LabTestItem;
  } | null>(null);

  const [resultInput, setResultInput] = useState('');
  const [flagInput, setFlagInput] = useState<'NORMAL' | 'HIGH' | 'LOW' | 'POSITIVE' | 'NEGATIVE'>('NORMAL');
  const [techNotes, setTechNotes] = useState('');

  // Collect all ordered lab tests across active students
  const labEntries: {
    queueId: string;
    ticketNumber: string;
    studentName: string;
    studentId: string;
    department: string;
    test: LabTestItem;
  }[] = [];

  queue.forEach(q => {
    if (q.consultation?.labTests) {
      q.consultation.labTests.forEach(test => {
        labEntries.push({
          queueId: q.id,
          ticketNumber: q.ticketNumber,
          studentName: q.student.fullName,
          studentId: q.student.studentId,
          department: q.student.department,
          test
        });
      });
    }
  });

  const pendingTests = labEntries.filter(item => item.test.status === 'PENDING');
  const completedTests = labEntries.filter(item => item.test.status === 'COMPLETED');

  const handleOpenEntry = (entry: typeof labEntries[0]) => {
    setActiveTestModal({
      queueId: entry.queueId,
      studentName: entry.studentName,
      studentId: entry.studentId,
      test: entry.test
    });
    setResultInput(entry.test.resultValue || '');
    setFlagInput(entry.test.flag || 'NORMAL');
    setTechNotes(entry.test.technicianNotes || '');
  };

  const handleSaveResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTestModal) return;

    updateLabResult(
      activeTestModal.queueId,
      activeTestModal.test.testCode,
      resultInput,
      flagInput,
      techNotes
    );

    setActiveTestModal(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            {language === 'am' ? 'የግቢው ላቦራቶሪ ክፍል (Campus Clinical Laboratory)' : 'Campus Clinical Laboratory'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'am'
              ? 'የዋይዳል፣ የወባ፣ የሰገራ፣ የሽንት እና የደም ምርመራዎች መመዝገቢያ'
              : 'Widal slide agglutination, Malaria blood film, Stool microscopy, and Rapid tests.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-purple-800 bg-purple-50 border border-purple-200 px-3 py-1.5 rounded-md">
            {pendingTests.length} {language === 'am' ? 'የሚጠበቁ ምርመራዎች' : 'Pending Investigations'}
          </span>
        </div>
      </div>

      {/* Main Grid: Pending Queue & Completed Results */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Pending Tests Column */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600" />
              <h2 className="text-sm font-bold text-slate-900">
                {language === 'am' ? 'ውጤት የሚጠብቁ ናሙናዎች' : 'Pending Laboratory Tests'}
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-slate-600">{pendingTests.length}</span>
          </div>

          <div className="mt-3 space-y-3">
            {pendingTests.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">
                {language === 'am' ? 'ምንም የሚጠበቅ የላብራቶሪ ምርመራ የለም' : 'No pending lab tests in queue.'}
              </p>
            ) : (
              pendingTests.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-xs">
                  <div>
                    <div className="font-semibold text-slate-900">{item.test.testName}</div>
                    <div className="text-[11px] text-slate-500">
                      {item.studentName} ({item.studentId}) · {item.ticketNumber}
                    </div>
                    <div className="text-[10px] text-slate-400">{item.department}</div>
                  </div>

                  <button
                    onClick={() => handleOpenEntry(item)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-purple-700 hover:bg-purple-800 rounded transition-colors cursor-pointer"
                  >
                    <Microscope className="w-3.5 h-3.5" />
                    <span>{language === 'am' ? 'ውጤት አስገባ' : 'Enter Result'}</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Completed Tests Column */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <h2 className="text-sm font-bold text-slate-900">
                {language === 'am' ? 'የተጠናቀቁ ምርመራዎች' : 'Completed Lab Reports'}
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-slate-600">{completedTests.length}</span>
          </div>

          <div className="mt-3 space-y-3 max-h-[500px] overflow-y-auto">
            {completedTests.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">
                No completed lab tests yet.
              </p>
            ) : (
              completedTests.map((item, idx) => (
                <div key={idx} className="rounded-lg border border-slate-100 bg-slate-50/40 p-3 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{item.test.testName}</span>
                    <span className="font-mono text-[10px] text-slate-400">{item.test.testedAt}</span>
                  </div>

                  <div className="text-[11px] text-slate-500">
                    {item.studentName} ({item.studentId})
                  </div>

                  <div className="mt-1 flex items-center justify-between rounded bg-white p-2 border border-slate-100">
                    <div className="font-mono font-bold text-teal-900 text-xs">
                      {item.test.resultValue}
                    </div>
                    {item.test.flag && (
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        item.test.flag === 'HIGH' || item.test.flag === 'POSITIVE'
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        {item.test.flag}
                      </span>
                    )}
                  </div>

                  {item.test.technicianNotes && (
                    <div className="text-[11px] text-slate-500 italic">
                      Tech Note: {item.test.technicianNotes}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Lab Result Entry Modal */}
      {activeTestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              {language === 'am' ? 'የላብራቶሪ ውጤት መመዝገቢያ' : 'Record Laboratory Result'}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {activeTestModal.test.testName} for {activeTestModal.studentName} ({activeTestModal.studentId})
            </p>

            <form onSubmit={handleSaveResult} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">Test Finding / Result Value</label>
                <input
                  type="text"
                  required
                  value={resultInput}
                  onChange={(e) => setResultInput(e.target.value)}
                  placeholder="e.g. O: 1:160, H: 1:160 Positive, or Negative"
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Result Flag</label>
                <select
                  value={flagInput}
                  onChange={(e) => setFlagInput(e.target.value as any)}
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                >
                  <option value="NORMAL">Normal</option>
                  <option value="HIGH">High / Elevated</option>
                  <option value="LOW">Low / Decreased</option>
                  <option value="POSITIVE">Positive (+)</option>
                  <option value="NEGATIVE">Negative (-)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Technician Microscopic Remarks</label>
                <textarea
                  rows={2}
                  value={techNotes}
                  onChange={(e) => setTechNotes(e.target.value)}
                  placeholder="e.g. Trophozoites identified, marked leukocytosis..."
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 text-xs text-slate-900"
                />
              </div>

              <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setActiveTestModal(null)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-purple-700 hover:bg-purple-800 rounded"
                >
                  Save & Notify Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
