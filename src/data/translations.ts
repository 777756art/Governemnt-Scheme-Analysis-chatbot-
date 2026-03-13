export type Language = 'en' | 'hi' | 'ta';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Splash Screen
    'splash.welcome': 'Welcome to',
    'splash.title': 'Government Scheme Assistant',
    'splash.subtitle': 'RAG-powered Information Retrieval System',
    'splash.select_language': 'Select Your Language',
    'splash.continue': 'Continue',
    'splash.secure': 'Secure • Private • Official',

    // Auth
    'auth.welcome': 'Welcome Back',
    'auth.create_account': 'Create Account',
    'auth.login': 'Login',
    'auth.signup': 'Sign Up',
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.confirm_password': 'Confirm Password',
    'auth.full_name': 'Full Name',
    'auth.phone': 'Phone Number',
    'auth.login_desc': 'Enter your credentials to continue',
    'auth.signup_desc': 'Create a new account to get started',
    'auth.forgot_password': 'Forgot Password?',
    'auth.remember_me': 'Remember me',
    'auth.sign_in_with_aadhar': 'Sign in with Aadhar',
    'auth.no_account': "Don't have an account?",
    'auth.have_account': 'Already have an account?',
    'auth.terms': 'I agree to Terms & Conditions',
    'auth.submit': 'Submit',

    // Chat
    'chat.welcome': 'Namaste! I am your Government Scheme Assistant. Ask me about any scheme!',
    'chat.placeholder': 'Ask about government schemes, eligibility, benefits...',
    'chat.send': 'Send',
    'chat.loading': 'Processing your query...',
    'chat.no_results': "I couldn't find a specific scheme matching your query.",
    'chat.results_found': 'I found {{count}} relevant scheme(s) for you:',
    'chat.ask_details': 'Would you like detailed information about any of these schemes?',

    // Features
    'feature.eligibility': 'Eligibility',
    'feature.benefits': 'Key Benefits',
    'feature.application': 'Application Process',
    'feature.official_link': 'Visit Official Website',
    'feature.featured_schemes': 'Featured Schemes',
    'feature.categories': 'Categories',

    // Categories
    'category.agriculture': 'Agriculture',
    'category.business': 'Business',
    'category.finance': 'Finance',
    'category.employment': 'Employment',
    'category.healthcare': 'Healthcare',
    'category.housing': 'Housing',
    'category.education': 'Education',
    'category.tamil_nadu': 'Tamil Nadu Specific',

    // Sidebar
    'sidebar.quick_suggestions': 'Quick Suggestions',
    'sidebar.featured': 'Featured Schemes',
    'sidebar.categories_list': 'Categories',

    // Status
    'status.online': 'Online & Ready',
    'status.typing': 'Typing...',

    // Buttons
    'btn.logout': 'Logout',
    'btn.settings': 'Settings',
    'btn.help': 'Help',
    'btn.language': 'Language',
    'btn.expand': 'Expand',
    'btn.collapse': 'Collapse',
  },
  hi: {
    // Splash Screen
    'splash.welcome': 'स्वागत है',
    'splash.title': 'सरकारी योजना सहायक',
    'splash.subtitle': 'RAG-संचालित सूचना पुनर्प्राप्ति प्रणाली',
    'splash.select_language': 'अपनी भाषा चुनें',
    'splash.continue': 'जारी रखें',
    'splash.secure': 'सुरक्षित • निजी • आधिकारिक',

    // Auth
    'auth.welcome': 'आपका स्वागत है',
    'auth.create_account': 'खाता बनाएं',
    'auth.login': 'लॉगिन करें',
    'auth.signup': 'साइन अप करें',
    'auth.email': 'ईमेल पता',
    'auth.password': 'पासवर्ड',
    'auth.confirm_password': 'पासवर्ड की पुष्टि करें',
    'auth.full_name': 'पूरा नाम',
    'auth.phone': 'फोन नंबर',
    'auth.login_desc': 'जारी रखने के लिए अपने क्रेडेंशियल दर्ज करें',
    'auth.signup_desc': 'शुरुआत करने के लिए एक नया खाता बनाएं',
    'auth.forgot_password': 'पासवर्ड भूल गए?',
    'auth.remember_me': 'मुझे याद रखें',
    'auth.sign_in_with_aadhar': 'आधार से साइन इन करें',
    'auth.no_account': 'खाता नहीं है?',
    'auth.have_account': 'पहले से खाता है?',
    'auth.terms': 'मैं शर्तें और शर्तों से सहमत हूं',
    'auth.submit': 'जमा करें',

    // Chat
    'chat.welcome': 'नमस्ते! मैं आपका सरकारी योजना सहायक हूं। किसी भी योजना के बारे में पूछें!',
    'chat.placeholder': 'सरकारी योजनाओं, पात्रता, लाभों के बारे में पूछें...',
    'chat.send': 'भेजें',
    'chat.loading': 'आपकी क्वेरी को प्रोसेस कर रहे हैं...',
    'chat.no_results': 'मुझे आपकी क्वेरी से मेल खाने वाली कोई विशिष्ट योजना नहीं मिल सकी।',
    'chat.results_found': 'मुझे आपके लिए {{count}} प्रासंगिक योजना(ओं) मिली:',
    'chat.ask_details': 'क्या आप इनमें से किसी भी योजना के बारे में विस्तृत जानकारी चाहते हैं?',

    // Features
    'feature.eligibility': 'पात्रता',
    'feature.benefits': 'मुख्य लाभ',
    'feature.application': 'आवेदन प्रक्रिया',
    'feature.official_link': 'आधिकारिक वेबसाइट देखें',
    'feature.featured_schemes': 'विशेष योजनाएं',
    'feature.categories': 'श्रेणियां',

    // Categories
    'category.agriculture': 'कृषि',
    'category.business': 'व्यवसाय',
    'category.finance': 'वित्त',
    'category.employment': 'रोजगार',
    'category.healthcare': 'स्वास्थ्य',
    'category.housing': 'आवास',
    'category.education': 'शिक्षा',
    'category.tamil_nadu': 'तमिलनाडु विशेष',

    // Sidebar
    'sidebar.quick_suggestions': 'त्वरित सुझाव',
    'sidebar.featured': 'विशेष योजनाएं',
    'sidebar.categories_list': 'श्रेणियां',

    // Status
    'status.online': 'ऑनलाइन और तैयार',
    'status.typing': 'टाइप कर रहे हैं...',

    // Buttons
    'btn.logout': 'लॉगआउट',
    'btn.settings': 'सेटिंग्स',
    'btn.help': 'मदद',
    'btn.language': 'भाषा',
    'btn.expand': 'विस्तार करें',
    'btn.collapse': 'संक्षिप्त करें',
  },
  ta: {
    // Splash Screen
    'splash.welcome': 'வரவேற்கிறோம்',
    'splash.title': 'அரசு திட்ட உதவியாளர்',
    'splash.subtitle': 'RAG-இயக்கப்பட்ட தகவல் மறுபெறுதல் அமைப்பு',
    'splash.select_language': 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    'splash.continue': 'தொடரவும்',
    'splash.secure': 'பாதுரक்ষபடுத்தப்பட்ட • தனியுரிமை • உத்தியோகபூர்வ',

    // Auth
    'auth.welcome': 'மீண்டும் வரவேற்கிறோம்',
    'auth.create_account': 'கணக்கை உருவாக்கவும்',
    'auth.login': 'உள்நுழைக',
    'auth.signup': 'பதிவு செய்க',
    'auth.email': 'மின்னஞ்சல் முகவரி',
    'auth.password': 'கடவுச்சொல்',
    'auth.confirm_password': 'கடவுச்சொல் உறுதிப்படுத்தவும்',
    'auth.full_name': 'முழு பெயர்',
    'auth.phone': 'ஃபோன் எண்',
    'auth.login_desc': 'தொடர உங்கள் நம்பிக்கைத் தகவல் உள்ளிடவும்',
    'auth.signup_desc': 'தொடங்க ஒரு புதிய கணக்கை உருவாக்கவும்',
    'auth.forgot_password': 'கடவுச்சொல் மறந்துவிட்டீர்களா?',
    'auth.remember_me': 'என்னை நினைவில் வைக்கவும்',
    'auth.sign_in_with_aadhar': 'ஆதாரில் இருந்து உள்நுழையவும்',
    'auth.no_account': 'கணக்கு இல்லையா?',
    'auth.have_account': 'ஏற்கனவே கணக்கு உள்ளதா?',
    'auth.terms': 'நான் விதிமுறை மற்றும் நிபந்தனைகளுக்கு ஒப்புக்கொள்கிறேன்',
    'auth.submit': 'சமர்ப்பிக்க',

    // Chat
    'chat.welcome': 'வணக்கம்! நான் உங்கள் அரசு திட்ட உதவியாளர் ஆவேன். ஏதேனும் திட்டத்தைப் பற்றி கேளுங்கள்!',
    'chat.placeholder': 'அரசு திட்டங்கள், தகுதி, நன்மைகளைப் பற்றி கேளுங்கள்...',
    'chat.send': 'அனுப்பவும்',
    'chat.loading': 'உங்கள் வினவலை செயல்படுத்துகிறது...',
    'chat.no_results': 'உங்கள் வினவலுடன் பொருந்துகிற குறிப்பிட்ட திட்டம் எனக்குக் கிடைக்கவில்லை.',
    'chat.results_found': 'உங்களுக்கு {{count}} தொடர்புடைய திட்ட(ங்)ங்களைக் கண்டேன்:',
    'chat.ask_details': 'இந்த திட்டங்களில் ஏதேனும் பற்றி விரிவான தகவல் வேண்டுமா?',

    // Features
    'feature.eligibility': 'தகுதி',
    'feature.benefits': 'முக்கிய நன்மைகள்',
    'feature.application': 'விண்ணப்ப செயல்முறை',
    'feature.official_link': 'உத்தியோகபூர்வ இணையதளத்தைப் பார்க',
    'feature.featured_schemes': 'சிறப்பு திட்டங்கள்',
    'feature.categories': 'வகைகள்',

    // Categories
    'category.agriculture': 'விவசாயம்',
    'category.business': 'வணிகம்',
    'category.finance': 'நிதி',
    'category.employment': 'வேலை',
    'category.healthcare': 'சுகாதாரம்',
    'category.housing': 'வீடுகட்டுதல்',
    'category.education': 'கல்வி',
    'category.tamil_nadu': 'தமிழ்நாடு சிறப்பு',

    // Sidebar
    'sidebar.quick_suggestions': 'விரைவு பரிந்துரைகள்',
    'sidebar.featured': 'சிறப்பு திட்டங்கள்',
    'sidebar.categories_list': 'வகைகள்',

    // Status
    'status.online': 'ஆன்லைನில் மற்றும் தயாரான',
    'status.typing': 'தட்டச்சு செய்யும்...',

    // Buttons
    'btn.logout': 'வெளியேறுக',
    'btn.settings': 'அமைப்புகள்',
    'btn.help': 'உதவி',
    'btn.language': 'மொழி',
    'btn.expand': 'விரிவாக்கவும்',
    'btn.collapse': 'சரிய செய்யவும்',
  },
};

export function translate(key: string, language: Language, variables?: Record<string, string>): string {
  let text = translations[language]?.[key] || translations['en'][key] || key;
  
  if (variables) {
    Object.entries(variables).forEach(([key, value]) => {
      text = text.replace(`{{${key}}}`, value);
    });
  }
  
  return text;
}
