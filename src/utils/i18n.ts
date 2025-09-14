export type Language = "en" | "es" | "hi" | "gu";

export interface Translations {
  // Authentication
  login: string;
  signup: string;
  username: string;
  password: string;
  email: string;
  fullName: string;
  confirmPassword: string;
  signIn: string;
  createAccount: string;
  alreadyHaveAccount: string;
  dontHaveAccount: string;
  welcome: string;
  welcomeAdmin: string;
  welcomeCitizen: string;
  
  // Navigation
  home: string;
  report: string;
  participation: string;
  admin: string;
  profile: string;
  
  // Issue Status
  notStarted: string;
  inProcess: string;
  resolved: string;
  
  // Common Actions
  vote: string;
  submit: string;
  cancel: string;
  back: string;
  save: string;
  edit: string;
  delete: string;
  
  // Issue Reporting
  reportProblem: string;
  reportNewComplaint: string;
  complaintTitle: string;
  detailedDescription: string;
  yourFullName: string;
  issueAddress: string;
  photoEvidence: string;
  required: string;
  takePhoto: string;
  uploadPhoto: string;
  submitComplaint: string;
  
  // Profile
  accountInformation: string;
  settings: string;
  darkMode: string;
  language: string;
  adminTools: string;
  signOut: string;
  
  // Home Page
  trendingIssues: string;
  recentIssues: string;
  myParticipation: string;
  
  // Issue Categories
  pothole: string;
  streetLight: string;
  parks: string;
  waterDrainage: string;
  garbageLitter: string;
  traffic: string;
  vandalism: string;
  noise: string;
  publicTransport: string;
  other: string;
  
  // Community Analytics
  communityAnalytics: string;
  totalIssues: string;
  pendingIssues: string;
  inProgressIssues: string;
  resolvedIssues: string;
  issueStatusDistribution: string;
  issuesByCategory: string;
  
  // Community Impact
  communityImpact: string;
  resolutionRate: string;
  
  // Notifications
  notifications: string;
  notificationSettings: string;
  
  // Location
  nearbyIssues: string;
  useCurrentLocation: string;
  enterAddress: string;
  
  // Reopen Issue
  reopenSimilar: string;
  createSimilarComplaint: string;
  
  // Admin Features
  highPriority: string;
  verified: string;
  unverified: string;
  managePreferences: string;
  filters: string;
  highestUpvote: string;
  verification: string;
  progressReport: string;
  uploadMedia: string;
  
  // Issue Types
  issueType: string;
  selectIssueType: string;
  
  // Messages
  voteRecorded: string;
  issueReported: string;
  loggedOut: string;
  adminAccessRequired: string;
  fillRequiredFields: string;
  uploadImageRequired: string;
}

const translations: Record<Language, Translations> = {
  en: {
    // Authentication
    login: "Login",
    signup: "Sign Up",
    username: "Username",
    password: "Password",
    email: "Email",
    fullName: "Full Name",
    confirmPassword: "Confirm Password",
    signIn: "Sign In",
    createAccount: "Create Account",
    alreadyHaveAccount: "Already have an account?",
    dontHaveAccount: "Don't have an account?",
    welcome: "Welcome",
    welcomeAdmin: "Welcome Administrator",
    welcomeCitizen: "Welcome Citizen",
    
    // Navigation
    home: "Home",
    report: "Report",
    participation: "My Issues",
    admin: "Admin",
    profile: "Profile",
    
    // Issue Status
    notStarted: "Not Started",
    inProcess: "In Process",
    resolved: "Resolved",
    
    // Common Actions
    vote: "Vote",
    submit: "Submit",
    cancel: "Cancel",
    back: "Back",
    save: "Save",
    edit: "Edit",
    delete: "Delete",
    
    // Issue Reporting
    reportProblem: "Report a Problem",
    reportNewComplaint: "Report New Complaint",
    complaintTitle: "Complaint Title",
    detailedDescription: "Detailed Description",
    yourFullName: "Your Full Name",
    issueAddress: "Issue Address/Location",
    photoEvidence: "Photo Evidence",
    required: "Required",
    takePhoto: "Take Photo",
    uploadPhoto: "Upload Photo",
    submitComplaint: "Submit Complaint",
    
    // Profile
    accountInformation: "Account Information",
    settings: "Settings",
    darkMode: "Dark Mode",
    language: "Language",
    adminTools: "Admin Tools",
    signOut: "Sign Out",
    
    // Home Page
    trendingIssues: "Trending Issues",
    recentIssues: "Recent Issues",
    myParticipation: "My Participation",
    
    // Issue Categories
    pothole: "Pothole",
    streetLight: "Street Light",
    parks: "Parks",
    waterDrainage: "Water/Drainage",
    garbageLitter: "Garbage/Litter",
    traffic: "Traffic",
    vandalism: "Vandalism",
    noise: "Noise",
    publicTransport: "Public Transport",
    other: "Other",
    
    // Community Analytics
    communityAnalytics: "Community Analytics",
    totalIssues: "Total Issues",
    pendingIssues: "Pending",
    inProgressIssues: "In Progress",
    resolvedIssues: "Resolved",
    issueStatusDistribution: "Issue Status Distribution",
    issuesByCategory: "Issues by Category",
    
    // Community Impact
    communityImpact: "Community Impact",
    resolutionRate: "Resolution Rate",
    
    // Notifications
    notifications: "Notifications",
    notificationSettings: "Notification Settings",
    
    // Location
    nearbyIssues: "Nearby Issues",
    useCurrentLocation: "Use Current Location",
    enterAddress: "Enter Address",
    
    // Reopen Issue
    reopenSimilar: "Reopen Similar",
    createSimilarComplaint: "Create Similar Complaint",
    
    // Admin Features
    highPriority: "High Priority",
    verified: "Verified",
    unverified: "Unverified",
    managePreferences: "Manage Preferences",
    filters: "Filters",
    highestUpvote: "Highest Upvote",
    verification: "Verification",
    progressReport: "Progress Report",
    uploadMedia: "Upload Media",
    
    // Issue Types
    issueType: "Issue Type",
    selectIssueType: "Select Issue Type",
    
    // Messages
    voteRecorded: "Vote recorded!",
    issueReported: "Issue reported successfully!",
    loggedOut: "Logged out successfully",
    adminAccessRequired: "Admin access required",
    fillRequiredFields: "Please fill in all required fields.",
    uploadImageRequired: "Please upload an image as proof of the issue.",
  },
  es: {
    // Authentication
    login: "Iniciar Sesión",
    signup: "Registrarse",
    username: "Usuario",
    password: "Contraseña",
    email: "Correo Electrónico",
    fullName: "Nombre Completo",
    confirmPassword: "Confirmar Contraseña",
    signIn: "Iniciar Sesión",
    createAccount: "Crear Cuenta",
    alreadyHaveAccount: "¿Ya tienes una cuenta?",
    dontHaveAccount: "¿No tienes una cuenta?",
    welcome: "Bienvenido",
    welcomeAdmin: "Bienvenido Administrador",
    welcomeCitizen: "Bienvenido Ciudadano",
    
    // Navigation
    home: "Inicio",
    report: "Reportar",
    participation: "Mis Reportes",
    admin: "Admin",
    profile: "Perfil",
    
    // Issue Status
    notStarted: "Sin Comenzar",
    inProcess: "En Proceso",
    resolved: "Resuelto",
    
    // Common Actions
    vote: "Votar",
    submit: "Enviar",
    cancel: "Cancelar",
    back: "Atrás",
    save: "Guardar",
    edit: "Editar",
    delete: "Eliminar",
    
    // Issue Reporting
    reportProblem: "Reportar un Problema",
    reportNewComplaint: "Reportar Nueva Queja",
    complaintTitle: "Título de la Queja",
    detailedDescription: "Descripción Detallada",
    yourFullName: "Su Nombre Completo",
    issueAddress: "Dirección/Ubicación del Problema",
    photoEvidence: "Evidencia Fotográfica",
    required: "Requerido",
    takePhoto: "Tomar Foto",
    uploadPhoto: "Subir Foto",
    submitComplaint: "Enviar Queja",
    
    // Profile
    accountInformation: "Información de la Cuenta",
    settings: "Configuración",
    darkMode: "Modo Oscuro",
    language: "Idioma",
    adminTools: "Herramientas de Admin",
    signOut: "Cerrar Sesión",
    
    // Home Page
    trendingIssues: "Problemas Populares",
    recentIssues: "Problemas Recientes",
    myParticipation: "Mi Participación",
    
    // Issue Categories
    pothole: "Bache",
    streetLight: "Alumbrado Público",
    parks: "Parques",
    waterDrainage: "Agua/Drenaje",
    garbageLitter: "Basura/Desechos",
    traffic: "Tráfico",
    vandalism: "Vandalismo",
    noise: "Ruido",
    publicTransport: "Transporte Público",
    other: "Otro",
    
    // Community Analytics
    communityAnalytics: "Análisis Comunitario",
    totalIssues: "Total de Reportes",
    pendingIssues: "Pendientes",
    inProgressIssues: "En Proceso",
    resolvedIssues: "Resueltos",
    issueStatusDistribution: "Distribución de Estado de Reportes",
    issuesByCategory: "Reportes por Categoría",
    
    // Community Impact
    communityImpact: "Impacto Comunitario",
    resolutionRate: "Tasa de Resolución",
    
    // Notifications
    notifications: "Notificaciones",
    notificationSettings: "Configuración de Notificaciones",
    
    // Location
    nearbyIssues: "Problemas Cercanos",
    useCurrentLocation: "Usar Ubicación Actual",
    enterAddress: "Ingresar Dirección",
    
    // Reopen Issue
    reopenSimilar: "Reabrir Similar",
    createSimilarComplaint: "Crear Queja Similar",
    
    // Admin Features
    highPriority: "Alta Prioridad",
    verified: "Verificado",
    unverified: "No Verificado",
    managePreferences: "Gestionar Preferencias",
    filters: "Filtros",
    highestUpvote: "Mayor Votación",
    verification: "Verificación",
    progressReport: "Reporte de Progreso",
    uploadMedia: "Subir Medios",
    
    // Issue Types
    issueType: "Tipo de Problema",
    selectIssueType: "Seleccionar Tipo de Problema",
    
    // Messages
    voteRecorded: "¡Voto registrado!",
    issueReported: "¡Problema reportado exitosamente!",
    loggedOut: "Sesión cerrada exitosamente",
    adminAccessRequired: "Se requiere acceso de administrador",
    fillRequiredFields: "Por favor complete todos los campos requeridos.",
    uploadImageRequired: "Por favor suba una imagen como prueba del problema.",
  },
  hi: {
    // Authentication
    login: "लॉगिन",
    signup: "साइन अप",
    username: "उपयोगकर्ता नाम",
    password: "पासवर्ड",
    email: "ईमेल",
    fullName: "पूरा नाम",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    signIn: "साइन इन करें",
    createAccount: "खाता बनाएँ",
    alreadyHaveAccount: "क्या आपके पास पहले से खाता है?",
    dontHaveAccount: "क्या आपके पास खाता नहीं है?",
    welcome: "स्वागत है",
    welcomeAdmin: "स्वागत है व्यवस्थापक",
    welcomeCitizen: "स्वागत है नागरिक",
    // … fill in the rest (you can start with a few for now)
    // just make sure all keys exist, even if you temporarily use English text
    home: "होम",
    report: "शिकायत दर्ज करें",
    participation: "मेरे मुद्दे",
    admin: "प्रशासन",
    profile: "प्रोफ़ाइल",
    notStarted: "शुरू नहीं हुआ",
    inProcess: "प्रगति पर",
    resolved: "सुलझा लिया गया",
    vote: "मत दें",
    submit: "जमा करें",
    cancel: "रद्द करें",
    back: "वापस",
    save: "सहेजें",
    edit: "संपादित करें",
    delete: "हटाएं",
    reportProblem: "समस्या की रिपोर्ट करें",
    reportNewComplaint: "नई शिकायत दर्ज करें",
    complaintTitle: "शिकायत शीर्षक",
    detailedDescription: "विस्तृत विवरण",
    yourFullName: "आपका पूरा नाम",
    issueAddress: "पता / स्थान",
    photoEvidence: "फोटो सबूत",
    required: "आवश्यक",
    takePhoto: "फोटो लें",
    uploadPhoto: "फोटो अपलोड करें",
    submitComplaint: "शिकायत दर्ज करें",
    accountInformation: "खाता जानकारी",
    settings: "सेटिंग्स",
    darkMode: "डार्क मोड",
    language: "भाषा",
    adminTools: "एडमिन टूल्स",
    signOut: "साइन आउट",
    trendingIssues: "ट्रेंडिंग मुद्दे",
    recentIssues: "हाल के मुद्दे",
    myParticipation: "मेरी भागीदारी",
    // … you can keep filling other keys in same pattern
    pothole: "गड्ढा",
    streetLight: "स्ट्रीट लाइट",
    parks: "पार्क",
    waterDrainage: "जल निकासी",
    garbageLitter: "कचरा",
    traffic: "ट्रैफिक",
    vandalism: "वेंडलिज्म",
    noise: "शोर",
    publicTransport: "सार्वजनिक परिवहन",
    other: "अन्य",
    communityAnalytics: "सामुदायिक विश्लेषण",
    totalIssues: "कुल मुद्दे",
    pendingIssues: "लंबित",
    inProgressIssues: "प्रगति पर",
    resolvedIssues: "सुलझाए गए मुद्दे",
    issueStatusDistribution: "मुद्दे की स्थिति वितरण",
    issuesByCategory: "श्रेणी के अनुसार मुद्दे",
    communityImpact: "सामुदायिक प्रभाव",
    resolutionRate: "समाधान दर",
    notifications: "सूचनाएँ",
    notificationSettings: "सूचना सेटिंग्स",
    nearbyIssues: "नज़दीकी मुद्दे",
    useCurrentLocation: "वर्तमान स्थान का उपयोग करें",
    enterAddress: "पता दर्ज करें",
    highPriority: "उच्च प्राथमिकता",
    verified: "सत्यापित",
    unverified: "असत्यापित",
    managePreferences: "प्राथमिकताएँ प्रबंधित करें",
    filters: "फ़िल्टर",
    highestUpvote: "सबसे अधिक वोट",
    verification: "सत्यापन",
    progressReport: "प्रगति रिपोर्ट",
    uploadMedia: "मीडिया अपलोड करें",
    issueType: "मुद्दे का प्रकार",
    selectIssueType: "मुद्दे का प्रकार चुनें",
    voteRecorded: "मत दर्ज किया गया!",
    issueReported: "मुद्दा सफलतापूर्वक रिपोर्ट किया गया!",
    loggedOut: "सफलतापूर्वक लॉग आउट किया गया",
    adminAccessRequired: "एडमिन एक्सेस आवश्यक है",
    fillRequiredFields: "कृपया सभी आवश्यक फ़ील्ड भरें।",
    uploadImageRequired: "कृपया सबूत के रूप में एक छवि अपलोड करें।",
    reopenSimilar: "",
    createSimilarComplaint: ""
  },
  gu: {
    login: "પ્રવેશ કરો",
    signup: "સાઇન અપ",
    username: "વપરાશકર્તા નામ",
    password: "પાસવર્ડ",
    email: "ઇમેઇલ",
    fullName: "પૂરું નામ",
    confirmPassword: "પાસવર્ડની પુષ્ટિ કરો",
    signIn: "પ્રવેશ કરો",
    createAccount: "એકાઉન્ટ બનાવો",
    alreadyHaveAccount: "શું તમારી પાસે પહેલેથી એકાઉન્ટ છે?",
    dontHaveAccount: "શું તમારી પાસે એકાઉન્ટ નથી?",
    welcome: "સ્વાગત છે",
    welcomeAdmin: "સ્વાગત છે એડમિન",
    welcomeCitizen: "સ્વાગત છે નાગરિક",
    // … fill the rest similar to Hindi
    home: "હોમ",
    report: "રિપોર્ટ કરો",
    participation: "મારા મુદ્દાઓ",
    admin: "એડમિન",
    profile: "પ્રોફાઇલ",
    notStarted: "શરૂ નથી થયું",
    inProcess: "પ્રગતિમાં",
    resolved: "ઉકેલાઈ ગયું",
    vote: "વોટ કરો",
    submit: "સબમિટ કરો",
    cancel: "રદ કરો",
    back: "પાછા",
    save: "સાચવો",
    edit: "સંપાદિત કરો",
    delete: "કાઢી નાખો",
    reportProblem: "સમસ્યા રિપોર્ટ કરો",
    reportNewComplaint: "નવી ફરિયાદ રિપોર્ટ કરો",
    complaintTitle: "ફરિયાદ શીર્ષક",
    detailedDescription: "વિગતવાર વર્ણન",
    yourFullName: "તમારું પૂરું નામ",
    issueAddress: "સરનામું / સ્થાન",
    photoEvidence: "ફોટો પુરાવો",
    required: "જરૂરી",
    takePhoto: "ફોટો લો",
    uploadPhoto: "ફોટો અપલોડ કરો",
    submitComplaint: "ફરિયાદ સબમિટ કરો",
    accountInformation: "",
    settings: "",
    darkMode: "",
    language: "",
    adminTools: "",
    signOut: "",
    trendingIssues: "",
    recentIssues: "",
    myParticipation: "",
    pothole: "",
    streetLight: "",
    parks: "",
    waterDrainage: "",
    garbageLitter: "",
    traffic: "",
    vandalism: "",
    noise: "",
    publicTransport: "",
    other: "",
    communityAnalytics: "",
    totalIssues: "",
    pendingIssues: "",
    inProgressIssues: "",
    resolvedIssues: "",
    issueStatusDistribution: "",
    issuesByCategory: "",
    communityImpact: "",
    resolutionRate: "",
    notifications: "",
    notificationSettings: "",
    nearbyIssues: "",
    useCurrentLocation: "",
    enterAddress: "",
    reopenSimilar: "",
    createSimilarComplaint: "",
    highPriority: "",
    verified: "",
    unverified: "",
    managePreferences: "",
    filters: "",
    highestUpvote: "",
    verification: "",
    progressReport: "",
    uploadMedia: "",
    issueType: "",
    selectIssueType: "",
    voteRecorded: "",
    issueReported: "",
    loggedOut: "",
    adminAccessRequired: "",
    fillRequiredFields: "",
    uploadImageRequired: ""
  }
};

export const getTranslations = (language: Language): Translations => {
  return translations[language];
};

export const getLanguageName = (language: Language): string => {
  const names: Record<Language, string> = {
    en: "English",
    es: "Español",
    hi: "Hindi",
    gu: "Gujarati"
  };
  return names[language];
};

export const getAvailableLanguages = (): Language[] => {
  return Object.keys(translations) as Language[];
};