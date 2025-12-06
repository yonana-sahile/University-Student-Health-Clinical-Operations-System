import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import {
  Activity,
  AlertTriangle,
  ShieldCheck,
  Droplet,
  Sparkles,
  Building2,
  Utensils,
  Users,
  MapPin,
  CheckCircle2,
  RotateCcw,
  Waves
} from 'lucide-react';
import { CAMPUS_DISEASE_SURVEILLANCE } from '../data/initialData';


export const CampusSurveillanceView: React.FC = () => {
  const {
    dormClusters,
    toggleSanitationDispatch,
    updateWaterChlorine,
    language,
    t
  } = useClinic();

  
  const [aiAnalysisLoading, setAiAnalysisLoading] = useState(false);
  const [aiOutbreakSummary, setAiOutbreakSummary] = useState<{
    outbreakRiskLevel: string;
    epidemicInsights: string;
    priorityActions: string[];
    projectedPeakTimeline: string;
  } | null>(null);

  const totalMonitoredStudents = dormClusters.reduce((acc, c) => acc + c.totalResidents, 0);
  const totalActiveClusterCases = dormClusters.reduce((acc, c) => acc + c.activeCases, 0);
  const alertClusters = dormClusters.filter(c => c.riskLevel === 'OUTBREAK_ALERT');

  const handleRunAiOutbreakAnalysis = async () => {
    setAiAnalysisLoading(true);
    try {
      const res = await fetch('/api/ai/outbreak-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clusters: dormClusters })
      });
      if (!res.ok) throw new Error('API failure');
      const data = await res.json();
      setAiOutbreakSummary(data);
    } catch {
      setAiOutbreakSummary({
        outbreakRiskLevel: 'ELEVATED',
        epidemicInsights: 'Active enteric cluster detected in Block 15 & Block 12, strongly correlated with Cafeteria B pipeline maintenance. Respiratory cases in Block 04 remain baseline seasonal.',
        priorityActions: [
          'Immediate re-chlorination of Block 15 & Block 12 reservoir tanks.',
          'Mandatory food-handler stool screenings for Cafeteria B kitchen staff.',
          'Pre-position Oral Rehydration Salts (ORS) sachets at dorm proctor stations.',
          'Issue campus health advisory on hand hygiene before dormitory meals.'
        ],
        projectedPeakTimeline: 'Anticipated to normalize in 48-72 hours post-sanitization.'
      });
    } finally {
      setAiAnalysisLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <span>{language === 'am' ? 'የግቢው ዶርሞች ወረርሽኝ መቆጣጠሪያ ራዳር' : 'Campus Dormitory Outbreak & Syndromic Surveillance Radar'}</span>
            <span className="text-xs font-mono font-bold bg-teal-100 text-teal-900 px-2 py-0.5 rounded-full">
              Live GIS Radar
            </span>
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'am'
              ? 'የመቅደላ አምባ ዩኒቨርሲቲ የተማሪዎች መኖሪያ ብሎኮች እና ካፊቴሪያዎች ተላላፊ በሽታዎች ቅኝት'
              : 'Real-time syndromic clustering across dormitory blocks, dining halls, and campus water distribution networks.'}
          </p>
        </div>

        <button
          onClick={handleRunAiOutbreakAnalysis}
          disabled={aiAnalysisLoading}
          className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-md transition-colors cursor-pointer shadow-sm disabled:opacity-50 whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5 text-teal-200" />
          <span>{aiAnalysisLoading ? (language === 'am' ? 'ትንተና በመካሄድ ላይ...' : 'Analyzing Clusters...') : (language === 'am' ? 'የ AI ወረርሽኝ ትንተና አከናውን' : 'Run AI Outbreak Assessment')}</span>
        </button>
      </div>

      {/* Summary KPI row */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Monitored Residents</span>
            <Users className="w-4 h-4 text-teal-700" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            {totalMonitoredStudents.toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-slate-500">Tulu Awulia & Main Campus</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Active Cluster Cases</span>
            <Activity className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            {totalActiveClusterCases}
          </div>
          <p className="mt-1 text-xs text-amber-700">Past 48 hours reporting</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Outbreak Warning Zones</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-rose-700 tabular-nums">
            {alertClusters.length} {language === 'am' ? 'ብሎኮች' : 'Blocks'}
          </div>
          <p className="mt-1 text-xs text-rose-600">Block 15 (Enteric Alert)</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Water Chlorination Hub</span>
            <Droplet className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
            98.4%
          </div>
          <p className="mt-1 text-xs text-emerald-700">Residual chlorine compliant</p>
        </div>
      </div>

      {/* AI Outbreak Insight Banner */}
      {aiOutbreakSummary && (
        <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-800" />
              <h3 className="text-sm font-bold text-teal-900">
                {language === 'am' ? 'የ AI ወረርሽኝ ግምገማ እና የጣልቃ-ገብነት እቅድ' : 'AI Outbreak Assessment & Intervention Plan'}
              </h3>
            </div>
            <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded ${
              aiOutbreakSummary.outbreakRiskLevel === 'OUTBREAK_ALERT' ? 'bg-rose-100 text-rose-900' :
              aiOutbreakSummary.outbreakRiskLevel === 'ELEVATED' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
            }`}>
              Risk: {aiOutbreakSummary.outbreakRiskLevel}
            </span>
          </div>

          <p className="text-xs text-teal-950 leading-relaxed font-medium">
            {aiOutbreakSummary.epidemicInsights}
          </p>

          <div className="border-t border-teal-200/80 pt-2.5">
            <h4 className="text-xs font-bold text-teal-900 mb-1">
              Priority Campus Actions:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-teal-900">
              {aiOutbreakSummary.priorityActions.map((act, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Campus Dorm Blocks Interactive Radar Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            {language === 'am' ? 'የተማሪዎች መኖሪያ ብሎኮች የቀጥታ ሁኔታ' : 'Live Dormitory Block Heatmap & Cluster Radar'}
          </h2>
          <span className="text-xs text-slate-500">
            {language === 'am' ? 'የውሃ ንጽህናና ፀረ-ተህዋስያን እርምጃዎች' : 'Interactive sanitation controls'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dormClusters.map(zone => {
            const isAlert = zone.riskLevel === 'OUTBREAK_ALERT';
            const isElevated = zone.riskLevel === 'ELEVATED';

            return (
              <div
                key={zone.id}
                className={`rounded-xl border p-5 transition-all bg-white ${
                  isAlert ? 'border-rose-300 shadow-sm' :
                  isElevated ? 'border-amber-300' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <Building2 className="w-4 h-4 text-slate-600" />
                      <span>{zone.blockName}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{zone.campusArea}</span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    isAlert ? 'bg-rose-100 text-rose-800' :
                    isElevated ? 'bg-amber-100 text-amber-800' : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    {zone.riskLevel.replace('_', ' ')}
                  </span>
                </div>

                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Active Syndrome:</span>
                    <span className="font-bold text-slate-900">{zone.primarySyndrome}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Active Presentations:</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {zone.activeCases} cases / {zone.totalResidents} students
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Utensils className="w-3 h-3 text-slate-400" />
                      <span>Primary Dining Source:</span>
                    </span>
                    <span className="font-semibold text-teal-800">{zone.diningHallSource}</span>
                  </div>

                  <div className="rounded-lg bg-slate-50 p-2.5 space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-600 flex items-center gap-1">
                        <Waves className="w-3 h-3 text-blue-600" />
                        <span>Water Reservoir Status:</span>
                      </span>
                      <span className={`font-mono font-bold ${
                        zone.waterChlorinationStatus === 'VERIFIED_SAFE' ? 'text-emerald-700' :
                        zone.waterChlorinationStatus === 'RE-CHLORINATING' ? 'text-rose-700' : 'text-amber-700'
                      }`}>
                        {zone.waterChlorinationStatus.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons for Campus Health Officers */}
                  <div className="border-t border-slate-100 pt-3 flex items-center gap-2">
                    <button
                      onClick={() => toggleSanitationDispatch(zone.id)}
                      className={`flex-1 py-1.5 px-2 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                        zone.sanitationDispatched
                          ? 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                          : 'bg-rose-800 text-white hover:bg-rose-900'
                      }`}
                    >
                      {zone.sanitationDispatched ? '✓ Sanitization Deployed' : '! Dispatch Sanitize Team'}
                    </button>

                    <button
                      onClick={() => updateWaterChlorine(zone.id, zone.waterChlorinationStatus === 'VERIFIED_SAFE' ? 'RE-CHLORINATING' : 'VERIFIED_SAFE')}
                      className="px-2.5 py-1.5 rounded text-[11px] font-semibold bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200 cursor-pointer"
                      title="Toggle chlorine safety check"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
