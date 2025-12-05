import React, { useState } from 'react';
import { ClinicProvider, useClinic } from './context/ClinicContext';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { TriageQueueView } from './components/TriageQueueView';
import { DoctorConsultationView } from './components/DoctorConsultationView';
import { MedicalCertificateView } from './components/MedicalCertificateView';
import { LaboratoryView } from './components/LaboratoryView';
import { PharmacyView } from './components/PharmacyView';
import { ObservationWardView } from './components/ObservationWardView';
import { CampusSurveillanceView } from './components/CampusSurveillanceView';
import { EmergencyDispatchView } from './components/EmergencyDispatchView';
import { StudentPortalView } from './components/StudentPortalView';
import { NewStudentModal } from './components/NewStudentModal';
import { ExcuseSlipModal } from './components/ExcuseSlipModal';

// NEW IMPORTS FOR ADMIN
import { LoginView } from './components/LoginView';
import { AdminDashboardView } from './components/AdminDashboardView';

function ClinicMain() {
  const { activeTab, language } = useClinic();
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isExcuseOpen, setIsExcuseOpen] = useState(false);
  const [excuseStudentId, setExcuseStudentId] = useState<string | undefined>(undefined);

  const handleOpenExcuse = (studentId?: string) => {
    setExcuseStudentId(studentId);
    setIsExcuseOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      {/* Top Bar adhering to Universal Contract */}
      <Navbar onOpenRegisterModal={() => setIsRegisterOpen(true)} />

      {/* Main Viewport Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'DASHBOARD' && (
          <DashboardView
            onOpenRegisterModal={() => setIsRegisterOpen(true)}
            onOpenExcuseModal={() => handleOpenExcuse()}
          />
        )}

        {activeTab === 'TRIAGE_QUEUE' && (
          <TriageQueueView onOpenRegisterModal={() => setIsRegisterOpen(true)} />
        )}

        {activeTab === 'CONSULTATION' && (
          <DoctorConsultationView onOpenExcuseModal={handleOpenExcuse} />
        )}

        {activeTab === 'EXAM_CERTIFICATES' && (
          <MedicalCertificateView onOpenExcuseModal={() => handleOpenExcuse()} />
        )}

        {activeTab === 'LABORATORY' && (
          <LaboratoryView />
        )}

        {activeTab === 'PHARMACY' && (
          <PharmacyView />
        )}

        {activeTab === 'OBSERVATION_WARD' && (
          <ObservationWardView />
        )}

        {activeTab === 'CAMPUS_SURVEILLANCE' && (
          <CampusSurveillanceView />
        )}

        {activeTab === 'EMERGENCY_DISPATCH' && (
          <EmergencyDispatchView />
        )}

        {activeTab === 'STUDENT_PORTAL' && (
          <StudentPortalView />
        )}

        {/* --- NEW ADMIN ROUTE --- */}
        {activeTab === 'ADMIN' && (
          localStorage.getItem('mau_admin_token') ? <AdminDashboardView /> : <LoginView />
        )}
      </main>

      {/* Quiet Footer with Institutional Details */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">Mekdela Amba University</span>
            <span>·</span>
            <span>መቅደላ አምባ ዩኒቨርሲቲ የተማሪዎች ጤና አገልግሎት ዳይሬክቶሬት</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Tulu Awulia & Main Campus Infirmary</span>
            <span>·</span>
            <span>South Wollo, Ethiopia</span>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <NewStudentModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />

      <ExcuseSlipModal
        isOpen={isExcuseOpen}
        onClose={() => setIsExcuseOpen(false)}
        defaultStudentId={excuseStudentId}
      />
    </div>
  );
}

export default function App() {
  return (
    <ClinicProvider>
      <ClinicMain />
    </ClinicProvider>
  );
}
