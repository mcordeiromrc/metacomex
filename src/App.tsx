import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import emailjs from 'emailjs-com';
import { 
  Ship, 
  Calculator, 
  Key, 
  Award, 
  Clock, 
  Shield, 
  Globe, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  TrendingUp,
  Users,
  Building2,
  MessageCircle,
  Briefcase,
  Plane,
  Package,
  ClipboardCheck,
  Truck,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { VideoBackground } from '@/components/VideoBackground';
import { LanguageSelector } from '@/components/LanguageSelector';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';

function App() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceType: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');

    try {
      await emailjs.send(
        'service_metacomex',
        'template_contact',
        {
          from_name: formData.name,
          from_company: formData.company,
          from_email: formData.email,
          from_phone: formData.phone,
          service_type: formData.serviceType,
          message: formData.message,
          to_email: 'contato@metacomex.com.br'
        },
        'user_id_placeholder'
      );
      setFormStatus('success');
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        serviceType: '',
        message: ''
      });
    } catch (error) {
      console.error('Email send failed:', error);
      setFormStatus('error');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

   const services = [
     {
       icon: Briefcase,
       title: t('services.items.internationalAdvisory.title'),
       description: t('services.items.internationalAdvisory.description')
     },
     {
       icon: Ship,
       title: t('services.items.import.title'),
       description: t('services.items.import.description')
     },
     {
       icon: Plane,
       title: t('services.items.export.title'),
       description: t('services.items.export.description')
     },
     {
       icon: ClipboardCheck,
       title: t('services.items.customsAdvisory.title'),
       description: t('services.items.customsAdvisory.description')
     },
     {
       icon: Key,
       title: t('services.items.radarHabilitation.title'),
       description: t('services.items.radarHabilitation.description')
     },
     {
       icon: Calculator,
       title: t('services.items.exTariff.title'),
       description: t('services.items.exTariff.description')
     },
     {
       icon: Package,
       title: t('services.items.freightForwarderRepresentation.title'),
       description: t('services.items.freightForwarderRepresentation.description')
     },
     {
       icon: Award,
       title: t('services.items.originCertificate.title'),
       description: t('services.items.originCertificate.description')
     },
     {
       icon: Truck,
       title: t('services.items.integratedLogistics.title'),
       description: t('services.items.integratedLogistics.description')
     }
   ];

   const advantages = [
     {
       icon: Clock,
       title: t('advantages.items.agility.title'),
       description: t('advantages.items.agility.description')
     },
     {
       icon: Shield,
       title: t('advantages.items.security.title'),
       description: t('advantages.items.security.description')
     },
     {
       icon: TrendingUp,
       title: t('advantages.items.economy.title'),
       description: t('advantages.items.economy.description')
     },
     {
       icon: Users,
       title: t('advantages.items.expertise.title'),
       description: t('advantages.items.expertise.description')
     }
   ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
            : 'bg-white/80 backdrop-blur-sm border-b border-white/20 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img 
                src="/metacomex_logo.png" 
                alt="META COMEX" 
                className={`h-10 md:h-14 w-auto transition-all duration-300 ${
                  isScrolled ? 'brightness-100' : 'brightness-100'
                }`}
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { label: t('navigation.home'), id: 'hero' },
                { label: t('navigation.services'), id: 'services' },
                { label: t('navigation.about'), id: 'about' },
                { label: t('navigation.advantages'), id: 'advantages' },
                { label: t('navigation.contact'), id: 'contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors hover:text-[#d4af37] ${
                    isScrolled ? 'text-gray-700' : 'text-[#1e3a5f]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-[#d4af37] hover:bg-[#c4a030] text-white"
              >
                {t('navigation.contactUs')}
              </Button>
              <LanguageSelector />
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-[#1e3a5f]'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-[#1e3a5f]'}`} />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <>
              <div 
                className="fixed inset-0 bg-black/20 z-40 md:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <div className="md:hidden mt-4 pb-4 bg-white rounded-lg shadow-xl p-4 z-50 relative">
                {[
                  { label: t('navigation.home'), id: 'hero' },
                  { label: t('navigation.services'), id: 'services' },
                  { label: t('navigation.about'), id: 'about' },
                  { label: t('navigation.advantages'), id: 'advantages' },
                  { label: t('navigation.contact'), id: 'contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-lg"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-[600px] md:h-[700px] flex items-center overflow-hidden">
        <VideoBackground />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {t('hero.title')}
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="bg-[#d4af37] hover:bg-[#c4a030] text-white px-8"
              >
                {t('hero.ctaPrimary')}
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('services')}
                className="border-2 border-white/50 text-white bg-white/10 hover:bg-white/20 hover:border-white px-8"
              >
                {t('hero.ctaSecondary')}
              </Button>
              <a 
                href="https://wa.me/5511994701765"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-medium rounded-lg transition-colors"
                aria-label={t('whatsapp.ariaLabel')}
              >
                <MessageCircle className="w-5 h-5" />
                {t('hero.whatsapp')}
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-3 mb-4">
              {t('services.title')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Oferecemos soluções completas em comércio exterior, desde a liberação 
              de cargas até a gestão de regimes especiais.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border-gray-100 hover:border-[#1e3a5f]/20"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-[#1e3a5f]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#1e3a5f] transition-colors">
                    <service.icon className="w-7 h-7 text-[#1e3a5f] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
           <div>
               <span className="text-[#d4af37] font-semibold text-sm uppercase tracking-wider">
                 {t('about.subtitle')}
               </span>
               <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-3 mb-6">
                 {t('about.title')}
               </h2>
               <p className="text-gray-600 leading-relaxed mb-6">
                 {t('about.description1')}
               </p>
               <p className="text-gray-600 leading-relaxed mb-6">
                 {t('about.description2')}
               </p>

               <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1e3a5f]/10 rounded-lg mb-8">
                 <Building2 className="w-4 h-4 text-[#d4af37]" />
                 <span className="text-[#1e3a5f] text-sm font-medium">
                   {t('about.cnpj')}
                 </span>
               </div>

               <div className="grid sm:grid-cols-2 gap-4">
                 <div className="flex items-start gap-3">
                   <CheckCircle2 className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                   <div>
                     <p className="font-semibold text-[#1e3a5f]">{t('about.experience')}</p>
                     <p className="text-sm text-gray-600">Anos de atuação no mercado</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <CheckCircle2 className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                   <div>
                     <p className="font-semibold text-[#1e3a5f]">{t('about.commitment')}</p>
                     <p className="text-sm text-gray-600">Foco no resultado do cliente</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <CheckCircle2 className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                   <div>
                     <p className="font-semibold text-[#1e3a5f]">{t('about.transparency')}</p>
                     <p className="text-sm text-gray-600">Processos claros e éticos</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <CheckCircle2 className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                   <div>
                     <p className="font-semibold text-[#1e3a5f]">{t('about.support')}</p>
                     <p className="text-sm text-gray-600">Atendimento personalizado</p>
                   </div>
                 </div>
               </div>
</div>

            <div className="space-y-6">
              <div className="relative">
                <img 
                  src="/equipe-new.jpg" 
                  alt="Escritório META COMEX" 
                  className="rounded-2xl shadow-2xl w-full"
                />
                <div className="absolute -bottom-6 -left-6 bg-[#1e3a5f] text-white p-6 rounded-xl shadow-xl">
                  <p className="text-3xl font-bold text-[#d4af37]">100%</p>
                  <p className="text-sm">Comprometidos com<br/>seu sucesso</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">{t('contact.info.address')}</p>
                    <p className="text-sm text-gray-600">
                      Al. Rio Negro, 503, Sala 2020<br/>
                      Alphaville, Barueri - SP<br/>
                      CEP 06454-000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">{t('contact.info.email')}</p>
                    <p className="text-sm text-gray-600">contato@metacomex.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">{t('contact.info.phone')}</p>
                    <p className="text-sm text-gray-600">+55 11 99470-1765</p>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </section>

      {/* Advantages Section */}
      <section id="advantages" className="py-24 bg-[#1e3a5f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <span className="text-[#d4af37] font-semibold text-sm uppercase tracking-wider">
               {t('advantages.subtitle')}
             </span>
             <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
               {t('advantages.title')}
             </h2>
             <p className="text-white/70 max-w-2xl mx-auto">
               {t('advantages.description')}
             </p>
           </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <advantage.icon className="w-8 h-8 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {advantage.title}
                </h3>
                <p className="text-white/70">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-[#d4af37] font-semibold text-sm uppercase tracking-wider">
                Entre em Contato
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-3 mb-6">
                Fale com a META COMEX
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Entre em contato conosco para solicitar um orçamento ou tirar 
                dúvidas sobre nossos serviços. Estamos prontos para ajudar 
                sua empresa a ter sucesso no comércio internacional.
              </p>
              </div>

              <div className="bg-[#f8fafc] p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-[#1e3a5f] mb-6">
                  {t('contact.quoteTitle')}
                </h3>

                {formStatus === 'success' && (
                  <Alert className="mb-6 bg-green-50 border-green-200">
                    <AlertDescription className="text-green-800">
                      {t('contact.form.successMessage') || 'Mensagem enviada com sucesso! Entraremos em contato em breve.'}
                    </AlertDescription>
                  </Alert>
                )}

                {formStatus === 'error' && (
                  <Alert className="mb-6 bg-red-50 border-red-200">
                    <AlertDescription className="text-red-800">
                      {t('contact.form.errorMessage') || 'Erro ao enviar mensagem. Por favor, tente novamente.'}
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.name')}
                      </label>
                      <Input 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder={t('contact.form.name')} 
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {t('contact.form.company')}
                      </label>
                      <Input 
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder={t('contact.form.company')} 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('contact.form.email')}
                    </label>
                    <Input 
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder={t('contact.form.email')} 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('contact.form.phone')}
                    </label>
                    <Input 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder={t('contact.form.phone')} 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('contact.form.serviceType')}
                    </label>
                    <Select value={formData.serviceType} onValueChange={(value) => setFormData(prev => ({ ...prev, serviceType: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('contact.form.serviceTypePlaceholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="internationalAdvisory">{t('services.items.internationalAdvisory.title')}</SelectItem>
                        <SelectItem value="import">{t('services.items.import.title')}</SelectItem>
                        <SelectItem value="export">{t('services.items.export.title')}</SelectItem>
                        <SelectItem value="customsAdvisory">{t('services.items.customsAdvisory.title')}</SelectItem>
                        <SelectItem value="radarHabilitation">{t('services.items.radarHabilitation.title')}</SelectItem>
                        <SelectItem value="exTariff">{t('services.items.exTariff.title')}</SelectItem>
                        <SelectItem value="freightForwarderRepresentation">{t('services.items.freightForwarderRepresentation.title')}</SelectItem>
                        <SelectItem value="originCertificate">{t('services.items.originCertificate.title')}</SelectItem>
                        <SelectItem value="integratedLogistics">{t('services.items.integratedLogistics.title')}</SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('contact.form.message')}
                    </label>
                    <Textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={t('contact.form.messagePlaceholder')} 
                      rows={4}
                      required
                    />
                  </div>
                  <Button 
                    type="submit"
                    disabled={formStatus === 'loading'}
                    className="w-full bg-[#d4af37] hover:bg-[#c4a030] text-white"
                  >
                    {formStatus === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      t('contact.form.submit')
                    )}
                  </Button>
                </form>
              </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f172a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
             <div>
               <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 bg-[#d4af37] rounded-lg flex items-center justify-center">
                   <Globe className="w-6 h-6 text-[#0f172a]" />
                 </div>
                 <div>
                   <span className="text-xl font-bold">META COMEX</span>
                   <p className="text-xs text-white/60">{t('footer.companySubtitle')}</p>
                 </div>
               </div>
               <p className="text-white/60 text-sm leading-relaxed">
                 {t('footer.description')}
               </p>
             </div>

             <div>
               <h4 className="font-bold text-lg mb-6">
                 {t('footer.quickLinks')}
               </h4>
               <ul className="space-y-3">
{[
                    { label: 'Início', id: 'hero', key: 'home' },
                    { label: 'Serviços', id: 'services', key: 'services' },
                    { label: 'Sobre Nós', id: 'about', key: 'about' },
                    { label: 'Contato', id: 'contact', key: 'contact' }
                  ].map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => scrollToSection(item.id)}
                        className="text-white/60 hover:text-[#d4af37] transition-colors text-sm"
                      >
                        {t(`navigation.${item.key}`)}
                      </button>
                    </li>
                  ))}
               </ul>
             </div>

             <div>
               <h4 className="font-bold text-lg mb-6">
                 {t('footer.services')}
               </h4>
               <ul className="space-y-3 text-white/60 text-sm">
                 <li>{t('services.items.internationalAdvisory.title')}</li>
                 <li>{t('services.items.import.title')}</li>
                 <li>{t('services.items.export.title')}</li>
                 <li>{t('services.items.customsAdvisory.title')}</li>
                 <li>{t('services.items.radarHabilitation.title')}</li>
                 <li>{t('services.items.exTariff.title')}</li>
                 <li>{t('services.items.originCertificate.title')}</li>
                 <li>{t('services.items.integratedLogistics.title')}</li>
               </ul>
             </div>

             <div>
               <h4 className="font-bold text-lg mb-6">
                 {t('footer.contact')}
               </h4>
<ul className="space-y-3 text-white/60 text-sm">
                  <li>{t('contact.info.address')}: Al. Rio Negro, 503, Sala 2020, Alphaville</li>
                  <li>Barueri - SP, CEP 06454-000</li>
                  <li>{t('contact.info.email')}: contato@metacomex.com.br</li>
                  <li>CNPJ: 57.680.808/0001-84</li>
                  <li>{t('contact.info.phone')}: +55 11 99470-1765</li>
                </ul>
             </div>
          </div>

           <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
             <p className="text-white/40 text-sm">
               {t('footer.copyright')}
             </p>
             <p className="text-white/40 text-sm">
               {t('footer.disclaimer')}
             </p>
           </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/5511994701765"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Fale conosco pelo WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}

export default App;
