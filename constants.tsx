
import { FeatureCategory, UseCase, ModuleSection } from './types';

export const MAIN_BENEFITS = [
  { title: "Attivazione Gratuita", desc: "Nessun costo iniziale, installazione o vincolo di durata.", icon: "fa-bolt" },
  { title: "Piano Base Completo", desc: "Include 1 numero nazionale, 5 interni e app mobile (iOS/Android).", icon: "fa-gift" },
  { title: "Smart Working", desc: "Gestibile da PC e Smartphone ovunque tu sia.", icon: "fa-laptop-house" },
  { title: "Supporto Dedicato", desc: "Assistenza tecnica personalizzata gratuita inclusa.", icon: "fa-headset" },
];

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    category: "Gestione Flusso Chiamate",
    features: [
      { title: "IVR", description: "Filtra e indirizza le chiamate tramite tastierino (es. Premi 1 per vendite).", icon: "fa-sitemap" },
      { title: "Code di Ricezione", description: "Gestione priorità e musica d'attesa personalizzata.", icon: "fa-layer-group" },
      { title: "Funzione DISA", description: "Consente di digitare direttamente l'interno desiderato.", icon: "fa-phone-volume" },
      { title: "Follow Me", description: "Uno stesso interno su più dispositivi contemporaneamente.", icon: "fa-mobile-alt" },
    ]
  },
  {
    category: "Personalizzazione e Automazione",
    features: [
      { title: "Gestione Aperture", description: "Orari settimanali e comportamenti fuori orario.", icon: "fa-clock" },
      { title: "Audio Personalizzati", description: "TTS integrato basato su Amazon Polly per messaggi istantanei.", icon: "fa-microphone" },
      { title: "Text to Speech HD", description: "Versione AI avanzata per file audio in alta definizione.", icon: "fa-robot" },
      { title: "Ferie e Festività", description: "Pianificazione anticipata della gestione chiamate nei giorni festivi.", icon: "fa-calendar-check" },
    ]
  },
  {
    category: "Sicurezza e Controllo",
    features: [
      { id: "registrazione-chiamate", title: "Registrazione Chiamate", description: "Archiviazione sicura delle conversazioni in arrivo.", icon: "fa-record-vinyl", link: "https://centralino.top/#support-contact" },
      { title: "Filtro ANTISPAM", description: "Blocco automatico delle chiamate indesiderate da numeri noti.", icon: "fa-shield-halved" },
      { title: "Segreteria in Email", description: "Ricevi i messaggi vocali direttamente nella tua posta.", icon: "fa-envelope-open-text", link: "https://centralino.top/#support-contact" },
      { title: "Whitelist / Blacklist", description: "Controllo granulare su chi può chiamarti e chi bloccare.", icon: "fa-list-check" },
      { title: "Analisi Traffico", description: "Report grafici e statistiche sulle chiamate effettuate e ricevute.", icon: "fa-chart-line" },
      { title: "Crittografia TLS/SRTP", description: "Massima sicurezza per le tue conversazioni VoIP in transito.", icon: "fa-lock" },
      { title: "Pannello Cloud", description: "Gestione centralizzata e immediata di ogni interno via web.", icon: "fa-cloud-gear" },
      { title: "Report Export", description: "Esporta i dati delle chiamate in formato PDF o Excel con un click.", icon: "fa-file-export" },
    ]
  }
];

export const AI_MODULE: ModuleSection = {
  title: "Modulo Intelligenza Artificiale (AI)",
  description: "Potenzia il tuo centralino con Agenti Virtuali intelligenti disponibili 24/7.",
  items: [
    { title: "Agenti Virtuali", description: "Gestione autonoma delle risposte e ottimizzazione flussi.", icon: "fa-brain" },
    { title: "Notifiche Mail", description: "Invio automatico delle richieste alla casella desiderata.", icon: "fa-envelope" },
    { title: "Trasferimenti Smart", description: "Passaggio intelligente a operatori reali o altri agenti.", icon: "fa-share-nodes" },
    { title: "Integrazione API", description: "Segnalazioni dirette a sistemi esterni gestionali.", icon: "fa-code" },
  ]
};

export const WHATSAPP_MODULE: ModuleSection = {
  title: "Modulo WhatsApp Business",
  description: "Sincronizza il tuo account WhatsApp Business con il centralino.",
  items: [
    { title: "Automazione Messaggi", description: "Invio link di prenotazione durante o dopo la chiamata.", icon: "fa-comments" },
    { title: "Gestione Prenotazioni", description: "Ideale per ristoranti, medici e studi professionali.", icon: "fa-book-bookmark" },
    { title: "IVR Integrato WhatsApp", description: "Pressione tasto per ricevere link via chat invece di attendere.", icon: "fa-link" },
    { title: "Account Business", description: "Integrazione nativa diretta e professionale.", icon: "fa-whatsapp" },
  ]
};

export const USE_CASES: UseCase[] = [
  { sector: "Studi Medici", benefit: "Gestione appuntamenti e urgenze semplificata.", icon: "fa-user-md" },
  { sector: "Ristorazione", benefit: "Prenotazioni automatizzate senza perdere chiamate.", icon: "fa-utensils" },
  { sector: "E-Commerce", benefit: "Servizio clienti rapido e professionale.", icon: "fa-shopping-cart" },
  { sector: "Studi Professionali", benefit: "Efficienza e mobilità per avvocati e consulenti.", icon: "fa-briefcase" },
  { sector: "Condomini", benefit: "Coordinamento facilitato tra fornitori e tecnici.", icon: "fa-building" },
];
