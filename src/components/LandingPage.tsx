import React, { useState } from 'react';
import { 
  Sprout, 
  Droplets, 
  Compass, 
  Smartphone, 
  Cpu, 
  Users, 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle, 
  KeyRound, 
  Eye, 
  EyeOff, 
  BookOpen, 
  Activity, 
  CloudSun,
  ShieldCheck,
  ChevronRight,
  Info
} from 'lucide-react';
import { CROPS_DATA } from '../data';

interface LandingPageProps {
  language: 'SW' | 'EN';
  onLanguageToggle: () => void;
  onLogin: (e?: React.FormEvent, username?: string, password?: string) => Promise<void>;
  usernameInput: string;
  setUsernameInput: (val: string) => void;
  passwordInput: string;
  setPasswordInput: (val: string) => void;
  passwordError: string;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
  triggerToast: (text: string, type?: 'success' | 'info' | 'error') => void;
}

export function LandingPage({
  language,
  onLanguageToggle,
  onLogin,
  usernameInput,
  setUsernameInput,
  passwordInput,
  setPasswordInput,
  passwordError,
  showPassword,
  setShowPassword,
  triggerToast
}: LandingPageProps) {
  const [activeSection, setActiveSection] = useState<'home' | 'services' | 'about' | 'contact'>('home');
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [isSubmittingContact, setIsSubmittingContact] = useState<boolean>(false);

  // Live Simulator States
  const [simCrop, setSimCrop] = useState<string>('mahindi');
  const [simMoisture, setSimMoisture] = useState<number>(35);
  const [simIrrMethod, setSimIrrMethod] = useState<string>('Drip');
  const [simArea, setSimArea] = useState<number>(1.0);
  const [showSimSms, setShowSimSms] = useState<boolean>(false);

  // Content dictionary
  const content = {
    SW: {
      heroTitle: "Teknolojia ya Kisasa ya Umwagiliaji Tanzania",
      heroSubtitle: "Mfumo mahiri unaotumia sensorer na satelaiti kuokoa hadi 40% ya maji na kuongeza mavuno ya mazao yako nchini.",
      ctaStart: "Anza Sasa Bure",
      ctaLogin: "Ingia Kwenye Mfumo",
      featureTitle: "Huduma na Sifa za Mfumo",
      featureSub: "Tunawezesha kilimo chenye tija kupitia sayansi ya hali ya juu na IoT.",
      iotTitle: "Sensorer za Unyevu (IoT)",
      iotDesc: "Kufuatilia unyevu wa udongo kila sekunde na kutambua mapema ukame au mafuriko shambani.",
      satTitle: "Utabiri wa Satelaiti",
      satDesc: "Kuunganisha data kutoka Open-Meteo ili kurekebisha umwagiliaji kulingana na mvua zinazotarajiwa.",
      smsTitle: "SMS za Kiotomatiki (Beem)",
      smsDesc: "Kutuma ujumbe wa tahadhari kwa mkulima kiotomatiki pindi sensorer zinapoona ukavu.",
      calcTitle: "Kikokotoo cha Maji",
      calcDesc: "Kutumia fomula maarufu ya Penman-Monteith ili kukadiria maji sahihi kwa kila zao na heka.",
      aboutTitle: "Kuhusu Sisi & Lengo Letu",
      aboutDesc1: "Smart Irrigation Tanzania Pro ni jukwaa la kitaifa linalochanganya teknolojia ya IoT, data za hali ya hewa za kisatelaiti na mfumo wa ujumbe mfupi (SMS) kupitia gateway ya Beem Africa, ili kuwasaidian wahandisi na wakulima wa Tanzania kusimamia rasilimali za maji kwa ufanisi mkubwa.",
      aboutDesc2: "Mfumo huu umesanifiwa kusaidia maeneo yenye changamoto za maji kama Kilosa (Morogoro), Bahi (Dodoma), na Mbarali (Mbeya). Kwa kutumia hesabu za kibayolojia za mazao (Crop Coefficient - Kc) na Evapotranspiration (ETo), tunahakikisha kila zao linapata kiwango sahihi cha maji kwa wakati muafaka.",
      simTitle: "Jaribu Mfumo Wetu (Interactive Simulator)",
      simSub: "Telezesha kiwango cha unyevu wa udongo hapa chini kuona jinsi mfumo wetu unavyofanya hesabu na kutuma tahadhari kwa mkulima pindi unyevu ukishuka chini ya 40%!",
      simLabelCrop: "Chagua Zao:",
      simLabelMoisture: "Kiwango cha Unyevu wa Udongo (Moisture %):",
      simLabelArea: "Eneo la Shamba (Heka):",
      simLabelMethod: "Njia ya Umwagiliaji:",
      simCalcResult: "Matokeo ya Hesabu za Umwagiliaji",
      simNeedWater: "Maji yanayohitajika leo:",
      simAlertText: "Hali ya Shamba:",
      simStatusDry: "⚠️ Ukame! SMS ya tahadhari itatumwa kwa mkulima.",
      simStatusWet: "✅ Udongo una unyevu wa kutosha. Hakuna haja ya kumwagilia.",
      simSmsPreview: "Muonekano wa SMS inayotumwa kwa mkulima:",
      simSmsButton: "Onesha Muonekano wa SMS",
      contactTitle: "Wasiliana Nasi",
      contactSub: "Je, una swali au ungependa kufunga mfumo huu wa kisasa kwenye shamba lako? Tutumie ujumbe leo!",
      contactName: "Jina Lako Kamili:",
      contactPhone: "Namba ya Simu:",
      contactEmail: "Barua Pepe (Email):",
      contactMsg: "Ujumbe Wako:",
      contactSend: "Tuma Ujumbe",
      footerRights: "© 2026 Smart Irrigation Tanzania. Haki zote zimehifadhiwa.",
      loginTitle: "Ingia Kwenye Dashboard",
      loginSub: "Weka barua pepe yako au jina la mtumiaji ili kufungua mfumo wa utawala.",
      loginQuick: "🔑 Akaunti za Kuingia Haraka (Demo)",
      loginAdmin: "Msimamizi Mkuu (Admin)",
      loginEngineer: "Mhandisi Mkuu"
    },
    EN: {
      heroTitle: "Modern Irrigation Technology in Tanzania",
      heroSubtitle: "A smart platform combining IoT soil sensors and weather satellites to save up to 40% water and boost your crop yields nationwide.",
      ctaStart: "Get Started Free",
      ctaLogin: "Login to Dashboard",
      featureTitle: "Our Features & Services",
      featureSub: "Empowering productive agriculture through advanced science and IoT integration.",
      iotTitle: "Soil Moisture Sensors (IoT)",
      iotDesc: "Monitor soil moisture every second and detect drought or flooding conditions instantly.",
      satTitle: "Satellite Weather integration",
      satDesc: "Connecting real-time satellite data from Open-Meteo to adjust watering based on rain forecast.",
      smsTitle: "Automated SMS alerts (Beem)",
      smsDesc: "Automatically send warnings to farmers' mobile phones when sensors detect dry soil.",
      calcTitle: "Water Irrigation Calculator",
      calcDesc: "Utilizing the renowned Penman-Monteith equation to estimate exact water needs per crop and heka.",
      aboutTitle: "About Us & Our Vision",
      aboutDesc1: "Smart Irrigation Tanzania Pro is a national initiative combining IoT telemetry, satellite meteorology, and automated SMS notifications through the Beem Africa gateway, helping Tanzanian engineers and farmers manage water resources with high efficiency.",
      aboutDesc2: "This application is customized for regions facing water challenges such as Kilosa (Morogoro), Bahi (Dodoma), and Mbarali (Mbeya). By computing crop-specific coefficients (Kc) and reference evapotranspiration (ETo), we ensure optimal watering times and volumes.",
      simTitle: "Interactive System Simulator",
      simSub: "Slide the soil moisture controller below to see how our algorithm calculates irrigation volume and triggers SMS warnings to the farmer when moisture levels drop below 40%!",
      simLabelCrop: "Select Crop:",
      simLabelMoisture: "Soil Moisture Level (%):",
      simLabelArea: "Farm Area (Heka):",
      simLabelMethod: "Irrigation Method:",
      simCalcResult: "Irrigation Calculation Results",
      simNeedWater: "Water needed today:",
      simAlertText: "Soil Status:",
      simStatusDry: "⚠️ Drought alert! SMS warning will be sent to the farmer.",
      simStatusWet: "✅ Soil is well-saturated. No irrigation needed.",
      simSmsPreview: "SMS preview sent to the farmer:",
      simSmsButton: "Preview SMS Alert",
      contactTitle: "Contact Us",
      contactSub: "Have a question or want to install our smart sensor system on your farm? Send us a message today!",
      contactName: "Your Full Name:",
      contactPhone: "Phone Number:",
      contactEmail: "Email Address:",
      contactMsg: "Your Message:",
      contactSend: "Send Message",
      footerRights: "© 2026 Smart Irrigation Tanzania. All rights reserved.",
      loginTitle: "Log In to Dashboard",
      loginSub: "Enter your email or username to unlock the administrative dashboard.",
      loginQuick: "🔑 Quick Access Demo Accounts",
      loginAdmin: "Super Admin",
      loginEngineer: "Chief Engineer"
    }
  };

  const t = content[language];

  // Dummy calculated water requirements for simulator
  const getSimWaterRequirement = () => {
    let baseKc = 0.8;
    if (simCrop === 'nyanya') baseKc = 0.7;
    if (simCrop === 'mpunga') baseKc = 1.15;
    
    const eto = 4.5; // reference ET
    const etc = eto * baseKc;
    const efficiency = simIrrMethod === 'Drip' ? 0.9 : simIrrMethod === 'Sprinkler' ? 0.75 : 0.6;
    
    // moisture factor
    const deficitFactor = Math.max(0, (65 - simMoisture) / 100);
    const mmNeeded = etc * deficitFactor;
    
    if (simMoisture >= 60) return 0;
    
    // Liters = area in acres * 4,047 * mmNeeded / efficiency
    const liters = Math.round((simArea * 4047 * mmNeeded) / efficiency);
    return liters;
  };

  const simulatedWater = getSimWaterRequirement();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingContact(true);
    setTimeout(() => {
      triggerToast(
        language === 'SW' 
          ? "Ujumbe wako umepokelewa! Tutawasiliana nawe hivi karibuni." 
          : "Your message has been received! We will reach out to you shortly.",
        'success'
      );
      setContactForm({ name: '', phone: '', email: '', message: '' });
      setIsSubmittingContact(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans relative overflow-x-hidden">
      {/* Background aesthetic blobs */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-emerald-100/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-40 left-[-10%] w-[600px] h-[600px] bg-sky-100/50 rounded-full blur-3xl pointer-events-none"></div>

      {/* NAVIGATION HEADER */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveSection('home')}>
              <div className="w-12 h-12 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-2xl flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
                <Sprout size={24} />
              </div>
              <div>
                <span className="font-black text-slate-900 text-lg sm:text-xl tracking-tight block">Smart Irrigation</span>
                <span className="text-[10px] text-emerald-600 font-extrabold font-mono tracking-wider block uppercase leading-none">Tanzania Pro</span>
              </div>
            </div>

            {/* Desktop Navbar Links */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/50">
              <button 
                onClick={() => setActiveSection('home')} 
                className={`px-5 py-2 rounded-full text-xs font-black transition cursor-pointer ${activeSection === 'home' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {language === 'SW' ? '🏠 Nyumbani' : '🏠 Home'}
              </button>
              <button 
                onClick={() => setActiveSection('services')} 
                className={`px-5 py-2 rounded-full text-xs font-black transition cursor-pointer ${activeSection === 'services' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {language === 'SW' ? '⚙️ Huduma Zetu' : '⚙️ Our Services'}
              </button>
              <button 
                onClick={() => setActiveSection('about')} 
                className={`px-5 py-2 rounded-full text-xs font-black transition cursor-pointer ${activeSection === 'about' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {language === 'SW' ? '📖 Kuhusu Sisi' : '📖 About Us'}
              </button>
              <button 
                onClick={() => setActiveSection('contact')} 
                className={`px-5 py-2 rounded-full text-xs font-black transition cursor-pointer ${activeSection === 'contact' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {language === 'SW' ? '📞 Mawasiliano' : '📞 Contact'}
              </button>
            </nav>

            {/* Language & Login Controls */}
            <div className="flex items-center gap-3">
              <button 
                type="button" 
                onClick={onLanguageToggle} 
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 border border-slate-200/60 hover:bg-slate-200/80 text-xs text-slate-700 font-extrabold transition cursor-pointer"
              >
                <span>🌐</span>
                <span className="hidden sm:inline">{language === 'SW' ? 'English' : 'Kiswahili'}</span>
                <span className="sm:hidden">{language === 'SW' ? 'EN' : 'SW'}</span>
              </button>

              <button 
                onClick={() => setShowLoginModal(true)} 
                className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-md shadow-emerald-500/10 hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <KeyRound size={14} />
                <span>{t.ctaLogin}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      {activeSection === 'home' && (
        <section className="relative py-12 md:py-20 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Texts */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-xs font-black text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Smart Irrigation Tanzania Website v3.0</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 leading-tight tracking-tight">
                {t.heroTitle}
              </h1>
              <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t.heroSubtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button 
                  onClick={() => setShowLoginModal(true)} 
                  className="w-full sm:w-auto py-4 px-8 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-sm font-black shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>{t.ctaStart}</span>
                  <ArrowRight size={16} />
                </button>
                <button 
                  onClick={() => setActiveSection('services')} 
                  className="w-full sm:w-auto py-4 px-8 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>{language === 'SW' ? 'Jifunze Zaidi' : 'Learn More'}</span>
                </button>
              </div>

              {/* Tanzanian Regions Stats Banner */}
              <div className="grid grid-cols-3 gap-4 pt-10 border-t border-slate-200/60 max-w-md mx-auto lg:mx-0">
                <div>
                  <span className="block text-2xl md:text-3xl font-black text-emerald-600 font-mono">100%</span>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wide">Tanzanian Built</span>
                </div>
                <div>
                  <span className="block text-2xl md:text-3xl font-black text-emerald-600 font-mono">Beem</span>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wide">SMS Gateway</span>
                </div>
                <div>
                  <span className="block text-2xl md:text-3xl font-black text-emerald-600 font-mono">40%</span>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wide">Water Saved</span>
                </div>
              </div>
            </div>

            {/* Right Widget: Live Soil Simulator Card */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/80 border border-slate-200/60 relative">
              <div className="absolute top-[-10px] right-[20px] bg-emerald-500 text-white font-extrabold text-[10px] tracking-widest uppercase px-3 py-1 rounded-full shadow-md animate-pulse">
                {language === 'SW' ? 'Simuleta ya Moja kwa Moja' : 'Live Simulator'}
              </div>

              <div className="mb-4">
                <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                  <Activity size={18} className="text-emerald-600" />
                  <span>{t.simTitle}</span>
                </h3>
                <p className="text-slate-500 text-xs mt-1 leading-normal">
                  {t.simSub}
                </p>
              </div>

              <div className="space-y-4 pt-2 text-xs">
                {/* Crop Selector */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-600">{t.simLabelCrop}</label>
                  <select 
                    value={simCrop} 
                    onChange={(e) => setSimCrop(e.target.value)} 
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-slate-800 focus:ring-2 focus:ring-emerald-500/20 capitalize font-semibold"
                  >
                    {Object.keys(CROPS_DATA).map((key) => (
                      <option key={key} value={key}>
                        {CROPS_DATA[key].icon} {CROPS_DATA[key].swahili} ({CROPS_DATA[key].category})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Soil Moisture Slider */}
                <div className="space-y-1 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <div className="flex justify-between items-center font-bold text-slate-700">
                    <span>{t.simLabelMoisture}</span>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-black ${simMoisture < 40 ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
                      💧 {simMoisture}%
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="15" 
                    max="85" 
                    value={simMoisture} 
                    onChange={(e) => {
                      setSimMoisture(parseInt(e.target.value));
                      if (parseInt(e.target.value) < 40) {
                        setShowSimSms(true);
                      } else {
                        setShowSimSms(false);
                      }
                    }} 
                    className="w-full accent-emerald-600 cursor-pointer my-2" 
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>15% ({language === 'SW' ? 'Kavu Sana' : 'Very Dry'})</span>
                    <span>85% ({language === 'SW' ? 'Safi / Imeloa' : 'Saturated'})</span>
                  </div>
                </div>

                {/* Farm Area & Irrigation Method */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-600">{t.simLabelArea}</label>
                    <input 
                      type="number" 
                      min="0.1" 
                      max="10.0" 
                      step="0.1" 
                      value={simArea} 
                      onChange={(e) => setSimArea(parseFloat(e.target.value) || 1.0)} 
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-slate-800 font-mono font-bold" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-600">{t.simLabelMethod}</label>
                    <select 
                      value={simIrrMethod} 
                      onChange={(e) => setSimIrrMethod(e.target.value)} 
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-slate-800 font-semibold"
                    >
                      <option value="Drip">{language === 'SW' ? 'Matone (Drip)' : 'Drip'}</option>
                      <option value="Sprinkler">{language === 'SW' ? 'Mizunguko' : 'Sprinkler'}</option>
                      <option value="Flood">{language === 'SW' ? 'Mifereji (Flood)' : 'Flood'}</option>
                    </select>
                  </div>
                </div>

                {/* Calculation Outputs */}
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 space-y-2">
                  <div className="text-[10px] font-black uppercase text-emerald-800 tracking-wider flex items-center gap-1.5">
                    <CheckCircle size={12} />
                    <span>{t.simCalcResult}</span>
                  </div>

                  <div className="flex justify-between items-center border-b border-slate-200/50 pb-2">
                    <span className="font-semibold text-slate-600">{t.simNeedWater}</span>
                    <span className="font-black text-emerald-800 text-sm font-mono">
                      {simulatedWater.toLocaleString()} Liters
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="font-semibold text-slate-600 block">{t.simAlertText}</span>
                    <span className={`block font-extrabold text-[11px] ${simMoisture < 40 ? 'text-red-700 animate-pulse' : 'text-emerald-700'}`}>
                      {simMoisture < 40 ? t.simStatusDry : t.simStatusWet}
                    </span>
                  </div>
                </div>

                {/* SMS warning simulator preview */}
                {simMoisture < 40 && (
                  <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 mt-2 space-y-2 animate-fadeIn relative">
                    <span className="absolute top-2 right-2 text-xs">📲</span>
                    <span className="text-[10px] font-black text-sky-800 uppercase tracking-widest block border-b border-sky-100 pb-1">
                      {t.simSmsPreview}
                    </span>
                    <p className="text-[11px] text-sky-900 leading-normal italic bg-white p-2.5 rounded-xl border border-sky-100 shadow-xs font-medium">
                      "Habari Mkulima. Sensor ya unyevu kwenye shamba lako la {CROPS_DATA[simCrop]?.swahili || simCrop} inaonesha unyevu umeshuka hadi {simMoisture}%. Kipimo kinahesabu mahitaji ya maji kuwa {simulatedWater.toLocaleString()} Liters. - Smart Irrigation"
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SERVICES SECTION */}
      {(activeSection === 'services' || activeSection === 'home') && (
        <section className="bg-white py-16 px-4 border-y border-slate-200/50">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
                {language === 'SW' ? 'HUDUMA ZETU' : 'OUR PORTFOLIO'}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                {t.featureTitle}
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm">
                {t.featureSub}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className="bg-slate-50 hover:bg-white hover:shadow-xl hover:translate-y-[-4px] transition-all p-6 rounded-2xl border border-slate-200/50 space-y-4 group">
                <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 transition group-hover:scale-110">
                  <Cpu size={22} />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{t.iotTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{t.iotDesc}</p>
              </div>

              {/* Feature 2 */}
              <div className="bg-slate-50 hover:bg-white hover:shadow-xl hover:translate-y-[-4px] transition-all p-6 rounded-2xl border border-slate-200/50 space-y-4 group">
                <div className="w-12 h-12 rounded-xl bg-teal-500 text-white flex items-center justify-center shadow-lg shadow-teal-500/20 transition group-hover:scale-110">
                  <CloudSun size={22} />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{t.satTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{t.satDesc}</p>
              </div>

              {/* Feature 3 */}
              <div className="bg-slate-50 hover:bg-white hover:shadow-xl hover:translate-y-[-4px] transition-all p-6 rounded-2xl border border-slate-200/50 space-y-4 group">
                <div className="w-12 h-12 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-lg shadow-sky-500/20 transition group-hover:scale-110">
                  <Smartphone size={22} />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{t.smsTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{t.smsDesc}</p>
              </div>

              {/* Feature 4 */}
              <div className="bg-slate-50 hover:bg-white hover:shadow-xl hover:translate-y-[-4px] transition-all p-6 rounded-2xl border border-slate-200/50 space-y-4 group">
                <div className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 transition group-hover:scale-110">
                  <Droplets size={22} />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{t.calcTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{t.calcDesc}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ABOUT SECTION */}
      {(activeSection === 'about' || activeSection === 'home') && (
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Graphics/Impact info */}
            <div className="lg:col-span-5 bg-gradient-to-tr from-emerald-800 to-teal-700 text-white p-8 rounded-3xl space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-[-50px] left-[-50px] w-48 h-48 bg-white/5 rounded-full pointer-events-none"></div>
              
              <span className="text-xs font-black uppercase bg-emerald-500/40 border border-emerald-400/20 px-3 py-1.5 rounded-full tracking-wider inline-block">
                {language === 'SW' ? 'UKWELI WA MFUMO' : 'SYSTEM METRICS'}
              </span>

              <h3 className="text-2xl font-black leading-tight">
                {language === 'SW' ? 'Kujitolea kuimarisha Maisha ya Wakulima nchini Tanzania' : 'Empowering Tanzania agricultural community'}
              </h3>

              <div className="space-y-4 pt-2 text-xs">
                <div className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold block">Mikoa Inayolengwa (Tanzania):</span>
                    <span className="text-emerald-100">Morogoro (Kilosa), Dodoma (Bahi), Mbeya (Mbarali).</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold block">Teknolojia Inayotumika:</span>
                    <span className="text-emerald-100">Penman-Monteith, Satelaiti za NOAA/Open-Meteo, Beem API Gateway.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold block">Upimaji Unyevu:</span>
                    <span className="text-emerald-100">Tahadhari hutumwa kiotomatiki unyevu wa udongo ukishuka chini ya 40%.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-700/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={16} />
                  <span className="text-[11px] font-bold text-emerald-200">Wasaidizi wote: Admin & Engineers</span>
                </div>
                <span className="text-xs bg-white text-emerald-900 font-extrabold px-3 py-1 rounded-full font-mono">v3.0</span>
              </div>
            </div>

            {/* Right details */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
                {language === 'SW' ? 'KUHUSU SISI' : 'ABOUT US'}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                {t.aboutTitle}
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
                {t.aboutDesc1}
              </p>
              <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
                {t.aboutDesc2}
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <span className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-full">🌽 Mahindi</span>
                <span className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-full">🍅 Nyanya</span>
                <span className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-full">🌾 Mpunga</span>
                <span className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-full">🧅 Kitunguu</span>
                <span className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-full">🥔 Viazi</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CONTACT SECTION */}
      {activeSection === 'contact' && (
        <section className="py-16 px-4 max-w-4xl mx-auto w-full">
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/60 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
                {t.contactTitle}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {language === 'SW' ? 'Tutumie Ujumbe Wako' : 'Send Us Your Inquiry'}
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto">
                {t.contactSub}
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4 text-sm font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-600 text-xs">{t.contactName}</label>
                  <input 
                    type="text" 
                    required 
                    value={contactForm.name} 
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} 
                    placeholder="mf: Fatuma Juma" 
                    className="w-full border border-slate-200 rounded-xl p-3 text-slate-800 bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600 text-xs">{t.contactPhone}</label>
                  <input 
                    type="tel" 
                    required 
                    value={contactForm.phone} 
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })} 
                    placeholder="mf: 0794172297" 
                    className="w-full border border-slate-200 rounded-xl p-3 text-slate-800 bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 font-mono" 
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 text-xs">{t.contactEmail}</label>
                <input 
                  type="email" 
                  value={contactForm.email} 
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} 
                  placeholder="name@gmail.com" 
                  className="w-full border border-slate-200 rounded-xl p-3 text-slate-800 bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 font-mono" 
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 text-xs">{t.contactMsg}</label>
                <textarea 
                  required 
                  rows={4} 
                  value={contactForm.message} 
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} 
                  placeholder={language === 'SW' ? "Andika ujumbe wako hapa..." : "Write your inquiry here..."} 
                  className="w-full border border-slate-200 rounded-xl p-3 text-slate-800 bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20" 
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmittingContact}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmittingContact ? '...' : t.contactSend}
              </button>
            </form>

            {/* Offline Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-100 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-3 text-xs text-slate-600">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <span className="font-extrabold block text-slate-800">{language === 'SW' ? 'Tupigie' : 'Call Us'}</span>
                  <span className="font-mono text-slate-500 font-bold">+255 794 172 297</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 text-xs text-slate-600">
                <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <span className="font-extrabold block text-slate-800">Email</span>
                  <span className="font-mono text-slate-500 font-bold">info@smartirrigation.co.tz</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 text-xs text-slate-600">
                <div className="w-10 h-10 rounded-full bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="font-extrabold block text-slate-800">{language === 'SW' ? 'Ofisi Zetu' : 'Our Office'}</span>
                  <span className="font-mono text-slate-500 font-bold">Sokoine, Morogoro, Tanzania</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200/60 py-10 mt-auto text-xs text-slate-400 text-center font-mono relative z-10">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex justify-center gap-6 text-slate-500 font-extrabold pb-4 border-b border-slate-100">
            <button onClick={() => setActiveSection('home')} className="hover:text-emerald-700 transition cursor-pointer">{language === 'SW' ? 'Nyumbani' : 'Home'}</button>
            <button onClick={() => setActiveSection('services')} className="hover:text-emerald-700 transition cursor-pointer">{language === 'SW' ? 'Huduma' : 'Services'}</button>
            <button onClick={() => setActiveSection('about')} className="hover:text-emerald-700 transition cursor-pointer">{language === 'SW' ? 'Kuhusu' : 'About'}</button>
            <button onClick={() => setActiveSection('contact')} className="hover:text-emerald-700 transition cursor-pointer">{language === 'SW' ? 'Mawasiliano' : 'Contact'}</button>
          </div>
          <div className="space-y-1">
            <p>{t.footerRights}</p>
            <p className="text-emerald-700 font-black flex items-center justify-center gap-1.5">
              <ShieldCheck size={14} className="inline" />
              <span>Smart Irrigation Tanzania Pro v3.0 | Secure Platform</span>
            </p>
          </div>
        </div>
      </footer>

      {/* MODAL: LOGIN DIALOG */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-200/80 relative">
            {/* Close Button */}
            <button 
              type="button" 
              onClick={() => setShowLoginModal(false)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition text-lg font-bold w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              ×
            </button>

            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-sm animate-bounce" style={{ animationDuration: '3s' }}>
                <span className="text-3xl">🌾</span>
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Smart Irrigation</h2>
                <span className="text-xs text-emerald-600 font-extrabold font-mono tracking-wider uppercase block mt-0.5">Tanzania Pro</span>
              </div>
            </div>

            <div className="bg-emerald-50/70 text-emerald-800 text-[11px] font-bold p-3 rounded-xl border border-emerald-100 mb-5 text-center">
              {t.loginTitle}
            </div>

            {/* Login Form */}
            <form onSubmit={async (e) => {
              e.preventDefault();
              await onLogin(e);
              // App handles success / close or redirect in App.tsx
            }} className="space-y-4">
              <div className="space-y-1 text-xs">
                <label className="font-extrabold text-slate-600">{language === 'SW' ? 'Jina la Mtumiaji au Email:' : 'Username or Email:'}</label>
                <input 
                  type="text" 
                  required 
                  value={usernameInput} 
                  onChange={(e) => setUsernameInput(e.target.value)} 
                  placeholder="admin" 
                  className="w-full border border-slate-200 rounded-xl py-2.5 px-4 text-slate-800 bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 font-semibold" 
                />
              </div>

              <div className="space-y-1 text-xs">
                <label className="font-extrabold text-slate-600">{language === 'SW' ? 'Nenosiri:' : 'Password:'}</label>
                <div className="relative rounded-xl shadow-xs">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required 
                    value={passwordInput} 
                    onChange={(e) => setPasswordInput(e.target.value)} 
                    placeholder="Weka nenosiri..." 
                    className="w-full border border-slate-200 rounded-xl py-2.5 pl-4 pr-11 text-slate-800 bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 font-mono tracking-wide" 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)} 
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {passwordError && (
                <div className="text-xs font-extrabold text-red-600 bg-red-50 p-3 rounded-xl border border-red-100 flex items-start gap-1.5 animate-pulse">
                  <span className="shrink-0 text-sm">⚠️</span>
                  <span>{passwordError}</span>
                </div>
              )}

              <button 
                type="submit" 
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <KeyRound size={14} />
                <span>{language === 'SW' ? 'Ingia Kwenye Akaunti' : 'Authenticate & Unlock'}</span>
              </button>
            </form>

            {/* Demo Accounts Quick Login */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <span className="text-[10px] font-black text-slate-500 block mb-2.5 text-center uppercase tracking-wider">
                {t.loginQuick}
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button 
                  type="button" 
                  onClick={async () => {
                    await onLogin(undefined, "admin", "admin");
                    setShowLoginModal(false);
                  }} 
                  className="p-2 bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 rounded-xl text-left transition group cursor-pointer"
                >
                  <div className="text-[10px] font-extrabold text-slate-800 group-hover:text-emerald-800 block leading-tight">
                    {t.loginAdmin}
                  </div>
                  <div className="text-[9px] text-slate-400 group-hover:text-emerald-600 font-mono mt-0.5">admin / admin</div>
                </button>
                <button 
                  type="button" 
                  onClick={async () => {
                    await onLogin(undefined, "Wakulima@123", "Wakulima@123");
                    setShowLoginModal(false);
                  }} 
                  className="p-2 bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 rounded-xl text-left transition group cursor-pointer"
                >
                  <div className="text-[10px] font-extrabold text-slate-800 group-hover:text-emerald-800 block leading-tight">
                    {t.loginEngineer}
                  </div>
                  <div className="text-[9px] text-slate-400 group-hover:text-emerald-600 font-mono mt-0.5">Wakulima@123 / Wakulima@123</div>
                </button>
              </div>
            </div>

            <div className="text-center text-[9px] text-slate-400 font-bold font-mono border-t border-slate-100 pt-4 mt-5">
              Smart Irrigation Tanzania Pro v3.0
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
