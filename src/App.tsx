import { useState, useEffect } from 'react';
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
  Truck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { VideoBackground } from '@/components/VideoBackground';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  const services = [
    {
      icon: Briefcase,
      title: 'Assessoria Internacional',
      description: 'Assessoria a pequenas e médias empresas a desenvolver o comércio internacional, desde a abertura de processos até a conclusão das operações de importação e exportação.'
    },
    {
      icon: Ship,
      title: 'Importação',
      description: 'Consulta à legislação aduaneira prévia ao embarque, análise de documentação, registro da DI/Duimp no Siscomex e acompanhamento até a liberação da mercadoria.'
    },
    {
      icon: Plane,
      title: 'Exportação',
      description: 'Emissão de RE (Registro de Exportação), elaboração de documentação de exportação, análise de certificados e acompanhamento de toda a operação até o embarque.'
    },
    {
      icon: ClipboardCheck,
      title: 'Assessoria Aduaneira',
      description: 'Elaboração de documentos de importação e exportação, consultoria tributária, análise de classificação fiscal e orientação sobre procedimentos aduaneiros.'
    },
    {
      icon: Key,
      title: 'Habilitação no RADAR',
      description: 'Assessoria completa para habilitação no RADAR (Registro e Acompanhamento da Atuação dos Intervenientes Aduaneiros), incluindo análise de viabilidade e acompanhamento junto à Receita Federal.'
    },
    {
      icon: Calculator,
      title: 'Ex Tarifário',
      description: 'Por meio do ex tarifário é possível obter a redução de alíquota do imposto de importação para produtos que não possuem similar nacional, gerando significativa economia tributária.'
    },
    {
      icon: Package,
      title: 'Representação de Agentes de Carga',
      description: 'Com parcerias com agentes de cargas internacionais, efetuamos a consolidação e desconsolidação de cargas, otimizando custos e prazos nas operações de comércio exterior.'
    },
    {
      icon: Award,
      title: 'Certificado de Origem',
      description: 'Auxiliamos sua empresa em todos os trâmites relativos à obtenção de certificados de origem, facilitando o acesso a benefícios em acordos comerciais internacionais.'
    },
    {
      icon: Truck,
      title: 'Logística Integrada',
      description: 'Oferecemos soluções completas de logística nacional e internacional, incluindo transporte rodoviário, aéreo e marítimo, com acompanhamento em tempo real da sua carga.'
    }
  ];

  const advantages = [
    {
      icon: Clock,
      title: 'Agilidade',
      description: 'Processos otimizados para reduzir o tempo de desembaraço'
    },
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Conformidade total com a legislação aduaneira'
    },
    {
      icon: TrendingUp,
      title: 'Economia',
      description: 'Redução de custos com multas e tributos'
    },
    {
      icon: Users,
      title: 'Expertise',
      description: 'Equipe especializada em comércio exterior'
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
                { label: 'Início', id: 'hero' },
                { label: 'Serviços', id: 'services' },
                { label: 'Sobre', id: 'about' },
                { label: 'Vantagens', id: 'advantages' },
                { label: 'Contato', id: 'contact' }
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
                Fale Conosco
              </Button>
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
            <div className="md:hidden mt-4 pb-4 bg-white rounded-lg shadow-xl p-4">
              {[
                { label: 'Início', id: 'hero' },
                { label: 'Serviços', id: 'services' },
                { label: 'Sobre', id: 'about' },
                { label: 'Vantagens', id: 'advantages' },
                { label: 'Contato', id: 'contact' }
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
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-[850px] flex items-center overflow-hidden">
        <VideoBackground />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Simplificando o{' '}
              <span className="text-[#d4af37]">Comércio Exterior</span>{' '}
              do Brasil
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
              Despachante Aduaneiro especializado em importação e exportação. 
              Oferecemos soluções completas em desembaraço aduaneiro, gestão de 
              documentos e consultoria em comércio internacional.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="bg-[#d4af37] hover:bg-[#c4a030] text-white px-8"
              >
                Solicitar Orçamento
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('services')}
                className="border-2 border-white/50 text-white bg-white/10 hover:bg-white/20 hover:border-white px-8"
              >
                Nossos Serviços
              </Button>
              <a 
                href="https://wa.me/5511994701765"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-medium rounded-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Fale Conosco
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
              Nossos Serviços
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
                Sobre Nós
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-3 mb-6">
                META COMEX Importação e Distribuição
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                A META COMEX é uma empresa especializada em comércio exterior, 
                oferecendo serviços de despacho aduaneiro com excelência e 
                comprometimento. Nossa equipe de profissionais qualificados 
                está pronta para atender todas as necessidades da sua empresa 
                nas operações de importação e exportação.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Localizada em Alphaville, Barueri - SP, atuamos em todo o território 
                nacional, proporcionando agilidade e segurança nos processos 
                aduaneiros, sempre em conformidade com a legislação vigente.
              </p>

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1e3a5f]/10 rounded-lg mb-8">
                <Building2 className="w-4 h-4 text-[#d4af37]" />
                <span className="text-[#1e3a5f] text-sm font-medium">
                  CNPJ: 57.680.808/0001-84
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">Experiência</p>
                    <p className="text-sm text-gray-600">Anos de atuação no mercado</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">Compromisso</p>
                    <p className="text-sm text-gray-600">Foco no resultado do cliente</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">Transparência</p>
                    <p className="text-sm text-gray-600">Processos claros e éticos</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">Suporte</p>
                    <p className="text-sm text-gray-600">Atendimento personalizado</p>
                  </div>
                </div>
              </div>
            </div>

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
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section id="advantages" className="py-24 bg-[#1e3a5f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#d4af37] font-semibold text-sm uppercase tracking-wider">
              Por que nos escolher
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
              Nossas Vantagens
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Trabalhamos para oferecer o melhor serviço de despacho aduaneiro, 
              com foco em resultados e satisfação do cliente.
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

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">Endereço</p>
                    <p className="text-gray-600">
                      Al. Rio Negro, 503, Sala 2020<br/>
                      Alphaville, Barueri - SP<br/>
                      CEP 06454-000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-6 h-6 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">CNPJ</p>
                    <p className="text-gray-600">57.680.808/0001-84</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">E-mail</p>
                    <p className="text-gray-600">contato@metacomex.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">Telefone</p>
                    <p className="text-gray-600">+55 11 99470-1765</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#f8fafc] p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-6">
                Solicite um Orçamento
              </h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nome
                    </label>
                    <Input placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Empresa
                    </label>
                    <Input placeholder="Nome da empresa" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    E-mail
                  </label>
                  <Input type="email" placeholder="seu@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Telefone
                  </label>
                  <Input placeholder="(00) 00000-0000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tipo de Serviço
                  </label>
                  <select className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
                    <option>Selecione um serviço</option>
                    <option>Assessoria Internacional</option>
                    <option>Importação</option>
                    <option>Exportação</option>
                    <option>Assessoria Aduaneira</option>
                    <option>Habilitação no RADAR</option>
                    <option>Ex Tarifário</option>
                    <option>Representação de Agentes de Carga</option>
                    <option>Certificado de Origem</option>
                    <option>Logística Integrada</option>
                    <option>Outro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mensagem
                  </label>
                  <Textarea 
                    placeholder="Descreva sua necessidade..." 
                    rows={4}
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-[#d4af37] hover:bg-[#c4a030] text-white"
                >
                  Enviar Solicitação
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
                  <p className="text-xs text-white/60">Importação e Distribuição</p>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Especialistas em comércio exterior, oferecendo soluções 
                completas em despacho aduaneiro para sua empresa.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Início', id: 'hero' },
                  { label: 'Serviços', id: 'services' },
                  { label: 'Sobre Nós', id: 'about' },
                  { label: 'Contato', id: 'contact' }
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="text-white/60 hover:text-[#d4af37] transition-colors text-sm"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Serviços</h4>
              <ul className="space-y-3 text-white/60 text-sm">
                <li>Assessoria Internacional</li>
                <li>Importação</li>
                <li>Exportação</li>
                <li>Assessoria Aduaneira</li>
                <li>Habilitação no RADAR</li>
                <li>Ex Tarifário</li>
                <li>Certificado de Origem</li>
                <li>Logística Integrada</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Contato</h4>
              <ul className="space-y-3 text-white/60 text-sm">
                <li>Al. Rio Negro, 503, Sala 2020</li>
                <li>Alphaville, Barueri - SP</li>
                <li>CEP 06454-000</li>
                <li className="pt-2">CNPJ: 57.680.808/0001-84</li>
                <li>contato@metacomex.com.br</li>
                <li>+55 11 99470-1765</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2024 META COMEX Importação e Distribuição LTDA. Todos os direitos reservados.
            </p>
            <p className="text-white/40 text-sm">
              Despachante Aduaneiro | Comércio Exterior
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
