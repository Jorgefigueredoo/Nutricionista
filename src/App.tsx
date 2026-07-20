import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone,
  MapPin,
  Clock,
  Menu,
  X,
  Star,
  Check,
  ChevronDown,
  ChevronUp,
  Calendar,
  Activity,
  Users,
  ShieldCheck,
  ArrowRight,
  Map,
  MessageSquare,
  Sparkles,
  Heart,
  Send,
  ExternalLink
} from "lucide-react";

// Use direct string paths for Vite public/src assets to avoid TS import module errors
const blazerImg = "/src/assets/images/clara_viana_blazer_branco_1784562135367.jpg";
const tabletImg = "/src/assets/images/clara_viana_tablet_1784562159622.jpg";
const receptionImg = "/src/assets/images/imedi_recepcao_1784562175015.jpg";
const brandImg = "/src/assets/images/clara_viana_marca_1784562189227.jpg";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Form States
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const whatsappNumber = "5581998740456";
  const defaultMessage = "Olá, Dra. Clara. Encontrei seu contato pelo site e gostaria de receber informações sobre o acompanhamento nutricional.";
  const encodedDefaultMessage = encodeURIComponent(defaultMessage);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedDefaultMessage}`;

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      setFormError("Por favor, preencha os campos obrigatórios (Nome e Telefone/WhatsApp).");
      return;
    }
    if (!privacyAccepted) {
      setFormError("Você precisa aceitar a Política de Privacidade.");
      return;
    }

    setFormError("");
    setFormSubmitted(true);

    // Form submission succeeds, we can offer direct WhatsApp redirect
    const userMsg = `Olá, Dra. Clara! Meu nome é ${name}. Encontrei seu contato pelo site. Telefone: ${phone}. ${message ? `Mensagem: ${message}` : "Gostaria de saber mais sobre o acompanhamento nutricional."}`;
    const encodedUserMsg = encodeURIComponent(userMsg);
    setTimeout(() => {
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedUserMsg}`, "_blank");
    }, 1500);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Nav items list
  const navItems = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Áreas de Atuação", href: "#areas" },
    { label: "Acompanhamento", href: "#acompanhamento" },
    { label: "Avaliações", href: "#avaliacoes" },
    { label: "Localização", href: "#localizacao" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-sand-50 selection:bg-sage-200 selection:text-sage-950">
      
      {/* 1. Header (Cabeçalho Fixo e Responsivo) */}
      <header className="sticky top-0 z-50 bg-sand-50/90 backdrop-blur-md border-b border-sage-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-sage-500 rounded-lg p-1">
            <img 
              src={brandImg} 
              alt="Logotipo Clara Viana" 
              className="w-10 h-10 rounded-full border border-sage-200 object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-lg sm:text-xl font-display font-semibold text-sage-950 tracking-tight leading-none">
                Clara Viana
              </h1>
              <p className="text-xs text-sage-600 mt-1 font-medium flex items-center gap-1.5">
                Nutricionista <span className="inline-block w-1 h-1 rounded-full bg-gold-500"></span> <span className="text-[10px] bg-sage-100 text-sage-800 px-1.5 py-0.2 rounded font-mono">CRN-6 30785</span>
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-earth-800 hover:text-sage-600 transition-colors duration-200 relative py-1 focus:outline-none focus:ring-2 focus:ring-sage-500 rounded-md px-1.5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
              id="btn-header-agendar"
            >
              <MessageSquare className="w-4 h-4 fill-white/10" />
              Agendar pelo WhatsApp
            </a>
          </div>

          {/* Hamburger Menu Mobile button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-sage-950 hover:bg-sage-100 rounded-full focus:outline-none focus:ring-2 focus:ring-sage-500"
            aria-label="Abrir menu"
            id="btn-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-sand-50 border-t border-sage-100 overflow-hidden"
              id="mobile-drawer"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 text-base font-medium text-earth-800 hover:text-sage-600 hover:bg-sage-50 rounded-xl transition-all duration-150"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-4 px-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-sage-600 hover:bg-sage-700 text-white font-semibold py-3.5 px-6 rounded-full shadow-md transition-all duration-200"
                  >
                    <MessageSquare className="w-5 h-5 fill-white/10" />
                    Agendar pelo WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Seção Principal (Hero) */}
      <section id="inicio" className="relative py-12 md:py-20 lg:py-24 bg-gradient-to-b from-sand-50 via-sage-50/20 to-sand-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {/* Discrete tag */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sage-100 text-sage-800 text-xs font-semibold tracking-wide uppercase mx-auto lg:mx-0">
                  <Sparkles className="w-3.5 h-3.5 text-gold-500 fill-gold-500/10 animate-pulse" />
                  Nutrição Geriátrica & Longevidade Ativa
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-sage-950 leading-[1.1] tracking-tight">
                  Nutrição para viver <br className="hidden sm:inline"/>
                  <span className="text-sage-600 relative">
                    mais e melhor
                    <span className="absolute left-0 bottom-1 w-full h-[3px] bg-gold-200 rounded-full"></span>
                  </span>
                  .
                </h1>

                <p className="text-lg text-earth-800 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Acompanhamento nutricional individualizado para promover força, autonomia, saúde e qualidade de vida em todas as fases do envelhecimento.
                </p>

                {/* Stars and rating badge */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 py-2">
                  <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-sage-100">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 text-gold-500 fill-gold-500" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-sage-950 font-mono">5,0 de 5,0</span>
                  </div>
                  <span className="text-xs text-sage-700 font-medium bg-sage-100/50 px-3 py-1.5 rounded-full">
                    Excelente: 23 avaliações públicas no Google
                  </span>
                </div>

                {/* Buttons Action */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-sage-600 hover:bg-sage-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-base"
                    id="btn-hero-agendar"
                  >
                    <MessageSquare className="w-5 h-5 fill-white/10" />
                    Agendar atendimento
                  </a>
                  <a
                    href="#areas"
                    className="inline-flex items-center justify-center gap-2 border border-sage-500 hover:border-sage-700 bg-transparent text-sage-800 hover:text-sage-950 hover:bg-sage-50 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base"
                    id="btn-hero-areas"
                  >
                    Conhecer áreas de atuação
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Tiny Footer info */}
                <div className="pt-6 border-t border-sage-100/80 flex items-center justify-center lg:justify-start gap-3 text-xs text-sage-600">
                  <span className="font-semibold text-earth-800">Clara Viana</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-200"></span>
                  <span>Nutricionista Clínica Funcional</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-200"></span>
                  <span className="font-mono">CRN-6 30785</span>
                </div>
              </motion.div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="relative w-full max-w-sm sm:max-w-md"
              >
                {/* Decorative Background Shapes */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-sage-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute -bottom-8 -right-6 w-36 h-36 bg-gold-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-2000"></div>
                
                {/* Principal Image Framed */}
                <div className="relative bg-white p-3 rounded-3xl shadow-xl border border-sage-100 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <img
                    src={blazerImg}
                    alt="Clara Viana, nutricionista em Recife"
                    className="w-full aspect-square object-cover rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-4 left-6 right-6 bg-sand-50/95 backdrop-blur-sm border border-sage-100 p-3.5 rounded-xl shadow-md text-center">
                    <p className="text-xs font-semibold text-sage-950 font-display">Dra. Clara Viana</p>
                    <p className="text-[10px] text-sage-600 font-medium">Especialista em Nutrição e Saúde na Longevidade</p>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Seção de Apresentação (Sobre) */}
      <section id="sobre" className="py-16 md:py-24 bg-white border-y border-sage-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md">
                <div className="absolute inset-0 bg-sage-100 rounded-3xl transform -rotate-3"></div>
                <img
                  src={tabletImg}
                  alt="Nutricionista Clara Viana durante atendimento profissional"
                  className="relative z-10 w-full aspect-[3/4] object-cover rounded-3xl shadow-lg border border-sage-100"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Acolhimento & Ciência</span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-sage-950">
                  Cuidado nutricional para uma longevidade com mais saúde
                </h2>
              </div>

              <div className="text-earth-800 space-y-4 text-base leading-relaxed">
                <p>
                  Clara Viana é nutricionista e atua com acompanhamento nutricional voltado ao envelhecimento saudável, à manutenção da força muscular e à promoção da autonomia e da qualidade de vida.
                </p>
                <p>
                  Seu atendimento considera a rotina, o histórico de saúde, as preferências alimentares e as necessidades individuais de cada paciente. A proposta é construir estratégias alimentares possíveis, seguras e adequadas a cada fase da vida.
                </p>
              </div>

              {/* Editable Academic space requested */}
              <div className="bg-sand-50/80 rounded-2xl p-6 border border-sage-100 space-y-4">
                <h3 className="text-sm font-semibold text-sage-950 uppercase tracking-wider">Qualificações Acadêmicas e Informações Gerais</h3>
                <ul className="space-y-2.5 text-sm text-earth-800">
                  <li className="flex items-start gap-2">
                    <Check className="w-4.5 h-4.5 text-sage-600 shrink-0 mt-0.5" />
                    <span><strong>Graduação:</strong> [Adicionar formação acadêmica]</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4.5 h-4.5 text-sage-600 shrink-0 mt-0.5" />
                    <span><strong>Pós-graduação:</strong> [Adicionar especialização]</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4.5 h-4.5 text-sage-600 shrink-0 mt-0.5" />
                    <span><strong>Cursos complementares:</strong> Nutrição em Sarcopenia, Longevidade e Doenças Crônicas Degenerativas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4.5 h-4.5 text-sage-600 shrink-0 mt-0.5" />
                    <span><strong>Atendimento Presencial:</strong> Espinheiro, Recife - PE (IMEDI)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4.5 h-4.5 text-sage-600 shrink-0 mt-0.5" />
                    <span><strong>Atendimento Online:</strong> [Confirmar disponibilidade de atendimento online]</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sage-600 hover:text-sage-700 font-semibold text-sm group"
                >
                  Falar diretamente com a Dra. Clara
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Áreas de Atuação */}
      <section id="areas" className="py-16 md:py-24 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Tratamentos & Abordagens</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-sage-950">
              Áreas de atuação e cuidados especializados
            </h2>
            <p className="text-sm text-sage-700">
              Cuidado humanizado e científico focado em força muscular, saúde metabólica e autonomia do paciente idoso ou adulto em processo de envelhecimento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: Envelhecimento Saudável */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sage-100 shadow-sm hover:shadow-md hover:border-sage-200 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-sage-950">Envelhecimento saudável</h3>
                <p className="text-sm text-earth-800 leading-relaxed">
                  Estratégias nutricionais individualizadas para ajudar na manutenção da saúde, da disposição, da independência e da qualidade de vida durante o envelhecimento.
                </p>
                <div className="pt-2">
                  <p className="text-xs font-semibold text-sage-950 mb-1">Tópicos trabalhados:</p>
                  <ul className="grid grid-cols-1 gap-1 text-xs text-sage-800">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Alimentação equilibrada
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Prevenção de deficiências
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Manutenção da autonomia
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Organização de rotina
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Saúde óssea e muscular
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Qualidade de vida
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 2: Sarcopenia */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sage-100 shadow-sm hover:shadow-md hover:border-sage-200 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-sage-950">Sarcopenia</h3>
                <p className="text-sm text-earth-800 leading-relaxed">
                  Acompanhamento nutricional direcionado à prevenção e ao cuidado da perda progressiva de massa, força e função muscular.
                </p>
                <div className="pt-2">
                  <p className="text-xs font-semibold text-sage-950 mb-1">Inclusões do plano:</p>
                  <ul className="grid grid-cols-1 gap-1 text-xs text-sage-800">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Avaliação da ingestão proteica
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Organização das refeições
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Preservação de massa muscular
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Suporte associado à atividade física
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Adequação de vitaminas e minerais
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Estratégias de ingestão alimentar
                    </li>
                  </ul>
                </div>
                {/* Required warning notice */}
                <p className="text-[11px] leading-tight text-sage-600 italic border-l-2 border-gold-500 pl-2">
                  O acompanhamento nutricional deve ser realizado de maneira integrada às orientações médicas e de outros profissionais de saúde.
                </p>
              </div>
            </div>

            {/* Card 3: Doenças Neurodegenerativas */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sage-100 shadow-sm hover:shadow-md hover:border-sage-200 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-sage-950">Doenças neurodegenerativas</h3>
                <p className="text-sm text-earth-800 leading-relaxed">
                  Orientação nutricional para pacientes e familiares diante de condições que podem afetar a memória, a mobilidade, a mastigação, a deglutição, o apetite e a independência alimentar.
                </p>
                <div className="pt-2">
                  <p className="text-xs font-semibold text-sage-950 mb-1">Inclusões do plano:</p>
                  <ul className="grid grid-cols-1 gap-1 text-xs text-sage-800">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Adequação de consistência (textura)
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Organização da alimentação diária
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Prevenção da perda de peso
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Suporte aos familiares e cuidadores
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Avaliação de dificuldades de deglutição
                    </li>
                  </ul>
                </div>
                {/* Required ethical notice */}
                <p className="text-[11px] leading-tight text-sage-600 italic border-l-2 border-sage-500 pl-2">
                  A orientação nutricional auxilia no suporte ao bem-estar e não substitui o tratamento médico ou deve ser apresentada como cura de doenças neurodegenerativas.
                </p>
              </div>
            </div>

            {/* Card 4: Nutrição e Longevidade */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sage-100 shadow-sm hover:shadow-md hover:border-sage-200 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-sage-950">Nutrição e longevidade</h3>
                <p className="text-sm text-earth-800 leading-relaxed">
                  Planejamento alimentar voltado à promoção da saúde e à construção de hábitos sustentáveis para viver com mais disposição, funcionalidade e bem-estar.
                </p>
                <div className="pt-2">
                  <p className="text-xs font-semibold text-sage-950 mb-1">Tópicos abordados:</p>
                  <ul className="grid grid-cols-1 gap-1 text-xs text-sage-800">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Alimentação preventiva
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Manutenção da força
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Saúde cardiovascular
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Saúde intestinal e metabólica
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Hábitos sustentáveis
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 5: Nutrição da Pessoa Idosa */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-sage-100 shadow-sm hover:shadow-md hover:border-sage-200 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sage-50 flex items-center justify-center text-sage-600">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-sage-950">Nutrição da pessoa idosa</h3>
                <p className="text-sm text-earth-800 leading-relaxed">
                  Atendimento adaptado às mudanças fisiológicas, sociais e alimentares que podem surgir ao longo do envelhecimento.
                </p>
                <div className="pt-2">
                  <p className="text-xs font-semibold text-sage-950 mb-1">Queixas comuns cuidadas:</p>
                  <ul className="grid grid-cols-1 gap-1 text-xs text-sage-800">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Falta de apetite
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Dificuldade para mastigar ou engolir
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Alterações involuntárias de peso
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Baixa ingestão de líquidos
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage-500" /> Polimedicação (múltiplos remédios)
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* CTA Extra block inside grid as a premium touch */}
            <div className="bg-gradient-to-br from-sage-500 to-sage-700 text-white rounded-2xl p-6 sm:p-8 shadow-md flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-lg font-display font-semibold text-white">Precisa de outra abordagem ou tem dúvidas?</h3>
                <p className="text-xs text-sage-100 leading-relaxed">
                  Não encontrou exatamente a sua necessidade? Entre em contato para verificar a possibilidade de acompanhamento personalizado.
                </p>
              </div>
              <div className="pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white text-sage-950 hover:bg-sage-50 font-semibold py-3 px-5 rounded-full shadow-sm text-xs transition-all duration-150"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-sage-950/10" />
                  Verificar disponibilidade
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Para quem é o acompanhamento */}
      <section className="py-16 bg-white border-y border-sage-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-4 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Para Quem?</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-sage-950">
                O acompanhamento nutricional pode ajudar você ou sua família em diferentes momentos
              </h2>
              <p className="text-sm text-sage-700">
                Nosso foco é auxiliar na manutenção da vitalidade física e mental, respeitando a bagagem de cada paciente.
              </p>
              
              <div className="bg-sage-50 p-4 rounded-xl border border-sage-100 text-xs text-sage-700 italic max-w-md mx-auto lg:mx-0">
                * Nota ética: Cada pessoa possui um organismo único. Os resultados dependem da resposta individual e do acompanhamento global de saúde.
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Pessoas que desejam envelhecer com mais saúde e disposição.",
                  "Pessoas idosas com perda involuntária de peso ou massa muscular.",
                  "Pacientes com diagnóstico estabelecido ou risco de sarcopenia.",
                  "Familiares e cuidadores buscando suporte para organizar a alimentação.",
                  "Pessoas com perda de apetite, mastigação ou deglutição difícil.",
                  "Adultos que desejam agir preventivamente hoje para garantir o futuro.",
                  "Pacientes com condições neurodegenerativas sob acompanhamento médico."
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 bg-sand-50 p-4 rounded-xl border border-sage-100 items-start">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sage-100 text-sage-600 text-xs font-semibold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-earth-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Como funciona o acompanhamento (4 etapas) */}
      <section id="acompanhamento" className="py-16 md:py-24 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Passo a Passo</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-sage-950">
              Como funciona o acompanhamento nutricional?
            </h2>
            <p className="text-sm text-sage-700">
              Um processo estruturado com escuta ativa, dedicação técnica e respeito à sua história de vida.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-6 border border-sage-100 relative shadow-sm">
              <div className="absolute top-4 right-4 text-3xl font-display font-bold text-sage-200">01</div>
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center bg-sage-50 text-sage-600 p-3 rounded-xl font-semibold text-sm">
                  Contato
                </div>
                <h3 className="text-lg font-bold text-sage-950">1. Primeiro contato</h3>
                <p className="text-xs text-earth-800 leading-relaxed">
                  O paciente ou familiar entra em contato pelo WhatsApp para receber informações sobre o atendimento e realizar o agendamento de forma simples.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-6 border border-sage-100 relative shadow-sm">
              <div className="absolute top-4 right-4 text-3xl font-display font-bold text-sage-200">02</div>
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center bg-sage-50 text-sage-600 p-3 rounded-xl font-semibold text-sm">
                  Avaliação
                </div>
                <h3 className="text-lg font-bold text-sage-950">2. Avaliação nutricional</h3>
                <p className="text-xs text-earth-800 leading-relaxed">
                  Durante a consulta, são detalhadamente avaliados o histórico de saúde, exames, rotinas diárias, preferências, dificuldades e objetivos de vida.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-6 border border-sage-100 relative shadow-sm">
              <div className="absolute top-4 right-4 text-3xl font-display font-bold text-sage-200">03</div>
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center bg-sage-50 text-sage-600 p-3 rounded-xl font-semibold text-sm">
                  Estratégia
                </div>
                <h3 className="text-lg font-bold text-sage-950">3. Estratégia individual</h3>
                <p className="text-xs text-earth-800 leading-relaxed">
                  As orientações são desenvolvidas sob medida, priorizando soluções práticas, prazerosas e nutricionalmente adequadas ao bem-estar cotidiano.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-2xl p-6 border border-sage-100 relative shadow-sm">
              <div className="absolute top-4 right-4 text-3xl font-display font-bold text-sage-200">04</div>
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center bg-sage-50 text-sage-600 p-3 rounded-xl font-semibold text-sm">
                  Evolução
                </div>
                <h3 className="text-lg font-bold text-sage-950">4. Acompanhamento</h3>
                <p className="text-xs text-earth-800 leading-relaxed">
                  A evolução é avaliada nas consultas de retorno, onde ajustamos o planejamento alimentar para se adequar às mudanças e garantir constância.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 p-5 rounded-2xl bg-sage-100/50 border border-sage-200 text-xs sm:text-sm text-sage-800 text-center max-w-3xl mx-auto italic font-medium">
            “Cada pessoa possui necessidades específicas. A frequência das consultas e as estratégias nutricionais dependem da avaliação individual realizada na primeira consulta.”
          </div>
        </div>
      </section>

      {/* 7. Diferenciais */}
      <section className="py-16 bg-white border-y border-sage-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Por que escolher?</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-sage-950">
              Diferenciais do atendimento
            </h2>
            <p className="text-sm text-sage-700">
              Construindo pontes entre saúde física, prazer à mesa e o bem-estar familiar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                title: "Atendimento individualizado",
                desc: "As orientações são desenvolvidas de acordo com a realidade e as necessidades de cada paciente.",
                icon: <Users className="w-5 h-5 text-sage-600" />
              },
              {
                title: "Escuta e acolhimento",
                desc: "O atendimento valoriza a história, as dificuldades e as preferências alimentares de cada pessoa.",
                icon: <Heart className="w-5 h-5 text-sage-600" />
              },
              {
                title: "Orientação para familiares",
                desc: "Quando necessário, familiares e cuidadores podem participar do processo de acompanhamento.",
                icon: <Activity className="w-5 h-5 text-sage-600" />
              },
              {
                title: "Estratégias possíveis",
                desc: "O planejamento nutricional considera a rotina e busca soluções que possam ser mantidas no dia a dia.",
                icon: <Sparkles className="w-5 h-5 text-sage-600" />
              },
              {
                title: "Cuidado integrado",
                desc: "O acompanhamento nutricional pode ser realizado em conjunto com as recomendações de médicos e outros profissionais.",
                icon: <ShieldCheck className="w-5 h-5 text-sage-600" />
              }
            ].map((dif, idx) => (
              <div key={idx} className="bg-sand-50 p-6 rounded-2xl border border-sage-100 shadow-xs flex flex-col justify-start gap-3 hover:bg-white hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-xs">
                  {dif.icon}
                </div>
                <h4 className="font-bold text-sm text-sage-950">{dif.title}</h4>
                <p className="text-xs text-earth-800 leading-relaxed">{dif.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Avaliações (O que os pacientes dizem) */}
      <section id="avaliacoes" className="py-16 md:py-24 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Reconhecimento</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-sage-950">
              O que os pacientes dizem
            </h2>
            <div className="flex justify-center items-center gap-2 pt-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 text-gold-500 fill-gold-500" />
                ))}
              </div>
              <span className="text-sm font-semibold text-sage-950 font-mono">5,0 de 5 no Google</span>
              <span className="text-xs text-sage-600 bg-sage-100 px-2 py-0.5 rounded-full font-medium">23 avaliações reais</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Depoimento 1 */}
            <div className="bg-white p-8 rounded-2xl border border-sage-100 shadow-xs relative flex flex-col justify-between">
              <span className="absolute top-6 right-8 text-5xl font-serif text-sage-100 select-none">“</span>
              <div className="space-y-4">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 text-gold-500 fill-gold-500" />
                  ))}
                </div>
                <p className="text-base text-earth-800 italic leading-relaxed">
                  “Recomendo a todos. Ela trata toda a minha família porque confio demais nela.”
                </p>
              </div>
              <div className="pt-6 border-t border-sage-50/50 mt-4">
                <p className="text-xs font-semibold text-sage-950">Paciente Verificado</p>
                <p className="text-[10px] text-sage-600">Avaliação pública no Google</p>
              </div>
            </div>

            {/* Depoimento 2 */}
            <div className="bg-white p-8 rounded-2xl border border-sage-100 shadow-xs relative flex flex-col justify-between">
              <span className="absolute top-6 right-8 text-5xl font-serif text-sage-100 select-none">“</span>
              <div className="space-y-4">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 text-gold-500 fill-gold-500" />
                  ))}
                </div>
                <p className="text-base text-earth-800 italic leading-relaxed">
                  “Ela é muito boa no que faz. Recomendo sem medo.”
                </p>
              </div>
              <div className="pt-6 border-t border-sage-50/50 mt-4">
                <p className="text-xs font-semibold text-sage-950">Paciente Verificado</p>
                <p className="text-[10px] text-sage-600">Avaliação pública no Google</p>
              </div>
            </div>

          </div>

          <p className="text-[11px] text-center text-sage-600 italic mt-8">
            * Depoimentos reais baseados em avaliações públicas do Google. Identidade preservada de acordo com as normas profissionais de saúde.
          </p>
        </div>
      </section>

      {/* 9. Chamada para Agendamento (CTA Destaque) */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-sage-800 to-sage-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold-200 filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-sage-100 filter blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight">
              Cuide hoje da sua saúde e da sua qualidade de vida no futuro
            </h2>
            <p className="text-base sm:text-lg text-sage-100 max-w-3xl mx-auto leading-relaxed">
              Entre em contato para conhecer o acompanhamento nutricional e verificar a disponibilidade de atendimento presencial ou online.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-sage-950 hover:bg-sage-50 font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-150 text-base"
                id="btn-cta-agendar"
              >
                <MessageSquare className="w-5 h-5 fill-sage-950/10" />
                Falar pelo WhatsApp
              </a>
              <a
                href="tel:5581998740456"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/40 hover:border-white text-white font-semibold py-4 px-8 rounded-full transition-all duration-150 text-base bg-white/5"
              >
                <Phone className="w-5 h-5" />
                Ligar: (81) 99874-0456
              </a>
            </div>

            <div className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-sage-200 max-w-4xl mx-auto">
              <div className="flex flex-col items-center">
                <span className="text-xs uppercase text-gold-200 font-bold tracking-wider">Endereço</span>
                <span className="mt-1 font-medium">Rua São Salvador, 125, Sala 12, Espinheiro</span>
                <span className="text-xs text-sage-300">Recife – PE</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs uppercase text-gold-200 font-bold tracking-wider">Horário</span>
                <span className="mt-1 font-medium">Segunda a Sexta</span>
                <span className="text-xs text-sage-300">Comercial, encerramento às 17h</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs uppercase text-gold-200 font-bold tracking-wider">Registro</span>
                <span className="mt-1 font-semibold text-white font-mono">CRN-6 30785</span>
                <span className="text-xs text-sage-300">Conselho Regional de Nutricionistas</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10. Formulário de Pré-Agendamento / Contato */}
      <section id="contato" className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Envie uma mensagem</span>
            <h2 className="text-3xl font-display font-bold text-sage-950">Solicitar informações de agendamento</h2>
            <p className="text-sm text-sage-700">
              Preencha o formulário abaixo. Dra. Clara ou sua equipe entrará em contato em breve via WhatsApp.
            </p>
          </div>

          <div className="bg-sand-50 p-6 sm:p-10 rounded-3xl border border-sage-100 shadow-sm">
            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-4 py-8"
              >
                <div className="w-16 h-16 bg-sage-100 text-sage-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-sage-950">Mensagem Enviada!</h3>
                <p className="text-sm text-earth-800 max-w-md mx-auto leading-relaxed">
                  Agradecemos o contato, <strong>{name}</strong>. Você está sendo redirecionado para o WhatsApp da Dra. Clara para agilizar o atendimento. Caso não abra automaticamente, clique no botão abaixo.
                </p>
                <div className="pt-4">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Olá, Dra. Clara. Meu nome é ${name}. Encontrei seu contato no site e gostaria de agendar uma consulta.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-sage-600 hover:bg-sage-700 text-white font-bold py-3 px-6 rounded-full text-sm"
                  >
                    Ir para o WhatsApp agora
                  </a>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {formError && (
                  <div className="p-4 bg-red-50 text-red-700 text-xs sm:text-sm rounded-xl border border-red-100 font-medium">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Nome */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-sage-950">
                      Seu Nome Completo <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Maria das Graças"
                      className="w-full bg-white border border-sage-200 focus:border-sage-500 focus:ring-1 focus:ring-sage-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-150"
                      required
                    />
                  </div>

                  {/* Telefone/WhatsApp */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-sage-950">
                      WhatsApp ou Celular <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ex: (81) 99874-0456"
                      className="w-full bg-white border border-sage-200 focus:border-sage-500 focus:ring-1 focus:ring-sage-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-150"
                      required
                    />
                  </div>
                </div>

                {/* Mensagem / Dúvida */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-sage-950">
                    Mensagem ou Dúvida (Opcional)
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escreva sua mensagem ou conte resumidamente sua necessidade..."
                    className="w-full bg-white border border-sage-200 focus:border-sage-500 focus:ring-1 focus:ring-sage-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-150"
                  />
                </div>

                {/* Consentimento de Privacidade */}
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-sage-100">
                  <input
                    type="checkbox"
                    id="privacy"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="w-4 h-4 text-sage-600 focus:ring-sage-500 border-sage-300 rounded mt-0.5"
                    required
                  />
                  <label htmlFor="privacy" className="text-xs text-earth-800 leading-normal">
                    Aceito que os dados fornecidos sejam utilizados de forma segura para que a equipe da Dra. Clara Viana retorne o contato com informações de agendamento de consultas, conforme diretrizes da LGPD.
                  </label>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-sage-600 hover:bg-sage-700 text-white font-bold py-4 px-6 rounded-full shadow-md hover:shadow-lg transition-all duration-150 text-base cursor-pointer"
                    id="btn-enviar-formulario"
                  >
                    <Send className="w-4 h-4" />
                    Enviar e Falar no WhatsApp
                  </button>
                </div>

              </form>
            )}
          </div>
        </div>
      </section>

      {/* 11. Perguntas Frequentes (FAQs) */}
      <section className="py-16 md:py-24 bg-sand-50 border-y border-sage-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Dúvidas comuns</span>
            <h2 className="text-3xl font-display font-bold text-sage-950">Perguntas Frequentes (FAQ)</h2>
            <p className="text-sm text-sage-700">
              Esclareça suas principais dúvidas sobre o processo de acompanhamento nutricional.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Como posso agendar uma consulta?",
                a: "O agendamento pode ser solicitado diretamente pelo botão de WhatsApp disponível no site ou através do formulário de contato acima. Nossa equipe responderá informando as datas e horários disponíveis."
              },
              {
                q: "O atendimento é apenas para pessoas idosas?",
                a: "Não. O acompanhamento é direcionado para pessoas idosas, mas também é altamente indicado para adultos e jovens que desejam agir de forma preventiva hoje, cuidando de sua massa muscular, força, saúde óssea e hábitos alimentares para construir uma longevidade saudável."
              },
              {
                q: "Familiares ou cuidadores podem participar?",
                a: "Sim! Dependendo da situação e sempre com a autorização expressa do paciente, os familiares ou cuidadores não só podem como são fortemente incentivados a participar da consulta para receber orientações práticas e ajudar no dia a dia."
              },
              {
                q: "A nutricionista atende planos de saúde?",
                a: "[Confirmar se o atendimento é particular, por reembolso ou por plano de saúde. Para garantir transparência profissional, as consultas presenciais ou online são preferencialmente particulares com emissão de nota fiscal para reembolso, caso o seu plano de saúde ofereça essa modalidade.]"
              },
              {
                q: "O atendimento pode ser realizado online?",
                a: "[Confirmar disponibilidade de atendimento online. A consulta remota por videochamada pode ser autorizada e realizada para facilitar o acompanhamento de quem possui limitações de locomoção, conforme regulação do Conselho Federal de Nutricionistas.]"
              },
              {
                q: "O acompanhamento nutricional trata doenças neurodegenerativas?",
                a: "A nutrição é uma parte fundamental do cuidado multidisciplinar de saúde. Ela auxilia na adequação da alimentação para manter a ingestão adequada de calorias e nutrientes, ajustar a consistência dos alimentos em caso de disfagia (dificuldade de engolir) e dar suporte ao bem-estar geral. No entanto, ela não substitui o tratamento médico ou deve ser descrita como cura."
              },
              {
                q: "Preciso levar exames para a consulta?",
                a: "Caso possua exames de sangue recentes (últimos 6 meses), receitas de medicamentos ou relatórios de outros profissionais de saúde, é de grande valia levá-los no dia da consulta ou enviar digitalmente. A necessidade de exames específicos será informada durante o seu agendamento."
              },
              {
                q: "Qual é o valor da consulta?",
                a: "[As informações sobre valores de consulta, pacotes de acompanhamento e formas de pagamento podem ser solicitadas e esclarecidas diretamente pela nossa equipe de recepção no WhatsApp.]"
              }
            ].map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-sage-100 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm sm:text-base text-sage-950 hover:bg-sage-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-inset"
                  aria-expanded={activeFaq === idx}
                >
                  <span>{faq.q}</span>
                  {activeFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-sage-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sage-600 shrink-0" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="p-5 pt-0 text-xs sm:text-sm text-earth-800 leading-relaxed border-t border-sage-50/50 bg-sand-50/10">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Localização e Atendimento Presencial */}
      <section id="localizacao" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sage-600">Consultório em Recife</span>
                <h2 className="text-3xl font-display font-bold text-sage-950">Atendimento presencial no Espinheiro</h2>
                <p className="text-sm text-sage-700 leading-relaxed">
                  O atendimento presencial é realizado em um ambiente preparado para receber pacientes e familiares com total conforto, segurança e acolhimento.
                </p>
              </div>

              {/* Clinic details card */}
              <div className="bg-sand-50 p-6 rounded-2xl border border-sage-100 space-y-4">
                <div className="flex gap-3 items-start">
                  <MapPin className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-sage-950">IMEDI - Instituto de Medicina do Idoso</p>
                    <p className="text-xs text-earth-800 mt-0.5">
                      Rua São Salvador, 125, Sala 12, Espinheiro, Recife – PE, CEP 52020-200
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <Clock className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-sage-950">Horário de Atendimento</p>
                    <p className="text-xs text-earth-800 mt-0.5">Segunda a Sexta-feira</p>
                    <p className="text-xs text-sage-600">Horário comercial, com encerramento às 17h</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <Phone className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-sage-950">Contato Comercial</p>
                    <p className="text-xs text-earth-800 mt-0.5">(81) 99874-0456 (WhatsApp e Ligações)</p>
                  </div>
                </div>
              </div>

              {/* Quick Action buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=Rua+S%C3%A3o+Salvador,+125,+Espinheiro,+Recife"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-sage-600 hover:bg-sage-700 text-white text-xs font-bold py-2.5 px-4 rounded-full transition-colors"
                >
                  <Map className="w-3.5 h-3.5" />
                  Traçar Rota
                </a>
                <a
                  href="https://maps.app.goo.gl/3AAdJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-sage-500 text-sage-800 hover:text-sage-950 hover:bg-sage-50 text-xs font-bold py-2.5 px-4 rounded-full transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Abrir no Google Maps
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-2.5 px-4 rounded-full transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white/10" />
                  Falar pelo WhatsApp
                </a>
              </div>

              <p className="text-[11px] text-sage-600">
                * Consultório localizado no nobre bairro do Espinheiro, em Recife, de fácil acesso e com vagas de estacionamento.
              </p>
            </div>

            {/* Images & Map Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* IMEDI reception image framed */}
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-sage-100">
                <img
                  src={receptionImg}
                  alt="Recepção do Instituto de Medicina do Idoso no Espinheiro, Recife"
                  className="w-full h-64 sm:h-80 object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                  <p className="text-xs font-bold font-display">Local de Atendimento - Recepção IMEDI</p>
                  <p className="text-[10px] text-gray-300">Ambiente aconchegante e adaptado para a terceira idade.</p>
                </div>
              </div>

              {/* Simple beautiful Interactive Map wrapper */}
              <div className="rounded-2xl overflow-hidden border border-sage-100 shadow-xs h-60 relative">
                {/* Embed OpenStreet / Google Map iframe safely */}
                <iframe
                  title="Mapa de Localização Clara Viana no Espinheiro"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2sRua+S%C3%A3o+Salvador,+125!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab18bb26c36ad1%3A0xc3ba6ee48bd8b4e4!2sRua+S%C3%A3o+Salvador,+125+-+Espinheiro,+Recife+-+PE,+52020-200!5e0!3m2!1spt-BR!2sbr!4v1784562100000"
                  className="w-full h-full border-0"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 13. Rodapé (Footer) */}
      <footer className="bg-sage-950 text-white pt-16 pb-8 border-t border-sage-900 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-sage-900">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={brandImg}
                  alt="Identidade visual de Clara Viana, nutricionista clínica funcional"
                  className="w-12 h-12 rounded-full border border-sage-800 object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div>
                  <h3 className="text-lg font-display font-semibold text-white">Clara Viana</h3>
                  <p className="text-xs text-sage-300">Nutricionista Clínica Funcional</p>
                  <p className="text-[10px] text-sage-400 font-mono">CRN-6 30785</p>
                </div>
              </div>
              <p className="text-xs text-sage-300 max-w-sm leading-relaxed">
                Atendimento ético e acolhedor para promover a saúde muscular, envelhecimento saudável e qualidade de vida na longevidade de nossos pacientes em Recife.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gold-200">Navegação rápida</h4>
              <ul className="space-y-2 text-xs text-sage-300">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="hover:text-white transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Info details column */}
            <div className="md:col-span-4 space-y-3 text-xs text-sage-300">
              <h4 className="font-bold uppercase tracking-wider text-gold-200">Informações e Consultório</h4>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sage-400 shrink-0 mt-0.5" />
                <span>Rua São Salvador, 125, Sala 12, Espinheiro, Recife – PE, CEP 52020-200</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sage-400 shrink-0" />
                <span>WhatsApp: (81) 99874-0456</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sage-400 shrink-0" />
                <span>Atendimento: Segunda a Sexta, até às 17h</span>
              </p>
            </div>

          </div>

          {/* Legal disclaimers & copyrights */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] sm:text-xs text-sage-400">
            
            <div className="space-y-2 text-center md:text-left max-w-2xl">
              <p>
                &copy; {new Date().getFullYear()} Clara Viana Nutricionista. Todos os direitos reservados.
              </p>
              <p className="text-sage-500 leading-relaxed">
                <strong>Aviso Legal importante:</strong> As informações apresentadas neste site possuem caráter puramente educativo e informativo. O conteúdo aqui exposto não substitui, em hipótese alguma, uma avaliação nutricional individualizada, diagnóstico médico ou acompanhamento contínuo de outros profissionais especializados de saúde.
              </p>
            </div>

            <div className="flex gap-4 shrink-0">
              <a href="#contato" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <span className="text-sage-800">|</span>
              <a href="#contato" className="hover:text-white transition-colors">
                Termos de Uso
              </a>
            </div>

          </div>

        </div>
      </footer>

      {/* 14. Botão Flutuante do WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-150 group"
        aria-label="Falar com a Dra. Clara no WhatsApp"
        id="btn-whatsapp-flutuante"
      >
        <span className="absolute right-full mr-2.5 top-1/2 -translate-y-1/2 bg-sage-950 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
          Falar no WhatsApp
        </span>
        <MessageSquare className="w-6 h-6 fill-white/10" />
      </a>

    </div>
  );
}
