import React from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  Users,
  Clock,
  Bed,
  FileCheck2,
  AlertTriangle,
  FlaskConical,
  ArrowRight,
  Stethoscope,
  ShieldCheck,
  Activity,
  HeartPulse,
  Thermometer,
  MapPin,
  Ambulance,
  Droplet,
  Sparkles,
  Waves,
  Building
} from 'lucide-react';
import { CAMPUS_DISEASE_SURVEILLANCE } from '../data/initialData';

interface DashboardViewProps {
  onOpenRegisterModal: () => void;
  onOpenExcuseModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenRegisterModal,
  onOpenExcuseModal
}) => {
  const {
    t,
    language,
    queue,
    beds,
    certificates,
    inventory,
    dormClusters,
    bloodDonors,
    ambulances,
    setActiveTab,
    setSelectedQueueId
  } = useClinic();

  const waitingCount = queue.filter(q => q.status === 'WAITING_TRIAGE' || q.status === 'TRIAGED').length;
  const occupiedBeds = beds.filter(b => b.status === 'OCCUPIED').length;
  const lowStockCount = inventory.filter(i => i.stockQuantity <= i.minimumThreshold).length;
  const labPendingCount = queue.reduce((acc, q) => {
    return acc + (q.consultation?.labTests.filter(l => l.status === 'PENDING').length || 0);
  }, 0);

  const urgentQueue = queue.filter(q => q.priority === 'EMERGENCY' || q.priority === 'URGENT');
  const outbreakAlertCount = dormClusters.filter(d => d.riskLevel === 'OUTBREAK_ALERT').length;
  const readyAmbulances = ambulances.filter(a => a.status === 'STATIONED_READY').length;
  const availableBloodDonors = bloodDonors.filter(d => d.eligible).length;

  return (
    <div className="space-y-8">
      {/* Campus Clinic Hero Banner */}
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center p-6 lg:col-span-7 lg:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
              <MapPin className="w-3.5 h-3.5" />
              <span>{language === 'am' ? 'መቅደላ አምባ ዩኒቨርሲቲ · የቱሉ አውሊያና ዋናው ግቢ ክሊኒክ' : 'Mekdela Amba University · Tulu Awulia Campus Clinic'}</span>
            </div>

            <h1 className="mt-2 text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900">
              {language === 'am'
                ? 'የተማሪዎች ጤና ክብካቤ እና ክሊኒክ አስተዳደር ሥርዓት'
                : 'Student Health & Clinical Operations System'}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 max-w-xl">
              {language === 'am'
                ? 'በመቅደላ አምባ ዩኒቨርሲቲ ተማሪዎች ፈጣን የቅበላ፣ የህክምና ምርመራ፣ የፈተና ሕክምና ማስረጃ ማረጋገጫ፣ የላብራቶሪ ምርመራ እና የመድኃኒት አቅርቦት የሚያስተዳድር የተዋሃደ ሥርዓት።'
                : 'Centralized clinical hub handling campus student triage, fast electronic consultation, verified academic exam medical excuse certificates, lab results, and pharmacy inventory.'}
            </p>

            {/* Quick Action Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setActiveTab('TRIAGE_QUEUE')}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md transition-colors cursor-pointer shadow-sm"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{language === 'am' ? 'ሰልፍ ተመልከት' : 'Manage Queue'}</span>
              </button>

              <button
                onClick={() => setActiveTab('CAMPUS_SURVEILLANCE')}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                <Activity className="w-3.5 h-3.5 text-teal-700" />
                <span>{language === 'am' ? 'ወረርሽኝ ራዳር' : 'Outbreak Radar'}</span>
              </button>

              <button
                onClick={() => setActiveTab('EMERGENCY_DISPATCH')}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                <Ambulance className="w-3.5 h-3.5 text-rose-700" />
                <span>{language === 'am' ? 'አምቡላንስና ደም' : 'EMS & Blood'}</span>
              </button>

              <button
                onClick={onOpenExcuseModal}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>{language === 'am' ? 'የፈተና ማስረጃ' : 'Exam Excuse'}</span>
              </button>
            </div>
          </div>

          <div className="relative h-64 lg:h-auto lg:col-span-5 bg-slate-100">
            <img
              src="/src/assets/images/mau_clinic_campus_1791459278920.jpg"
              alt="Mekdela Amba University Campus Health Center"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent lg:hidden" />
            <div className="absolute bottom-3 left-3 lg:bottom-4 lg:left-4 rounded bg-white/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-slate-800 border border-slate-200/80">
              {language === 'am' ? 'የተማሪዎች ክሊኒክ ሕንፃ' : 'MAU Student Clinic Center'}
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row (Expanded with Outbreak & EMS KPIs) */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">{t.statTodayVisits}</span>
            <Users className="w-4 h-4 text-teal-700" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            42
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {language === 'am' ? '+12 ከትላንት' : '+12 vs yesterday'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">{t.statWaitingQueue}</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            {waitingCount}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {language === 'am' ? 'አማካይ ቆይታ 12 ደቂቃ' : 'Avg wait 12 mins'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">{t.statActiveWards}</span>
            <Bed className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            {occupiedBeds} <span className="text-sm font-normal text-slate-400">/ 6</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {occupiedBeds > 0 ? (language === 'am' ? 'የደም ስር ፈሳሽ ክትትል' : 'IV drip observation') : (language === 'am' ? 'ክፍት አልጋዎች አሉ' : 'Beds available')}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">{t.statExcusesIssued}</span>
            <FileCheck2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            {certificates.length}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {language === 'am' ? 'የተረጋገጡ ማስረጃዎች' : 'Verified QR codes'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 cursor-pointer hover:border-rose-300 transition-colors" onClick={() => setActiveTab('CAMPUS_SURVEILLANCE')}>
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">{language === 'am' ? 'የወረርሽኝ ዞኖች' : 'Outbreak Zones'}</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-rose-700 tabular-nums">
            {outbreakAlertCount} <span className="text-xs font-normal text-slate-400">Alert</span>
          </div>
          <p className="mt-1 text-xs text-rose-600">
            Block 15 (Enteric Alert)
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 cursor-pointer hover:border-teal-300 transition-colors" onClick={() => setActiveTab('EMERGENCY_DISPATCH')}>
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">{language === 'am' ? 'አምቡላንስ / ደም' : 'Fleet / Blood'}</span>
            <Ambulance className="w-4 h-4 text-teal-700" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            {readyAmbulances} <span className="text-xs font-normal text-slate-400">Ready / {availableBloodDonors} Donors</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Standby for transfer
          </p>
        </div>
      </div>

      {/* Main Grid: Urgent Triage Patients & Campus Health Surveillance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Urgent & Active Triage Board */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {language === 'am' ? 'አስቸኳይ እና ቀዳሚ የህክምና ሰልፍ' : 'Priority Triage & Active Queue'}
              </h2>
              <p className="text-xs text-slate-500">
                {language === 'am' ? 'በቀይ እና በቢጫ የተመደቡ ተማሪዎች ቅድሚያ ያገኛሉ (NEWS2)' : 'Priority acuity scoring with NEWS2 Early Warning'}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('TRIAGE_QUEUE')}
              className="flex items-center gap-1 text-xs font-semibold text-teal-800 hover:text-teal-900 cursor-pointer"
            >
              <span>{language === 'am' ? 'ሙሉ ሰልፍ' : 'View all'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {urgentQueue.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">
                {language === 'am' ? 'በአሁኑ ወቅት አስቸኳይ ተማሪ የለም' : 'No urgent queue items.'}
              </p>
            ) : (
              urgentQueue.map(item => (
                <div key={item.id} className="flex flex-col py-3.5 sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                        {item.ticketNumber}
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        {language === 'am' && item.student.fullNameAmharic ? item.student.fullNameAmharic : item.student.fullName}
                      </span>
                      <span className="text-xs text-slate-500">
                        ({item.student.studentId})
                      </span>
                      {item.priority === 'EMERGENCY' ? (
                        <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                          {language === 'am' ? 'ድንገተኛ' : 'Emergency'}
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          {language === 'am' ? 'አስቸኳይ' : 'Urgent'}
                        </span>
                      )}

                      {/* NEWS2 Indicator */}
                      {item.news2 && item.news2.riskLevel === 'HIGH' && (
                        <span className="text-[10px] font-mono font-bold bg-rose-800 text-white px-1.5 py-0.5 rounded">
                          NEWS2: {item.news2.totalScore}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-1">
                      {item.chiefComplaintSummary}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span>{item.student.department} · Year {item.student.yearOfStudy}</span>
                      <span>·</span>
                      <span>{item.student.dormBlock}</span>
                      {item.vitals && (
                        <>
                          <span>·</span>
                          <span className="font-mono tabular-nums text-slate-700">
                            {item.vitals.temperature}°C / {item.vitals.bpSystolic}/{item.vitals.bpDiastolic} mmHg
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedQueueId(item.id);
                        setActiveTab('CONSULTATION');
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {language === 'am' ? 'ምርመራ ክፈት' : 'Open Chart'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Campus Epidemiological Surveillance */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {language === 'am' ? 'የግቢው የጤና ቅኝት እና ተደጋጋሚ ህመሞች' : 'Campus Disease Surveillance'}
              </h2>
              <p className="text-xs text-slate-500">
                {language === 'am' ? 'በዚህ ሳምንት የተመዘገቡ ዋና ዋና የበሽታ ዓይነቶች' : 'Weekly incident patterns at Mekdela Amba University'}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('CAMPUS_SURVEILLANCE')}
              className="text-xs font-semibold text-teal-800 hover:text-teal-900 cursor-pointer"
            >
              GIS Radar →
            </button>
          </div>

          <div className="space-y-2.5">
            {CAMPUS_DISEASE_SURVEILLANCE.map((item, idx) => (
              <div key={idx} className="rounded-lg border border-slate-100 bg-slate-50/60 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">{item.disease}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-900 tabular-nums">
                      {item.casesThisWeek} {language === 'am' ? 'ተማሪዎች' : 'cases'}
                    </span>
                    <span className={`text-[11px] font-semibold ${item.trend.startsWith('+') ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {item.trend}
                    </span>
                  </div>
                </div>
                <p className="mt-1 text-[11px] text-slate-500">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-teal-50 border border-teal-100 p-3 text-xs text-teal-900">
            <div className="flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-4 h-4 text-teal-700" />
              <span>{language === 'am' ? 'የክሊኒክ ዳይሬክቶሬት ማስታወሻ' : 'Directorate Clinical Notice'}</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-teal-800">
              {language === 'am'
                ? 'የአጋማሽ ፈተና ወቅት በመሆኑ የጨጓራ ህመም እና የድካም ራስ ምታት አቤቱታዎች ጨምረዋል። የምግብ ቤት ቁጥጥር እና የንፁህ መጠጥ ውሃ ፍተሻ በየብሎኩ እየተካሄደ ነው።'
                : 'Mid-term exams have increased gastritis and stress tension headache presentations. Routine food hygiene and potable water chlorine testing underway across dining blocks.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
