import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import type { QueueStatus, TriagePriority, Vitals } from '../types/clinic';
import {
  Search,
  Clock,
  Stethoscope,
  HeartPulse,
  AlertCircle,
  CheckCircle2,
  Plus,
  UserPlus,
  Phone,
  Bed,
  MapPin,
  Flame,
  Volume2
} from 'lucide-react';

interface TriageQueueViewProps {
  onOpenRegisterModal: () => void;
}

export const TriageQueueView: React.FC<TriageQueueViewProps> = ({ onOpenRegisterModal }) => {
  const {
    t,
    language,
    queue,
    updateVitals,
    callToDoctor,
    setActiveTab,
    setSelectedQueueId
  } = useClinic();

  const [searchFilter, setSearchFilter] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [vitalsModalQueueId, setVitalsModalQueueId] = useState<string | null>(null);

  // Form state for vitals recording
  const [formBpSys, setFormBpSys] = useState(120);
  const [formBpDia, setFormBpDia] = useState(80);
  const [formPulse, setFormPulse] = useState(78);
  const [formTemp, setFormTemp] = useState(37.0);
  const [formWeight, setFormWeight] = useState(60);
  const [formSpo2, setFormSpo2] = useState(98);
  const [formPain, setFormPain] = useState(4);

  const filteredQueue = queue.filter(item => {
    const matchesSearch =
      item.student.fullName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.student.studentId.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.student.department.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.student.dormBlock.toLowerCase().includes(searchFilter.toLowerCase());

    if (!matchesSearch) return false;
    if (selectedStatus === 'ALL') return true;
    if (selectedStatus === 'WAITING') return item.status === 'WAITING_TRIAGE' || item.status === 'TRIAGED';
    if (selectedStatus === 'DOCTOR') return item.status === 'WITH_DOCTOR';
    if (selectedStatus === 'LAB_PHARM') return item.status === 'LAB_PENDING' || item.status === 'PHARMACY_PENDING';
    if (selectedStatus === 'WARD') return item.status === 'OBSERVATION';
    return item.status === selectedStatus;
  });

  const handleOpenVitals = (queueId: string) => {
    const entry = queue.find(q => q.id === queueId);
    if (entry?.vitals) {
      setFormBpSys(entry.vitals.bpSystolic);
      setFormBpDia(entry.vitals.bpDiastolic);
      setFormPulse(entry.vitals.pulseRate);
      setFormTemp(entry.vitals.temperature);
      setFormWeight(entry.vitals.weight);
      setFormSpo2(entry.vitals.spo2);
      setFormPain(entry.vitals.painScale);
    } else {
      setFormBpSys(120);
      setFormBpDia(80);
      setFormPulse(78);
      setFormTemp(37.0);
      setFormWeight(60);
      setFormSpo2(98);
      setFormPain(3);
    }
    setVitalsModalQueueId(queueId);
  };

  const handleSaveVitals = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vitalsModalQueueId) return;

    const recordedVitals: Vitals = {
      bpSystolic: Number(formBpSys),
      bpDiastolic: Number(formBpDia),
      pulseRate: Number(formPulse),
      temperature: Number(formTemp),
      weight: Number(formWeight),
      spo2: Number(formSpo2),
      painScale: Number(formPain),
      recordedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    updateVitals(vitalsModalQueueId, recordedVitals);
    setVitalsModalQueueId(null);
  };

  const getStatusLabel = (status: QueueStatus) => {
    switch (status) {
      case 'WAITING_TRIAGE': return language === 'am' ? 'ቅበላ በመጠባበቅ' : 'Waiting Triage';
      case 'TRIAGED': return language === 'am' ? 'ምልክት ተመዝግቧል' : 'Triaged';
      case 'WITH_DOCTOR': return language === 'am' ? 'ሐኪም ጋር' : 'With Doctor';
      case 'LAB_PENDING': return language === 'am' ? 'ላብራቶሪ' : 'Lab Pending';
      case 'PHARMACY_PENDING': return language === 'am' ? 'ፋርማሲ' : 'Rx Dispensing';
      case 'OBSERVATION': return language === 'am' ? 'አልጋ ላይ' : 'Observation';
      case 'DISCHARGED': return language === 'am' ? 'የተጠናቀቀ' : 'Discharged';
      case 'REFERRED': return language === 'am' ? 'ሪፈር የተላከ' : 'Referred';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            {language === 'am' ? 'የተማሪዎች ቅበላ እና ሰልፍ (Triage Desk)' : 'Student Triage & Queue Desk'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'am'
              ? 'የተማሪዎች የደም ግፊት፣ የሰውነት ሙቀት፣ የልብ ምት እና የአስቸኳይ ደረጃ መመዝገቢያ'
              : 'Vital signs intake, priority scoring, and outpatient queue routing.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenRegisterModal}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{language === 'am' ? '+ አዲስ ተማሪ አስመዝግብ' : '+ Register Student'}</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder={language === 'am' ? 'የተማሪ መታወቂያ፣ ስም ወይም ብሎክ ፈልግ...' : 'Search student ID, name, or block...'}
            className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-teal-700 focus:outline-none"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'ALL', labelEn: 'All Students', labelAm: 'ሁሉም' },
            { id: 'WAITING', labelEn: 'In Queue', labelAm: 'በሰልፍ ላይ' },
            { id: 'DOCTOR', labelEn: 'In OPD Room', labelAm: 'ሐኪም ዘንድ' },
            { id: 'LAB_PHARM', labelEn: 'Lab & Rx', labelAm: 'ላብና ፋርማሲ' },
            { id: 'WARD', labelEn: 'In Ward Bed', labelAm: 'አልጋ ላይ' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedStatus(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedStatus === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {language === 'am' ? tab.labelAm : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50/75 text-slate-600 font-semibold">
              <tr>
                <th className="px-4 py-3">{t.thTicket}</th>
                <th className="px-4 py-3">{t.thStudent}</th>
                <th className="px-4 py-3">{t.thDept}</th>
                <th className="px-4 py-3">{t.thVitals}</th>
                <th className="px-4 py-3">{t.thComplaint}</th>
                <th className="px-4 py-3">{t.thPriority}</th>
                <th className="px-4 py-3">{t.thStatus}</th>
                <th className="px-4 py-3 text-right">{t.thAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredQueue.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    {t.noPatients}
                  </td>
                </tr>
              ) : (
                filteredQueue.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                    {/* Ticket */}
                    <td className="px-4 py-3.5 whitespace-nowrap font-mono font-bold text-slate-900">
                      {item.ticketNumber}
                    </td>

                    {/* Student */}
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-slate-900 whitespace-nowrap">
                        {language === 'am' && item.student.fullNameAmharic ? item.student.fullNameAmharic : item.student.fullName}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {item.student.studentId} · {item.student.gender === 'M' ? (language === 'am' ? 'ወንድ' : 'Male') : (language === 'am' ? 'ሴት' : 'Female')} ({item.student.age})
                      </div>
                    </td>

                    {/* Dept */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-medium text-slate-800">{item.student.department}</div>
                      <div className="text-[11px] text-slate-500">Year {item.student.yearOfStudy} · {item.student.dormBlock}</div>
                    </td>

                    {/* Vitals */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {item.vitals ? (
                        <div className="space-y-0.5 font-mono text-[11px]">
                          <div className="flex items-center gap-1.5">
                            <span className="text-slate-500">BP:</span>
                            <span className="font-semibold text-slate-900">{item.vitals.bpSystolic}/{item.vitals.bpDiastolic}</span>
                            <span className="text-slate-400">mmHg</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-slate-500">Temp:</span>
                            <span className={`font-semibold ${item.vitals.temperature >= 38.0 ? 'text-rose-600' : 'text-slate-900'}`}>
                              {item.vitals.temperature}°C
                            </span>
                            <span className="text-slate-500">· HR:</span>
                            <span className="font-semibold text-slate-900">{item.vitals.pulseRate} bpm</span>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleOpenVitals(item.id)}
                          className="px-2.5 py-1 text-[11px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded hover:bg-teal-100 cursor-pointer"
                        >
                          {language === 'am' ? '+ ምልክት መዝግብ' : '+ Record Vitals'}
                        </button>
                      )}
                    </td>

                    {/* Complaint */}
                    <td className="px-4 py-3.5 max-w-xs">
                      <p className="text-slate-700 line-clamp-2 text-xs">
                        {item.chiefComplaintSummary}
                      </p>
                    </td>

                    {/* Priority */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {item.priority === 'EMERGENCY' && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                          <Flame className="w-3 h-3" />
                          <span>{language === 'am' ? 'ድንገተኛ' : 'Emergency'}</span>
                        </span>
                      )}
                      {item.priority === 'URGENT' && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          <AlertCircle className="w-3 h-3" />
                          <span>{language === 'am' ? 'አስቸኳይ' : 'Urgent'}</span>
                        </span>
                      )}
                      {item.priority === 'STANDARD' && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          <span>{language === 'am' ? 'መደበኛ' : 'Standard'}</span>
                        </span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="text-xs font-semibold text-slate-800">
                        {getStatusLabel(item.status)}
                      </span>
                      {item.doctorRoom && (
                        <div className="text-[11px] text-teal-700 font-medium">{item.doctorRoom}</div>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenVitals(item.id)}
                          title="Edit Vitals"
                          className="px-2 py-1 text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                        >
                          {language === 'am' ? 'ምልክት' : 'Vitals'}
                        </button>

                        {item.status !== 'WITH_DOCTOR' && (
                          <button
                            onClick={() => callToDoctor(item.id, 'OPD Room 1')}
                            title="Call to Doctor"
                            className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 rounded cursor-pointer"
                          >
                            <Volume2 className="w-3 h-3" />
                            <span>{language === 'am' ? 'ጥራ' : 'Call'}</span>
                          </button>
                        )}

                        <button
                          onClick={() => {
                            setSelectedQueueId(item.id);
                            setActiveTab('CONSULTATION');
                          }}
                          className="px-2.5 py-1 text-[11px] font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded cursor-pointer"
                        >
                          {language === 'am' ? 'ምርመራ' : 'Consult'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vitals Recording Modal */}
      {vitalsModalQueueId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {language === 'am' ? 'የተማሪ የሰውነት ምልክቶች (Vital Signs)' : 'Record Student Vitals'}
                </h3>
                <p className="text-xs text-slate-500">
                  {queue.find(q => q.id === vitalsModalQueueId)?.student.fullName} ({queue.find(q => q.id === vitalsModalQueueId)?.student.studentId})
                </p>
              </div>
              <button
                onClick={() => setVitalsModalQueueId(null)}
                className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveVitals} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Blood Pressure (Systolic)</label>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="number"
                      required
                      value={formBpSys}
                      onChange={(e) => setFormBpSys(Number(e.target.value))}
                      className="w-full rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                    />
                    <span className="text-xs text-slate-400">mmHg</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">Blood Pressure (Diastolic)</label>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="number"
                      required
                      value={formBpDia}
                      onChange={(e) => setFormBpDia(Number(e.target.value))}
                      className="w-full rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                    />
                    <span className="text-xs text-slate-400">mmHg</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Body Temp (°C)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formTemp}
                    onChange={(e) => setFormTemp(Number(e.target.value))}
                    className={`mt-1 w-full rounded border px-3 py-1.5 text-xs ${
                      formTemp >= 38.0 ? 'border-rose-400 bg-rose-50 text-rose-900 font-bold' : 'border-slate-200 text-slate-900'
                    }`}
                  />
                  {formTemp >= 38.0 && (
                    <span className="text-[10px] text-rose-600 font-semibold">{language === 'am' ? 'ከፍተኛ ትኩሳት!' : 'Fever Alert!'}</span>
                  )}
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">Pulse Rate (bpm)</label>
                  <input
                    type="number"
                    required
                    value={formPulse}
                    onChange={(e) => setFormPulse(Number(e.target.value))}
                    className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">SpO2 Oxygen (%)</label>
                  <input
                    type="number"
                    required
                    value={formSpo2}
                    onChange={(e) => setFormSpo2(Number(e.target.value))}
                    className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Weight (kg)</label>
                  <input
                    type="number"
                    value={formWeight}
                    onChange={(e) => setFormWeight(Number(e.target.value))}
                    className="mt-1 w-full rounded border border-slate-200 px-3 py-1.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">Pain Severity (0 - 10)</label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={formPain}
                    onChange={(e) => setFormPain(Number(e.target.value))}
                    className="mt-2 w-full accent-teal-700"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>None (0)</span>
                    <span className="font-bold text-teal-800">{formPain} / 10</span>
                    <span>Severe (10)</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setVitalsModalQueueId(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                >
                  {language === 'am' ? 'ሰርዝ' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md cursor-pointer"
                >
                  {language === 'am' ? 'ምልክቶችን መዝግብ' : 'Save Vitals'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
