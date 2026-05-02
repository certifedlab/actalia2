import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Shield, Check, ArrowRight, Camera, FileText, CheckCircle,
  AlertTriangle, CheckSquare, Scale, Info, Building2, Users,
  CheckCircle2, ShieldCheck, MessageSquareX, FolderCheck,
  Smartphone, FileSignature, Menu, X, Hexagon
} from "lucide-react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#020617] font-sans overflow-x-hidden">

      {/* ── HEADER ── */}
      <header className="absolute top-0 left-0 right-0 z-50 py-6 px-6 lg:px-24 xl:px-32 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10">
            <Hexagon className="absolute text-[#10b981] w-10 h-10" style={{ filter: "drop-shadow(0 0 12px rgba(16,185,129,0.6))" }} />
            <Check className="relative z-10 w-5 h-5 text-[#081226]" strokeWidth={3} />
          </div>
          <span className="font-bold text-2xl tracking-tight text-white">Actalia</span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {[
            { label: "INICIO", active: true },
            { label: "REGISTRAR" },
            { label: "CÓMO FUNCIONA" },
            { label: "INMOBILIARIAS" },
            { label: "PARTICULARES" },
            { label: "CONTACTO" },
          ].map((item) => (
            <a
              key={item.label}
              href="#"
              className={`text-xs font-bold tracking-widest transition-colors ${
                item.active ? "text-[#10b981]" : "text-white/70 hover:text-[#10b981]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-white p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#0B1F3B] border-t border-white/10 px-6 py-4 space-y-4 lg:hidden">
            {["INICIO", "REGISTRAR", "CÓMO FUNCIONA", "INMOBILIARIAS", "PARTICULARES", "CONTACTO"].map((label) => (
              <a key={label} href="#" className="block text-xs font-bold tracking-widest text-white/70 hover:text-[#10b981] transition-colors">
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section
        className="bg-[#081226] text-white pt-36 pb-20 md:pt-48 md:pb-32 relative rounded-b-[40px] md:rounded-b-[60px] overflow-hidden"
      >
        {/* Glow orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full"
          style={{ background: "rgba(16,185,129,0.2)", filter: "blur(120px)" }} />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full"
          style={{ background: "rgba(59,130,246,0.2)", filter: "blur(100px)" }} />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          {/* Badge */}
          <div className="text-center max-w-4xl mx-auto mb-16 relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-[rgba(16,185,129,0.3)] backdrop-blur-sm"
              style={{ background: "rgba(255,255,255,0.05)" }}>
              <div className="w-2 h-2 rounded-full bg-[#10b981]"
                style={{ boxShadow: "0 0 8px rgba(16,185,129,1)" }} />
              <span className="text-white text-xs font-semibold tracking-widest uppercase">
                Para operaciones sin escribano
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
              Constancia digital del contrato al{" "}
              <span className="text-[#10b981]" style={{ filter: "drop-shadow(0 0 20px rgba(16,185,129,0.3))" }}>
                momento de la firma
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl mx-auto font-light">
              Registrá el acuerdo firmado en papel y creá una constancia digital para todas las partes. Sin reemplazar la intervención notarial.
            </p>

            <Link to="/upload">
              <button className="inline-flex items-center gap-2 bg-[#10b981] text-[#081226] font-bold rounded-full px-8 h-14 text-base hover:bg-[#0ea271] transition-colors"
                style={{ boxShadow: "0 0 25px rgba(16,185,129,0.4)" }}>
                Registrar contrato ahora
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>

          {/* Preview card */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to top, #081226, transparent)" }} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 md:p-8 rounded-3xl border"
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(24px)",
                borderColor: "rgba(16,185,129,0.2)",
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
              }}>

              {/* Contract card */}
              <div className="md:col-span-2 bg-white text-[#020617] rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1"
                  style={{ background: "linear-gradient(to right, #10b981, #3b82f6)" }} />
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: "rgba(16,185,129,0.1)" }}>
                      <FileText className="w-5 h-5 text-[#10b981]" />
                    </div>
                    <div>
                      <div className="font-bold text-lg">Constancia Actalia #A-992</div>
                      <div className="text-xs text-gray-500">Expediente Online</div>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full flex items-center gap-1 border text-xs font-bold"
                    style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", borderColor: "rgba(16,185,129,0.2)" }}>
                    <CheckCircle className="w-3.5 h-3.5" />
                    REGISTRADO
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      src: "https://storage.googleapis.com/banani-avatars/avatar/female/35-50/North%20American/4",
                      name: "Valeria Mendoza",
                    },
                    {
                      src: "https://storage.googleapis.com/banani-avatars/avatar/male/25-35/Hispanic/2",
                      name: "Martín Soria",
                    },
                  ].map((p) => (
                    <div key={p.name} className="flex items-center gap-4 p-3 border border-gray-200 rounded-xl hover:border-[rgba(16,185,129,0.5)] transition-colors">
                      <img src={p.src} className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" alt={p.name} />
                      <div className="flex-1">
                        <div className="text-sm font-bold">{p.name}</div>
                        <div className="text-xs text-gray-500">Participante • Registro Digital</div>
                      </div>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(16,185,129,0.1)" }}>
                        <Camera className="w-4 h-4 text-[#10b981]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Evidence timeline */}
              <div className="rounded-2xl p-6 border flex flex-col justify-center"
                style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(16,185,129,0.1)" }}>
                <div className="text-sm font-bold text-[#10b981] mb-6 uppercase tracking-wider">
                  Evidencia del acto
                </div>
                <div className="relative border-l-2 ml-3 space-y-6" style={{ borderColor: "rgba(16,185,129,0.3)" }}>
                  {[
                    { label: "Fotos de documentos", sub: "Anexadas", active: true },
                    { label: "Fotos del momento", sub: "Anexadas", active: false },
                    { label: "Contrato en papel", sub: "Escaneado", active: false },
                  ].map((item) => (
                    <div key={item.label} className="relative pl-6">
                      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full"
                        style={{
                          background: item.active ? "#10b981" : "rgba(255,255,255,0.2)",
                          boxShadow: item.active ? "0 0 10px rgba(16,185,129,0.8)" : "none"
                        }} />
                      <div className="text-sm font-bold text-white">{item.label}</div>
                      <div className="text-xs" style={{ color: item.active ? "rgba(16,185,129,0.7)" : "rgba(255,255,255,0.5)" }}>
                        {item.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EL PROBLEMA ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="order-2 md:order-1 relative">
              <div className="absolute -inset-6 bg-[#081226] rounded-[48px] -rotate-3 -z-10"
                style={{ boxShadow: "0 0 40px rgba(16,185,129,0.15)" }} />
              <div className="absolute -inset-6 bg-[#10b981] opacity-30 rounded-[48px] rotate-2 -z-20"
                style={{ filter: "blur(24px)" }} />
              <div className="bg-white border-4 border-white rounded-[40px] shadow-2xl relative overflow-hidden">
                <img
                  src="https://storage.googleapis.com/banani-generated-images/generated-images/3d71dea8-2429-4892-a2e8-8c7a5fdc5e96.jpg"
                  className="w-full h-[400px] md:h-[450px] object-cover rounded-[32px]"
                  alt="Firma de contrato"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-3xl shadow-xl border flex items-center gap-4 hover:-translate-y-1 transition-transform"
                  style={{ borderColor: "rgba(16,185,129,0.2)" }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "rgba(16,185,129,0.2)", boxShadow: "0 0 15px rgba(16,185,129,0.3)" }}>
                    <Camera className="w-6 h-6 text-[#10b981]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">El momento de la firma es clave</div>
                    <div className="text-xs text-gray-500">Pero fotos de WhatsApp no son un registro seguro</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="order-1 md:order-2 md:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6 border text-xs font-bold"
                style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", borderColor: "rgba(16,185,129,0.2)" }}>
                <AlertTriangle className="w-3.5 h-3.5" />
                El Problema
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
                Frente a conflictos, importa lo registrado
              </h2>
              <p className="text-lg text-gray-500 mb-6">
                Papeles, fotos sueltas y versiones distintas generan confusión.
              </p>
              <div className="p-4 border-l-4 border-[#10b981] mb-8 rounded-r-xl"
                style={{ background: "rgba(16,185,129,0.05)" }}>
                <p className="text-lg font-bold text-[#020617]">
                  Actalia crea un expediente online en un solo registro digital.
                </p>
              </div>
              <Link to="/upload">
                <button className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-gray-200 text-base font-medium bg-white hover:border-[#10b981] hover:text-[#10b981] transition-colors shadow-sm">
                  Ver cómo funciona
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA FIRMA ── */}
      <section className="py-16 md:py-24 bg-[#081226] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full pointer-events-none"
          style={{ background: "rgba(16,185,129,0.15)", filter: "blur(120px)", transform: "translate(50%,-50%)" }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "rgba(59,130,246,0.1)", filter: "blur(100px)", transform: "translate(-50%,50%)" }} />
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Firmas como siempre, lo registrás{" "}
              <span className="text-[#10b981]" style={{ filter: "drop-shadow(0 0 15px rgba(16,185,129,0.4))" }}>
                digitalmente.
              </span>
            </h2>
            <p className="text-xl text-white/80 mb-12">
              Logras tener: fecha, participantes, contrato y evidencias; organizadas, accesibles y registradas.
            </p>
            <div className="flex justify-center">
              <Link to="/upload">
                <button className="inline-flex items-center gap-2 bg-[#10b981] text-[#081226] font-bold rounded-full px-8 h-14 text-base hover:bg-[#0ea271] transition-colors"
                  style={{ boxShadow: "0 0 20px rgba(16,185,129,0.3)" }}>
                  Registrar contrato ahora
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── POR QUÉ REGISTRAR ── */}
      <section className="py-16 md:py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6 border text-xs font-bold"
                style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", borderColor: "rgba(16,185,129,0.2)" }}>
                <ShieldCheck className="w-3.5 h-3.5" />
                Por qué registrar un contrato
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Actalia aporta respaldo real
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  icon: CheckSquare,
                  text: "Actalia deja constancia digital verificable del acto de firma de un contrato: qué documento se firmó, cuándo, quiénes participaron y en qué contexto.",
                },
                {
                  icon: Scale,
                  text: "La información queda organizada, trazable y puede ser utilizada como elemento de respaldo ante reclamos, desacuerdos o instancias administrativas o judiciales.",
                },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div key={i} className="bg-white rounded-[24px] p-8 border border-gray-200 shadow-sm hover:border-[rgba(16,185,129,0.3)] transition-colors">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                      style={{ background: "rgba(16,185,129,0.1)", boxShadow: "0 0 10px rgba(16,185,129,0.2)" }}>
                      <Icon className="w-6 h-6 text-[#10b981]" />
                    </div>
                    <p className="text-[#020617] leading-relaxed">{card.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-white border border-[rgba(16,185,129,0.3)] rounded-[24px] p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#10b981]" />
              <Info className="w-8 h-8 text-[#10b981] mx-auto mb-4" />
              <p className="text-lg font-medium text-[#020617] max-w-2xl mx-auto">
                No certifica el contrato ni reemplaza la intervención notarial, pero fortalece la acreditación del acuerdo firmado frente a terceros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUIÉNES LO USAN ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center tracking-tight">
            ¿Quiénes utilizan Actalia?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Building2,
                title: "Inmobiliarias",
                text: "Profesionalizá sin cambiar el proceso tradicional, cada operación con orden, respaldo documental y un sistema claro para todas las partes.",
              },
              {
                icon: Users,
                title: "Propietarios / Particulares",
                text: "En alquileres sin inmobiliarias ni escribanos, aporta tranquilidad y claridad dejando una constancia digital del acuerdo firmado, sin complicaciones técnicas ni trámites adicionales.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="group bg-gray-50 border border-gray-200 rounded-[32px] p-10 hover:border-[rgba(16,185,129,0.3)] transition-colors">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#10b981] text-[#081226] rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform"
                      style={{ boxShadow: "0 0 15px rgba(16,185,129,0.3)" }}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold">{card.title}</h3>
                  </div>
                  <p className="text-gray-500 leading-relaxed">{card.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── EMPEZÁ A REGISTRAR ── */}
      <section className="py-16 md:py-24 bg-[#081226] text-white rounded-[40px] md:rounded-[60px] my-12 mx-4 md:mx-8 relative overflow-hidden border"
        style={{ borderColor: "rgba(16,185,129,0.2)", boxShadow: "0 0 30px rgba(16,185,129,0.1)" }}>
        <div className="absolute left-0 top-0 w-1/2 h-full pointer-events-none"
          style={{ background: "linear-gradient(to right, rgba(16,185,129,0.1), transparent)" }} />
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "rgba(16,185,129,0.2)", filter: "blur(100px)" }} />
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10 px-4 md:px-12">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Empezá a registrar
              </h2>
              <p className="text-xl text-white/80 mb-6">
                Usás la web app desde tu móvil, sacás fotos a la documentación y los presentes. Toda la información queda registrada en nuestra base de alta seguridad.
              </p>
              <p className="text-lg font-bold text-[#10b981] mb-8 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
                Reducí costos, mejorá la velocidad y el registro de tu contrato.
              </p>
              <Link to="/upload">
                <button className="inline-flex items-center gap-2 bg-[#10b981] text-[#081226] font-bold rounded-full px-8 h-14 text-base hover:bg-[#0ea271] transition-colors"
                  style={{ boxShadow: "0 0 20px rgba(16,185,129,0.3)" }}>
                  Registrar ahora
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
            <div className="relative">
              <div className="rounded-[32px] p-6 border border-white/20 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(24px)" }}>
                <div className="bg-[#081226]/50 rounded-2xl h-[300px] flex items-center justify-center border overflow-hidden relative"
                  style={{ borderColor: "rgba(16,185,129,0.3)" }}>
                  <img
                    src="https://storage.googleapis.com/banani-generated-images/generated-images/0906d11c-3e42-44bd-b180-4de420d3cd93.jpg"
                    className="w-full h-full object-cover opacity-60"
                    style={{ mixBlendMode: "screen" }}
                    alt="App móvil"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-[#10b981] text-[#081226] rounded-full flex items-center justify-center border-4"
                      style={{ boxShadow: "0 0 30px rgba(16,185,129,0.5)", borderColor: "rgba(255,255,255,0.2)" }}>
                      <Camera className="w-9 h-9" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFICIOS CLAVE ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Beneficios Clave</h2>
            <p className="text-lg text-gray-500">
              Ventajas concretas de dejar constancia digital del acuerdo desde el inicio.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Mayor entidad al contrato",
                text: "Aporta constancia, trazabilidad y evidencia del acuerdo firmado.",
              },
              {
                icon: MessageSquareX,
                title: "Menos discusiones posteriores",
                text: "Reduce conflictos sobre fechas, versiones del contrato o condiciones acordadas.",
              },
              {
                icon: FolderCheck,
                title: "Evidencia ordenada del acuerdo",
                text: "Contrato, documentación y evidencias del acto de firma reunidas en un único registro digital.",
              },
              {
                icon: Smartphone,
                title: "Acceso simple y transparente",
                text: "Cada firmante recibe el registro por email, sin depender de intermediarios ni archivos dispersos.",
              },
            ].map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="bg-gray-50 rounded-[24px] p-8 border border-gray-200 flex gap-6 items-start hover:border-[rgba(16,185,129,0.3)] transition-colors">
                  <div className="w-14 h-14 rounded-xl flex shrink-0 items-center justify-center border"
                    style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", borderColor: "rgba(16,185,129,0.2)" }}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{benefit.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-16 md:py-24 text-center bg-[#081226] text-white border-t border-[#081226]/20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
          style={{ background: "rgba(16,185,129,0.1)", filter: "blur(150px)" }} />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8 border"
            style={{ background: "rgba(16,185,129,0.2)", boxShadow: "0 0 30px rgba(16,185,129,0.3)", borderColor: "rgba(16,185,129,0.3)" }}>
            <FileSignature className="w-12 h-12 text-[#10b981]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight max-w-3xl mx-auto">
            Registrá el contrato en el momento de la firma
          </h2>
          <div className="flex justify-center mt-10">
            <Link to="/upload">
              <button className="inline-flex items-center gap-2 bg-[#10b981] text-[#081226] font-bold rounded-full px-12 h-16 text-lg w-full sm:w-auto hover:bg-[#0ea271] transition-colors"
                style={{ boxShadow: "0 0 25px rgba(16,185,129,0.5)" }}>
                Registrar contrato ahora
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-[#081226] font-bold text-xl">
            <Hexagon className="w-6 h-6 text-[#10b981]" />
            Actalia
          </div>
          <div className="flex gap-8 text-sm font-bold tracking-widest text-gray-400">
            <a href="#" className="hover:text-[#10b981] transition-colors">INICIO</a>
            <Link to="/upload" className="hover:text-[#10b981] transition-colors">REGISTRAR</Link>
            <a href="#" className="hover:text-[#10b981] transition-colors">CONTACTO</a>
          </div>
          <p className="text-sm text-gray-400">© 2026 Actalia Inc.</p>
        </div>
      </footer>
    </div>
  );
}