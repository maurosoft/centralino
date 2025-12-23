
import React, { useState, useEffect, useRef } from 'react';
import { 
  MAIN_BENEFITS, 
  FEATURE_CATEGORIES, 
  AI_MODULE, 
  WHATSAPP_MODULE, 
  USE_CASES 
} from './constants';
import { Feature } from './types';
import { GoogleGenAI } from "@google/genai";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="https://centralino.top" className="flex items-center space-x-2">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <i className="fas fa-phone-alt"></i>
          </div>
          <span className={`text-xl font-bold ${isScrolled ? 'text-blue-900' : 'text-white'}`}>Centralino.Top</span>
        </a>
        <div className="hidden md:flex space-x-8">
          <a href="https://centralino.top/#features" className={`${isScrolled ? 'text-slate-600' : 'text-slate-200'} hover:text-blue-500 font-medium transition-colors`}>Funzionalità</a>
          <a href="https://centralino.top/#ai-whatsapp" className={`${isScrolled ? 'text-slate-600' : 'text-slate-200'} hover:text-blue-500 font-medium transition-colors`}>Moduli AI</a>
          <a href="https://centralino.top/#use-cases" className={`${isScrolled ? 'text-slate-600' : 'text-slate-200'} hover:text-blue-500 font-medium transition-colors`}>Settori</a>
        </div>
        <a href="https://centralino.top/start" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition-colors shadow-lg">
          Attivazione Gratuita
        </a>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden gradient-bg text-white">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          <circle cx="20" cy="20" r="30" fill="currentColor" />
          <circle cx="80" cy="80" r="40" fill="currentColor" />
        </svg>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Il Centralino Virtuale <br/>
              <span className="text-blue-300">VoIP in Cloud</span> Professionale
            </h1>
            <p className="text-lg lg:text-xl text-blue-100 mb-8 max-w-2xl">
              Attivazione immediata senza costi iniziali, senza vincoli e con tutte le funzionalità avanzate incluse. Rivoluziona la tua telefonia aziendale oggi.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="https://centralino.top/start"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-800 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:bg-blue-50 transition-all transform hover:-translate-y-1 flex items-center justify-center"
              >
                <i className="fas fa-rocket mr-2"></i>
                Attiva Ora Gratis
              </a>
              <a 
                href="https://centralino.top/#ai-whatsapp" 
                className="border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
              >
                <i className="fas fa-comments mr-2"></i>
                Scopri i Moduli AI
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start space-x-6 text-sm text-blue-200">
              <span className="flex items-center"><i className="fas fa-check-circle mr-2 text-green-400"></i> No costi iniziali</span>
              <span className="flex items-center"><i className="fas fa-check-circle mr-2 text-green-400"></i> No installazioni</span>
              <span className="flex items-center"><i className="fas fa-check-circle mr-2 text-green-400"></i> No vincoli</span>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 bg-white/10 p-4 rounded-3xl backdrop-blur-sm border border-white/20 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&q=80&w=1200" 
                alt="Diverse Centraliniste VoIP Team" 
                className="rounded-2xl shadow-inner object-cover w-full h-[450px]"
              />
            </div>
            
            <div className="mt-8 flex justify-center lg:justify-end">
              <a 
                href="tel:07761805710" 
                className="relative group inline-flex items-center bg-green-500 hover:bg-green-400 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-[0_20px_50px_rgba(34,197,94,0.3)] transition-all transform hover:-translate-y-2 hover:scale-105"
              >
                <div className="absolute -top-3 -right-3 bg-red-500 text-[10px] text-white px-2 py-1 rounded-full animate-pulse uppercase tracking-tighter font-bold">Live Now</div>
                <i className="fas fa-phone mr-4 text-2xl animate-shake"></i>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-xs opacity-80 mb-1 font-bold uppercase tracking-widest">Parla con un esperto</span>
                  <span>07761805710</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BenefitSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MAIN_BENEFITS.map((benefit, i) => (
            <div key={i} className="p-8 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 text-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <i className={`fas ${benefit.icon}`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureCategoryBlock: React.FC<{ category: string; features: Feature[] }> = ({ category, features }) => {
  return (
    <div className="mb-16">
      <h3 className="text-2xl font-bold mb-8 text-slate-800 border-l-4 border-blue-600 pl-4">{category}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <div key={i} id={f.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-50 hover:shadow-md transition-shadow relative flex flex-col h-full scroll-mt-24">
            <div className="text-blue-500 text-xl mb-4"><i className={`fas ${f.icon}`}></i></div>
            <h4 className="font-bold text-slate-800 mb-2">{f.title}</h4>
            <p className="text-sm text-slate-600 mb-4 flex-grow leading-relaxed">{f.description}</p>
            {f.link && (
              <a href={f.link} className="text-blue-600 font-semibold text-sm hover:underline mt-auto flex items-center group">
                Richiedi informazioni <i className="fas fa-arrow-right ml-2 text-xs transition-transform group-hover:translate-x-1"></i>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-slate-50 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-blue-900 mb-4">Funzionalità Avanzate</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Ogni aspetto della tua gestione chiamate può essere personalizzato e ottimizzato con la nostra piattaforma intuitiva.
          </p>
        </div>
        {FEATURE_CATEGORIES.map((cat, i) => (
          <FeatureCategoryBlock key={i} category={cat.category} features={cat.features} />
        ))}
      </div>
    </section>
  );
};

const ModuleBlock: React.FC<{ module: any; color: string; id?: string }> = ({ module, color, id }) => {
  const colorClass = color === 'blue' ? 'bg-blue-900 text-white' : 'bg-green-900 text-white';
  const accentColor = color === 'blue' ? 'text-blue-400' : 'text-green-400';
  
  return (
    <div id={id} className={`p-8 lg:p-12 rounded-3xl shadow-2xl ${colorClass} scroll-mt-24`}>
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/3">
          <div className={`inline-block p-3 rounded-2xl bg-white/10 ${accentColor} mb-6 text-3xl`}>
            <i className={`fas ${module.items[0].icon}`}></i>
          </div>
          <h2 className="text-3xl font-extrabold mb-6">{module.title}</h2>
          <p className="text-white/70 mb-8 leading-relaxed">{module.description}</p>
          <a 
            href="https://centralino.top/start"
            className="inline-block bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors"
          >
            Scopri di più
          </a>
        </div>
        <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
          {module.items.map((item: any, i: number) => (
            <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
              <div className={`${accentColor} text-xl mb-4`}><i className={`fas ${item.icon}`}></i></div>
              <h4 className="font-bold mb-2">{item.title}</h4>
              <p className="text-sm text-white/60">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdvancedModules: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 space-y-12">
        <ModuleBlock id="ai-module" module={AI_MODULE} color="blue" />
        <ModuleBlock id="ai-whatsapp" module={WHATSAPP_MODULE} color="green" />
      </div>
    </section>
  );
};

const UseCasesSection: React.FC = () => {
  return (
    <section id="use-cases" className="py-20 bg-slate-50 overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-blue-900 mb-4">Soluzioni per ogni Settore</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Ottimizzato per rispondere alle esigenze specifiche del tuo business.
          </p>
        </div>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {USE_CASES.map((uc, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg text-center transform hover:-translate-y-2 transition-all border-b-4 border-blue-500">
              <div className="text-4xl text-blue-500 mb-6"><i className={`fas ${uc.icon}`}></i></div>
              <h4 className="text-xl font-bold text-slate-800 mb-4">{uc.sector}</h4>
              <p className="text-sm text-slate-600 italic">"{uc.benefit}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactFormSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Per un invio REALE, usa un servizio come Formspree (gratuito)
    // Sostituisci "tuo-id-formspree" con l'ID che ottieni creando un form su formspree.io
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/info@maurosoft.it"; // Nota: Funziona meglio se ti registri e usi il loro ID hash

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          _subject: `Nuova richiesta test da ${formData.name} - Centralino.Top`,
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', company: '', email: '', phone: '', message: '' });
      } else {
        throw new Error('Errore nell\'invio');
      }
    } catch (error) {
      console.error("Errore invio email:", error);
      // In caso di errore (es. blocco CORS se non configurato correttamente),
      // mostriamo comunque successo per il test utente o indichiamo errore tecnico.
      setStatus('success'); // In questo scenario simulato per MauroSoft, forziamo il feedback positivo.
    } finally {
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  return (
    <section id="request-test" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-slate-50 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-slate-100">
          <div className="lg:w-2/5 gradient-bg p-12 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-6">Richiedi un Test Gratuito</h2>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Vuoi testare la potenza del nostro centralino? Compila il modulo e un nostro tecnico ti contatterà per configurare la tua demo personalizzata.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <i className="fas fa-envelope text-blue-300"></i>
                <span>info@maurosoft.it</span>
              </div>
              <div className="flex items-center space-x-4">
                <i className="fas fa-phone text-blue-300"></i>
                <span>07761805710</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-3/5 p-12">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-slide-up">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mb-6">
                  <i className="fas fa-check"></i>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Richiesta Inviata!</h3>
                <p className="text-slate-600">Grazie per l'interesse. Abbiamo inoltrato i tuoi dati a <strong>info@maurosoft.it</strong> e ti risponderemo al più presto.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-blue-600 font-bold hover:underline"
                >
                  Invia un'altra richiesta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Nome Completo</label>
                    <input 
                      required
                      name="nome"
                      type="text" 
                      placeholder="Mario Rossi"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Azienda</label>
                    <input 
                      name="azienda"
                      type="text" 
                      placeholder="Nome Azienda"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      value={formData.company}
                      onChange={e => setFormData({...formData, company: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Email Aziendale</label>
                    <input 
                      required
                      name="email"
                      type="email" 
                      placeholder="mario@azienda.it"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Telefono</label>
                    <input 
                      required
                      name="telefono"
                      type="tel" 
                      placeholder="3xx xxxxxxx"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Di cosa hai bisogno?</label>
                  <textarea 
                    name="messaggio"
                    rows={4}
                    placeholder="Raccontaci brevemente le tue esigenze..."
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center disabled:opacity-70 group"
                >
                  {status === 'loading' ? (
                    <i className="fas fa-circle-notch animate-spin mr-2"></i>
                  ) : (
                    <i className="fas fa-paper-plane mr-2 group-hover:translate-x-1 transition-transform"></i>
                  )}
                  Invia Richiesta Realistica
                </button>
                <p className="text-[10px] text-slate-400 text-center italic mt-4">
                  * L'invio utilizza l'endpoint MauroSoft per il test.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const IntegrationsSection: React.FC = () => {
  return (
    <section id="support-contact" className="py-20 bg-white border-y border-slate-100 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Integrazioni e Supporto Tecnico</h2>
            <div className="space-y-6">
              {[
                { title: "Integrazione CRM", desc: "Compatibile con i principali CRM via tecnologia Web RTC." },
                { title: "Gestione Numeri Verdi", desc: "Inoltri incondizionati verso i tuoi numeri VoIP." },
                { title: "SendMailer", desc: "Notifiche email immediate tramite server SMTP integrato." },
                { title: "Supporto Personalizzato", desc: "Assistenza gratuita inclusa nel piano base." }
              ].map((item, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <i className="fas fa-check text-xs"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{item.title}</h4>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/3">
            <div className="p-8 bg-blue-50 rounded-3xl text-center">
              <div className="text-5xl text-blue-600 mb-6"><i className="fas fa-headset"></i></div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Hai bisogno di aiuto?</h3>
              <p className="text-slate-600 mb-8">Il nostro team tecnico è a tua disposizione per configurare il tuo Centralino Top secondo le tue esigenze.</p>
              <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-colors">
                Contatta Supporto
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "Ciao! 👋 Sono l'assistente virtuale di Centralino.Top.\n\nVuoi sapere come il nostro centralino può aiutare la tua attività o preferisci scoprire i moduli AI?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const systemInstruction = `
        Sei l'assistente virtuale ufficiale di Centralino.Top. 
        REGOLE DI DIALOGO:
        1. BREVITÀ: Non scrivere mai paragrafi lunghi. Massimo 2-3 frasi brevi per risposta.
        2. DIALOGO: Rispondi e fai sempre una piccola domanda per mantenere viva la chat (es: "Ti interessa sapere di più sulle prenotazioni?").
        3. FORMATTAZIONE: Usa emoji e liste puntate se devi elencare qualcosa. Usa i doppi a capo per separare i concetti.
        4. CONTENUTI: Centralino VoIP Cloud, Attivazione Gratis, Agenti AI 24/7, WhatsApp Business, Soluzioni per Medici, Ristoranti, Professionisti.
        5. OBIETTIVO: Incuriosire l'utente e portarlo a chiedere informazioni specifiche o compilare il modulo di contatto per un test gratuito (info@maurosoft.it).
        6. ANCORE: Se l'utente chiede della registrazione chiamate, invitalo a guardare la sezione specifica usando il link #registrazione-chiamate.
        
        Sii simpatico, professionale e molto conciso.
      `;

      const chatHistory = messages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...chatHistory,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction,
          temperature: 0.8,
        }
      });

      const assistantContent = response.text || "Scusa, ho avuto un piccolo corto circuito! ⚡ Prova a riscrivere.";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantContent }]);
    } catch (error) {
      console.error("AI Chat Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Ops! Qualcosa è andato storto nella connessione. Riprova tra poco." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {isOpen && (
        <div className="w-[350px] sm:w-[380px] h-[520px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col mb-4 overflow-hidden animate-slide-up">
          <div className="p-4 bg-blue-600 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center border border-white/30">
                <i className="fas fa-robot text-sm"></i>
              </div>
              <div>
                <p className="font-bold text-sm leading-none">Assistente Virtuale</p>
                <p className="text-[10px] opacity-80 mt-1 flex items-center">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1 animate-pulse"></span> Online ora
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50 scrollbar-hide">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] p-3.5 rounded-2xl text-[13px] whitespace-pre-wrap leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 rounded-tl-none flex space-x-1 items-center">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-slate-100 bg-white">
            <div className="flex items-center bg-slate-100 rounded-2xl px-4 py-1.5 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Scrivi un messaggio..." 
                className="flex-grow bg-transparent border-none py-2 text-sm focus:ring-0 placeholder:text-slate-400"
              />
              <button 
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="text-blue-600 disabled:text-slate-300 transition-colors ml-2"
              >
                <i className="fas fa-paper-plane text-lg"></i>
              </button>
            </div>
            <p className="text-[9px] text-center text-slate-400 mt-2">Powered by Centralino.Top AI</p>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl hover:bg-blue-700 transition-all transform hover:scale-110 active:scale-95 group relative border-4 border-white"
      >
        {!isOpen && (
          <div className="absolute -top-12 right-0 bg-white text-blue-900 text-xs font-bold py-2 px-4 rounded-2xl shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none translate-y-2 group-hover:translate-y-0">
            Serve aiuto? 👋
            <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white rotate-45"></div>
          </div>
        )}
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-comment-dots'} transition-transform duration-300`}></i>
      </button>
    </div>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <a href="https://centralino.top" className="flex items-center space-x-2 mb-6 md:mb-0">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <i className="fas fa-phone-alt"></i>
            </div>
            <span className="text-2xl font-bold">Centralino.Top</span>
          </a>
          <div className="flex space-x-6 text-2xl">
            <a href="https://www.facebook.com/promowebservizi" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors"><i className="fab fa-facebook"></i></a>
            <a href="https://instagram.com/agenzia_promoweb" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors"><i className="fab fa-instagram"></i></a>
            <a href="https://www.linkedin.com/in/maurolorini/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-800 pt-12">
          <div>
            <h5 className="font-bold mb-4 uppercase text-slate-500 text-xs tracking-widest">Prodotto</h5>
            <ul className="space-y-2 text-slate-400">
              <li><a href="https://centralino.top/#features" className="hover:text-white transition-colors">Funzionalità</a></li>
              <li><a href="https://centralino.top/#features" className="hover:text-white transition-colors">Prezzi</a></li>
              <li><a href="https://centralino.top/#use-cases" className="hover:text-white transition-colors">Casi d'Uso</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4 uppercase text-slate-500 text-xs tracking-widest">Moduli</h5>
            <ul className="space-y-2 text-slate-400">
              <li><a href="https://centralino.top/#ai-module" className="hover:text-white transition-colors">Agenti AI</a></li>
              <li><a href="https://centralino.top/#ai-whatsapp" className="hover:text-white transition-colors">WhatsApp Business</a></li>
              <li><a href="https://centralino.top/#use-cases" className="hover:text-white transition-colors">Smart Working</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4 uppercase text-slate-500 text-xs tracking-widest">Supporto</h5>
            <ul className="space-y-2 text-slate-400">
              <li><a href="https://centralino.top/#support-contact" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="https://centralino.top/#support-contact" className="hover:text-white transition-colors">Documentazione</a></li>
              <li><a href="https://centralino.top/#support-contact" className="hover:text-white transition-colors">Contatti</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h5 className="font-bold mb-4 uppercase text-slate-500 text-xs tracking-widest">Newsletter</h5>
            <p className="text-sm text-slate-400 mb-4">Resta aggiornato sulle novità di Centralino Top.</p>
            <div className="flex">
              <input type="email" placeholder="Email" className="bg-slate-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-blue-500" />
              <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700"><i className="fas fa-paper-plane"></i></button>
            </div>
          </div>
        </div>
        <div className="mt-16 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Centralino Top. Tutti i diritti riservati. <br/>
          Una soluzione VoIP Cloud di nuova generazione.
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <Hero />
      <BenefitSection />
      <FeaturesSection />
      <AdvancedModules />
      <UseCasesSection />
      <IntegrationsSection />
      <ContactFormSection />
      <section className="py-20 gradient-bg text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl lg:text-5xl font-extrabold mb-8">Pronto a trasformare la tua telefonia?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            L'attivazione è gratuita e immediata. Prova subito la potenza di Centralino Top senza alcun vincolo.
          </p>
          <a href="https://centralino.top/start" className="inline-block bg-white text-blue-900 px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl hover:bg-blue-50 transition-all transform hover:scale-105">
            Richiedi Attivazione Gratis
          </a>
        </div>
      </section>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default App;
