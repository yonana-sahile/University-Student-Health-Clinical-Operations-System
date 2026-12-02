import React from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  Sparkles,
  X,
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  FlaskConical,
  ShieldAlert,
  ArrowRight,
  Brain,
  Activity
} from 'lucide-react';

interface SmartClinicalAiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdoptDiagnosis?: (diagnosis: string, plan: string) => void;
  onAddLabs?: (testCodes: string[]) => void;
}

export const SmartClinicalAiModal: React.FC<SmartClinicalAiModalProps> = ({
  isOpen,
  onClose,
  onAdoptDiagnosis,
  onAddLabs
}) => {
  const {
    activeAiAssessment,
    aiClinicalLoading,
    selectedQueueEntry,
    language
  } = useClinic();

  if (!isOpen) return null;

  const entry = selectedQueueEntry;
  const assessment = activeAiAssessment;

  const handleApplyDiagnosis = (diag: string) => {
    if (onAdoptDiagnosis) {
      const plan = `Curative clinical regimen for ${diag}. Maintain hydration, monitor vital signs, and re-evaluate in 48 hours.`;
      onAdoptDiagnosis(diag, plan);
    }
    onClose();
  };

  const handleApplyRecommendedLabs = () => {
    if (onAddLabs) {
      onAddLabs(['WIDAL', 'BF_MALARIA', 'STOOL_EXAM']);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl my-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-800 text-white">
              <Sparkles className="w-4 h-4 text-teal-200" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>{language === 'am' ? 'AI ክሊኒካል ረዳትና የምርመራ ድጋፍ' : 'Smart Clinical AI Diagnostic Co-Pilot'}</span>
                <span className="text-[10px] font-mono font-bold bg-teal-100 text-teal-900 px-2 py-0.5 rounded-full">
                  Gemini 3.8 Flash
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                {entry?.student.fullName} ({entry?.student.studentId}) · {entry?.student.department}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 cursor-pointer p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {aiClinicalLoading ? (
          <div className="py-16 text-center space-y-3">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-teal-800 border-t-transparent" />
            <p className="text-xs font-semibold text-slate-700">
              {language === 'am' ? 'ክሊኒካል መረጃዎች እና ምልክቶች በ AI እየተተነተኑ ነው...' : 'Analyzing vitals, symptom patterns, and student allergy safety...'}
            </p>
            <p className="text-[11px] text-slate-400">Cross-referencing Mekdela Amba University clinical guidelines</p>
          </div>
        ) : assessment ? (
          <div className="mt-4 space-y-4 max-h-[70vh] overflow-y-auto pr-1 text-xs">
            {/* Acuity & Allergy Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* NEWS2 Card */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 text-xs flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-teal-700" />
                    <span>Acuity Score (NEWS2)</span>
                  </span>
                  <span className={`font-mono font-bold px-2 py-0.5 rounded text-[11px] ${
                    entry?.news2?.riskLevel === 'HIGH' ? 'bg-rose-100 text-rose-800' :
                    entry?.news2?.riskLevel === 'MEDIUM' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    Score: {entry?.news2?.totalScore || 0} ({entry?.news2?.riskLevel || 'LOW'})
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  {entry?.news2?.recommendation}
                </p>
              </div>

              {/* Allergy Warning Card */}
              <div className={`rounded-xl border p-3.5 space-y-1 ${
                assessment.contraindicationWarnings.some(w => w.includes('CRITICAL'))
                  ? 'border-rose-200 bg-rose-50/60'
                  : 'border-slate-200 bg-slate-50/70'
              }`}>
                <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                  <span>Drug & Allergy Safety</span>
                </div>
                <div className="space-y-1">
                  {assessment.contraindicationWarnings.map((warn, i) => (
                    <p key={i} className="text-[11px] text-slate-700 leading-tight">
                      {warn}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Differential Diagnoses */}
            <div>
              <h3 className="font-bold text-slate-900 text-xs mb-2">
                {language === 'am' ? 'የተጠረጠሩ የበሽታ አይነቶች (Differential Diagnoses)' : 'Ranked Differential Diagnoses'}
              </h3>
              <div className="space-y-2">
                {assessment.differentialDiagnoses.map((diff, idx) => (
                  <div key={idx} className="flex items-start justify-between rounded-lg border border-slate-200 bg-white p-3 hover:border-teal-700 transition-colors">
                    <div className="space-y-1 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-xs">{diff.diagnosis}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          diff.confidence === 'HIGH' ? 'bg-emerald-50 text-emerald-700' :
                          diff.confidence === 'MODERATE' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {diff.confidence} CONFIDENCE
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">{diff.rationale}</p>
                    </div>

                    <button
                      onClick={() => handleApplyDiagnosis(diff.diagnosis)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded border border-teal-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {language === 'am' ? 'ምረጥ' : 'Select'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Red Flags Alert */}
            {assessment.redFlags.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-xs text-amber-900">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                  <span>Clinical Red Flags to Monitor</span>
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-amber-900">
                  {assessment.redFlags.map((flag, idx) => (
                    <li key={idx}>{flag}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommended Workup */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800">
                  <FlaskConical className="w-3.5 h-3.5 text-purple-700" />
                  <span>Recommended Diagnostic Workup</span>
                </div>
                <button
                  onClick={handleApplyRecommendedLabs}
                  className="text-[11px] font-semibold text-purple-800 hover:text-purple-900 cursor-pointer"
                >
                  + Add Standard Labs to Order
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {assessment.recommendedWorkup.map((lab, i) => (
                  <span key={i} className="rounded bg-purple-50 text-purple-900 border border-purple-100 px-2 py-0.5 text-[11px] font-medium">
                    {lab}
                  </span>
                ))}
              </div>
            </div>

            {/* Exam Excuse Evaluation */}
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-teal-900 flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-teal-700" />
                  <span>Senate Legislation Art 48 Medical Excuse Evaluation</span>
                </span>
                <span className="text-xs font-mono font-bold text-teal-900">
                  {assessment.examExcuseEvaluation.eligible ? `Eligible (${assessment.examExcuseEvaluation.recommendedDays} Days)` : 'Ineligible'}
                </span>
              </div>
              <p className="text-[11px] text-teal-800">
                {assessment.examExcuseEvaluation.academicImpactNote}
              </p>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-400">
            No active case analysis. Select a student and click AI Diagnosis.
          </div>
        )}

        {/* Modal Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-[11px] text-slate-400 italic">
            Clinical Decision Support for licensed medical personnel only.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
          >
            {language === 'am' ? 'ዝጋ' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
