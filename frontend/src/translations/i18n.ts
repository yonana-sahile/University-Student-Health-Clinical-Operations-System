export type Language = 'en' | 'am'; // FIXED: Added the missing | here

export const translations = {
  en: {
    systemName: "MAU CareSync",
    systemSubtitle: "Mekdela Amba University Student Clinic System",
    universityName: "Mekdela Amba University",
    clinicDepartment: "Student Health Services Directorate",
    tuluAwuliaCampus: "Tulu Awulia & Main Campus Clinic",

    // Nav tabs
    navDashboard: "Live Overview",
    navTriage: "Triage & Queue",
    navConsultation: "Doctor OPD",
    navCertificates: "Exam Excuses & Certs",
    navLaboratory: "Laboratory",
    navPharmacy: "Campus Pharmacy",
    navWard: "Observation Ward",
    navSurveillance: "Campus Outbreak Radar",
    navEmergency: "Ambulance & Blood Bank",
    navStudentPortal: "Student Self-Service",

    // Action buttons
    btnNewStudent: "Register Student",
    btnStartTriage: "Record Vitals",
    btnCallPatient: "Call Student",
    btnNewConsultation: "Start Consultation",
    btnOrderLab: "Request Lab Tests",
    btnIssuePrescription: "Write Rx",
    btnIssueCertificate: "Generate Exam Excuse",
    btnDispense: "Dispense Medication",
    btnAdmitBed: "Admit to Ward",
    btnDischargeBed: "Discharge Student",
    btnPrintSlip: "Print Official Slip",
    btnQuickSearch: "Search student ID, name, or block...",
    btnAiDiagnose: "AI Clinical Co-Pilot",
    btnDeanApprove: "Dean Authorization Stamp",
    btnBroadcastBlood: "Broadcast Emergency Blood Alert",
    btnDispatchSanitation: "Dispatch Sanitation Team",
    btnVerifyNow: "Verify Certificate Authenticity",

    // Priority badges
    emergency: "Emergency (Red)",
    urgent: "Urgent (Yellow)",
    standard: "Standard (Green)",

    // Statuses
    waitingTriage: "Awaiting Triage",
    triaged: "Triage Completed",
    withDoctor: "In Doctor Room",
    labPending: "Lab Investigations",
    pharmacyPending: "Awaiting Pharmacy",
    inObservation: "In Observation Bed",
    discharged: "Discharged / Outpatient",
    referred: "Hospital Referred",

    // Dashboard metrics
    statTodayVisits: "Today's Patient Visits",
    statWaitingQueue: "Students in Queue",
    statActiveWards: "Observation Beds",
    statExcusesIssued: "Exam Excuses Issued",
    statLowStockDrugs: "Low Stock Drugs",
    statLabPending: "Pending Lab Tests",
    statOutbreakRisk: "Campus Outbreak Alert",
    statBloodDonors: "Emergency Blood Donors",
    statAmbulanceReady: "Ambulances Standby",

    // Common diagnoses in campus
    gastritis: "Acute Gastritis / Peptic Discomfort",
    tonsillitis: "Acute Tonsillitis / Upper Resp. Infection",
    amoebiasis: "Amoebic Dysentery / Enteritis",
    typhoid: "Enteric (Typhoid) Fever Suspected",
    tensionHeadache: "Tension Headache / Exam Fatigue",
    sportsTrauma: "Soft Tissue Injury / Sports Sprain",
    dysmenorrhea: "Primary Severe Dysmenorrhea",
    malaria: "Clinical Malaria (P. falciparum/vivax)",

    // Certificate purpose
    purposeMidterm: "Missed Mid-Semester Examination",
    purposeFinal: "Missed Final Examination",
    purposeClass: "Academic Class Absence / Bed Rest",
    purposeLab: "Missed Practical / Laboratory Session",
    purposeSports: "Sports & Physical Exercise Exemption",

    // Table headers
    thTicket: "Ticket #",
    thStudent: "Student Info",
    thDept: "Department & Year",
    thVitals: "Vital Signs",
    thComplaint: "Chief Complaint",
    thPriority: "Triage Priority",
    thStatus: "Current Status",
    thAction: "Actions",

    // Smart features
    news2Acuity: "National Early Warning Score (NEWS2)",
    news2Low: "Low Risk (Routine Monitoring)",
    news2Med: "Medium Risk (Urgent Clinical Review)",
    news2High: "High Risk (Critical Emergency)",
    allergyWarningTitle: "Contraindication Alert!",
    allergyWarningMsg: "Patient has recorded allergy to",
    outbreakDormRadar: "Dormitory Syndromic Outbreak Radar",
    studentHealthPass: "Digital Student Health Pass & QR Token",
    deanAuthHeader: "Faculty Dean & Exam Board Verification",
    bloodBankHeader: "University Emergency Blood Donor Network",
    ambulanceTelemetry: "Campus Emergency Ambulance Hub & Referrals",

    // Messages
    noPatients: "No students currently in this queue status.",
    verifiedOfficial: "Mekdela Amba University Verified Medical Document",
  },
  am: {
    systemName: "ኤም.ኤ.ዩ ኬር ሲንክ",
    systemSubtitle: "የመቅደላ አምባ ዩኒቨርሲቲ የተማሪዎች ክሊኒክ ሥርዓት",
    universityName: "መቅደላ አምባ ዩኒቨርሲቲ",
    clinicDepartment: "የተማሪዎች ጤና አገልግሎት ዳይሬክቶሬት",
    tuluAwuliaCampus: "የቱሉ አውሊያና ዋናው ግቢ ክሊኒክ",

    // Nav tabs
    navDashboard: "አጠቃላይ እይታ",
    navTriage: "ቅበላና ሰልፍ (Triage)",
    navConsultation: "የሐኪም ምርመራ (OPD)",
    navCertificates: "የፈተና ሕክምና ፈቃድ",
    navLaboratory: "ላቦራቶሪ",
    navPharmacy: "የግቢው ፋርማሲ",
    navWard: "የማቆያ አልጋዎች",
    navSurveillance: "የወረርሽኝ መቆጣጠሪያ ራዳር",
    navEmergency: "አምቡላንስና ደም ባንክ",
    navStudentPortal: "የተማሪዎች ራስ-አገዝ ፖርታል",

    // Action buttons
    btnNewStudent: "አዲስ ተማሪ መዝግብ",
    btnStartTriage: "ምልክቶች መዝግብ",
    btnCallPatient: "ተማሪ ጥራ",
    btnNewConsultation: "ምርመራ ጀምር",
    btnOrderLab: "የላብራቶሪ ትዕዛዝ",
    btnIssuePrescription: "መድኃኒት እዘዝ",
    btnIssueCertificate: "የፈተና ማስረጃ ጻፍ",
    btnDispense: "መድኃኒት አድል",
    btnAdmitBed: "አልጋ ላይ አስኝ",
    btnDischargeBed: "ተማሪ አሰናብት",
    btnPrintSlip: "ማስረጃ አትም",
    btnQuickSearch: "የተማሪ መታወቂያ፣ ስም ወይም ብሎክ ፈልግ...",
    btnAiDiagnose: "AI ክሊኒካል ረዳት",
    btnDeanApprove: "የዲን ማረጋገጫ ማህተም",
    btnBroadcastBlood: "የአስቸኳይ ደም ጥሪ ላክ",
    btnDispatchSanitation: "የንፅህና ቡድን አሰማራ",
    btnVerifyNow: "የማስረጃውን ትክክለኛነት አረጋግጥ",

    // Priority badges
    emergency: "ድንገተኛ / አጣዳፊ (ቀይ)",
    urgent: "አስቸኳይ (ቢጫ)",
    standard: "መደበኛ (አረንጓዴ)",

    // Statuses
    waitingTriage: "ቅበላ በመጠባበቅ ላይ",
    triaged: "ቅበላ የተጠናቀቀ",
    withDoctor: "ሐኪም ክፍል ውስጥ",
    labPending: "ላቦራቶሪ ምርመራ ላይ",
    pharmacyPending: "መድኃኒት በመጠባበቅ ላይ",
    inObservation: "የማቆያ አልጋ ላይ",
    discharged: "የተጠናቀቀ / የታከመ",
    referred: "ሪፈር የተላከ",

    // Dashboard metrics
    statTodayVisits: "የዛሬ የታከሙ ተማሪዎች",
    statWaitingQueue: "በሰልፍ ላይ ያሉ",
    statActiveWards: "የተያዙ አልጋዎች",
    statExcusesIssued: "የተሰጡ የፈተና ማስረጃዎች",
    statLowStockDrugs: "ያለቁ/የሚያልቁ መድኃኒቶች",
    statLabPending: "የላብራቶሪ ምርመራዎች",
    statOutbreakRisk: "የግቢው ወረርሽኝ ስጋት ደረጃ",
    statBloodDonors: "የተመዘገቡ የደም ለጋሾች",
    statAmbulanceReady: "ዝግጁ አምቡላንሶች",

    // Common diagnoses
    gastritis: "የጨጓራ ህመም / ቃጠሎ (Gastritis)",
    tonsillitis: "የጉሮሮ / አፍንጫ ኢንፌክሽን (URI)",
    amoebiasis: "የአሜባ / የሆድ ቁርጠት (Amoebiasis)",
    typhoid: "ታይፎይድ ትኩሳት (Enteric Fever)",
    tensionHeadache: "የፈተና ድካም ራስ ምታት (Tension Headache)",
    sportsTrauma: "የስፖርት ጉዳት / መወለም (Sports Injury)",
    dysmenorrhea: "የወር አበባ ህመም (Dysmenorrhea)",
    malaria: "ወባ (Clinical Malaria)",

    // Certificate purpose
    purposeMidterm: "የአጋማሽ ፈተና (Mid-Exam) ማለፍ",
    purposeFinal: "የማጠቃለያ ፈተና (Final Exam) ማለፍ",
    purposeClass: "የክፍል ትምህርት መቅረት / እረፍት",
    purposeLab: "የተግባር (Lab Practical) መቅረት",
    purposeSports: "የስፖርት እንቅስቃሴ ነፃ መሆን",

    // Table headers
    thTicket: "ቲኬት #",
    thStudent: "የተማሪ መረጃ",
    thDept: "የትምህርት ክፍል እና ዓመት",
    thVitals: "የሰውነት ምልክቶች",
    thComplaint: "ዋነኛ ህመም",
    thPriority: "ደረጃ (Triage)",
    thStatus: "ሁኔታ",
    thAction: "ተግባራት",

    // Smart features
    news2Acuity: "ብሔራዊ የአስቸኳይ ህመም ደረጃ (NEWS2)",
    news2Low: "ዝቅተኛ ስጋት (መደበኛ ክትትል)",
    news2Med: "መካከለኛ ስጋት (ፈጣን የሐኪም ክትትል)",
    news2High: "ከፍተኛ አጣዳፊ ስጋት (ድንገተኛ ህክምና)",
    allergyWarningTitle: "የመድኃኒትና አለርጂ አደገኛ ግጭት!",
    allergyWarningMsg: "ተማሪው የተመዘገበበት አለርጂ አለ፦",
    outbreakDormRadar: "የዶርሞች ወረርሽኝ መቆጣጠሪያ ራዳር",
    studentHealthPass: "የተማሪ ዲጂታል ጤና ካርድ እና QR",
    deanAuthHeader: "የኮሌጅ ዲንና የፈተና ቦርድ ማረጋገጫ",
    bloodBankHeader: "የዩኒቨርሲቲው ድንገተኛ ደም ለጋሾች መረብ",
    ambulanceTelemetry: "የግቢው አምቡላንስና ሪፈራል መቆጣጠሪያ",

    // Messages
    noPatients: "በዚህ ዝርዝር ውስጥ በአሁኑ ሰዓት ተማሪ የለም።",
    verifiedOfficial: "በመቅደላ አምባ ዩኒቨርሲቲ የተረጋገጠ የሕክምና ማስረጃ",
  }
};
