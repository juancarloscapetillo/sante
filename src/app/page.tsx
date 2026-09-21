import type { Metadata } from "next";
import Image from "next/image";
import {
  ShieldCheck,
  Trees,
  MoveVertical,
  BookOpen,
  Users,
  Sun,
  Droplets,
  Waves,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Bed,
  Bath,
  Ruler,
  Layers,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Santé — Departamentos en Santa Gertrudis Copó, Mérida | Desarrolladora Calume",
  description:
    "Santé: 64 departamentos de 1 y 2 recámaras en Santa Gertrudis Copó, Mérida, sobre Paseo Norte. Alberca, canal de nado, salón social y más. Un desarrollo de Desarrolladora Calume.",
  openGraph: {
    title: "Santé · Paseo Norte",
    description: "64 departamentos de 1 y 2 recámaras en Santa Gertrudis Copó, Mérida, Yucatán.",
    images: ["/renders/acceso-principal.jpg"],
  },
};

const AMENIDADES = [
  { icon: ShieldCheck, label: "Caseta de vigilancia" },
  { icon: Trees, label: "Áreas verdes" },
  { icon: MoveVertical, label: "Dos elevadores" },
  { icon: BookOpen, label: "Spots de lectura" },
  { icon: Users, label: "Salón social (35 pax)" },
  { icon: Sun, label: "Terraza" },
  { icon: Droplets, label: "Alberca" },
  { icon: Waves, label: "Canal de nado" },
];

const MODELOS = [
  {
    nombre: "Modelo A",
    unidades: "12 unidades",
    recamaras: "1 recámara",
    banos: "1.5 baños",
    m2: "55 m²",
    descripcion: "Sala-comedor, cocina, clóset-vestidor y área de lavado. Planta baja con alberca y jardín.",
    planta: "/plantas/modelo-a.jpg",
  },
  {
    nombre: "Modelo B",
    unidades: "4 unidades",
    recamaras: "2 recámaras",
    banos: "2 baños",
    m2: "66 m²",
    descripcion: "Sala-comedor, cocina, clóset-vestidor y área de lavado. Planta baja con alberca y jardín.",
    planta: "/plantas/modelo-b.jpg",
  },
  {
    nombre: "Modelo C",
    unidades: "8 unidades",
    recamaras: "2 recámaras",
    banos: "2 baños",
    m2: "66 m²",
    descripcion: "Sala-comedor, cocina, clóset-vestidor y área de lavado. Planta baja con alberca y jardín.",
    planta: "/plantas/modelo-c.jpg",
  },
  {
    nombre: "Modelo D",
    unidades: "24 unidades",
    recamaras: "2 recámaras",
    banos: "2.5 baños",
    m2: "81 m²",
    descripcion: "Sala-comedor, cocina, clóset y área de lavado. Planta baja con alberca y jardín.",
    planta: "/plantas/modelo-d.jpg",
  },
  {
    nombre: "Modelo E",
    unidades: "16 unidades",
    recamaras: "2 recámaras",
    banos: "2.5 baños",
    m2: "82 m²",
    descripcion: "Sala-comedor, cocina, clóset-vestidor y área de lavado. Planta baja con alberca y jardín.",
    planta: "/plantas/modelo-e.jpg",
  },
];

const EQUIPAMIENTO = [
  "Muros a 2.8 m de altura en todas las plantas",
  "Piso de cerámica en todos los departamentos",
  "Zoclos de cerámica de 7 cm en interiores",
  "Yeso en muros interiores y plafones",
  "Puertas de madera de piso a techo",
  "Cancelería color natural a línea de 3 pulgadas",
  "Cocinas con meseta de granito y gavetas inferiores",
  "Parrilla eléctrica y tarja de acero inoxidable",
  "Estacionamientos techados (con malla sombra)",
  "Piso de concreto estampado en estacionamiento y andadores",
];

const UNIVERSIDADES = ["Marista", "Modelo Anáhuac", "Mayab"];
const CENTROS_COMERCIALES = ["La Isla Mérida", "Plaza Altabrisa", "Mérida City Center"];
const HOSPITALES = ["Hospital Faro del Mayab", "Star Médica Mérida", "Hosp. Reg. de Alta Especialidad"];

const OTROS_PROYECTOS = [
  "Muretto",
  "Atrium",
  "Sieben",
  "Canova",
  "Magnolia",
  "Agua Nativa",
  "Baura",
  "Kopó",
  "Moira",
  "Aleria",
];

const GALERIA = [
  { src: "/renders/patio-alberca.jpg", alt: "Terraza y alberca privada de un departamento Santé" },
  { src: "/renders/fachada-estacionamiento.jpg", alt: "Fachada de Santé y estacionamiento techado" },
  { src: "/renders/vista-aerea.jpg", alt: "Vista aérea de Santé en Santa Gertrudis Copó" },
  { src: "/renders/acceso-principal.jpg", alt: "Acceso principal de Santé" },
];

export default function SantePage() {
  return (
    <div id="top" className="bg-white text-gray-900">
      <Navbar />

      {/* HERO */}
      <section className="relative h-[92vh] min-h-[640px] flex items-end">
        <Image
          src="/renders/acceso-principal.jpg"
          alt="Acceso principal de Santé en Santa Gertrudis Copó, Mérida"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sante-ink via-sante-ink/60 to-sante-ink/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24 w-full">
          <p className="text-sante-terracotta text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Santa Gertrudis Copó · Mérida, Yucatán
          </p>
          <h1 className="text-white font-serif font-semibold text-5xl sm:text-6xl lg:text-7xl tracking-tight">
            SANTÉ
          </h1>
          <p className="text-white/70 text-sm tracking-[0.25em] uppercase mt-3">Paseo · Norte</p>
          <p className="text-white/70 mt-5 max-w-xl">
            64 departamentos de 1 y 2 recámaras en una de las zonas de mayor plusvalía y crecimiento
            de Mérida.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#contacto" className="btn-sante px-6 py-3 text-base">
              Habla con un asesor
            </a>
            <a
              href="#modelos"
              className="btn px-6 py-3 text-base bg-white/10 text-white border border-white/30 hover:bg-white/20"
            >
              Ver modelos
            </a>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14 max-w-3xl border-t border-white/20 pt-6">
            <div>
              <dt className="text-white/60 text-xs uppercase tracking-wide">Apartado</dt>
              <dd className="text-white text-xl font-semibold mt-1">$20,000 MXN</dd>
            </div>
            <div>
              <dt className="text-white/60 text-xs uppercase tracking-wide">Departamentos</dt>
              <dd className="text-white text-xl font-semibold mt-1">64 unidades</dd>
            </div>
            <div>
              <dt className="text-white/60 text-xs uppercase tracking-wide">Recámaras</dt>
              <dd className="text-white text-xl font-semibold mt-1">1 y 2</dd>
            </div>
            <div>
              <dt className="text-white/60 text-xs uppercase tracking-wide">Entrega</dt>
              <dd className="text-white text-xl font-semibold mt-1">1ra 2029 · 2da 2030</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* SOBRE EL PROYECTO */}
      <section id="proyecto" className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/3] rounded-xl2 overflow-hidden shadow-popover">
            <Image
              src="/renders/patio-alberca.jpg"
              alt="Terraza y alberca privada de un departamento Santé"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sante-terracotta text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              El proyecto
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sante-ink leading-tight">
              Un nuevo estándar de vida en Santa Gertrudis Copó
            </h2>
            <p className="text-gray-600 mt-5 leading-relaxed">
              Santé está ubicado en Mérida, una de las ciudades más seguras de Latinoamérica, donde
              la calidad de vida se disfruta todos los días. Se encuentra en Santa Gertrudis Copó,
              sobre Paseo Norte, una zona con planeación urbana, excelente conectividad y acceso a
              los puntos más importantes de la ciudad: 64 departamentos de 1 y 2 recámaras pensados
              para quienes buscan un espacio propio con acabados de calidad, amenidades reales y una
              ubicación estratégica.
            </p>
            <ul className="mt-8 space-y-3">
              {EQUIPAMIENTO.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 size={18} className="text-sante-terracotta flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* AMENIDADES */}
      <section id="amenidades" className="scroll-mt-20 bg-sante-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-sante-terracottaDark text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                Amenidades
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sante-ink leading-tight mb-8">
                Todo lo que necesitas, sin salir de casa
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {AMENIDADES.map(({ icon: Icon, label }) => (
                  <div key={label} className="card flex items-center gap-3 p-4">
                    <span className="flex items-center justify-center h-10 w-10 rounded-full bg-sante-ink/5 text-sante-ink flex-shrink-0">
                      <Icon size={20} />
                    </span>
                    <span className="text-sm font-medium text-gray-800">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative aspect-[4/3] rounded-xl2 overflow-hidden shadow-popover">
              <Image
                src="/renders/fachada-estacionamiento.jpg"
                alt="Fachada de Santé y estacionamiento techado"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <p className="text-sante-terracotta text-sm font-semibold tracking-[0.2em] uppercase mb-3 text-center">
          Galería
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sante-ink leading-tight text-center mb-12">
          Conoce Santé
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {GALERIA.map((img) => (
            <div key={img.src} className="relative aspect-[4/3] rounded-xl2 overflow-hidden group">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* MODELOS */}
      <section id="modelos" className="scroll-mt-20 bg-sante-ink py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sante-terracotta text-sm font-semibold tracking-[0.2em] uppercase mb-3 text-center">
            Modelos
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white leading-tight text-center mb-4">
            Un espacio para cada forma de vivir
          </h2>
          <p className="text-white/60 text-center max-w-2xl mx-auto mb-14">
            Planta baja con alberca y jardín. Niveles 1, 2 y 3 disponibles con balcón o jardineras,
            según la unidad. Precios y disponibilidad sujetos a cambio — consulta con un asesor.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {MODELOS.map((m) => (
              <div key={m.nombre} className="bg-white rounded-xl2 overflow-hidden flex flex-col">
                <div className="relative aspect-square bg-sante-cream">
                  <Image
                    src={m.planta}
                    alt={`Planta arquitectónica del ${m.nombre}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-serif font-semibold text-sante-ink">{m.nombre}</h3>
                  <span className="text-xs text-sante-terracottaDark font-semibold uppercase tracking-wide mt-1">
                    {m.unidades}
                  </span>
                  <div className="flex flex-col gap-2 mt-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Bed size={15} /> {m.recamaras}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bath size={15} /> {m.banos}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Ruler size={15} /> {m.m2}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-4 leading-relaxed flex-1">{m.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 text-white/50 text-sm mt-10">
            <Layers size={16} /> 4 niveles por edificio · elevador en cada torre
          </div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section id="ubicacion" className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <p className="text-sante-terracotta text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Ubicación
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sante-ink leading-tight mb-5">
              Tu acceso inteligente a Santa Gertrudis Copó
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Sobre Paseo Norte, a minutos de los puntos que ya forman parte de tu día a día:
              universidades, centros comerciales, hospitales y las principales vialidades de la
              ciudad.
            </p>
            <div className="grid sm:grid-cols-3 gap-x-6 gap-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-sante-terracottaDark mb-3">
                  Universidades
                </h3>
                <div className="space-y-2">
                  {UNIVERSIDADES.map((lugar) => (
                    <div key={lugar} className="flex items-center gap-2 text-sm text-gray-700">
                      <MapPin size={15} className="text-sante-terracotta flex-shrink-0" />
                      {lugar}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-sante-terracottaDark mb-3">
                  Centros comerciales
                </h3>
                <div className="space-y-2">
                  {CENTROS_COMERCIALES.map((lugar) => (
                    <div key={lugar} className="flex items-center gap-2 text-sm text-gray-700">
                      <MapPin size={15} className="text-sante-terracotta flex-shrink-0" />
                      {lugar}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-sante-terracottaDark mb-3">
                  Hospitales
                </h3>
                <div className="space-y-2">
                  {HOSPITALES.map((lugar) => (
                    <div key={lugar} className="flex items-center gap-2 text-sm text-gray-700">
                      <MapPin size={15} className="text-sante-terracotta flex-shrink-0" />
                      {lugar}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-xl2 overflow-hidden shadow-popover aspect-[4/3] lg:aspect-auto lg:h-full min-h-[360px]">
            <iframe
              title="Ubicación de Santé en Santa Gertrudis Copó, Mérida"
              src="https://www.google.com/maps?q=Santa+Gertrudis+Cop%C3%B3,+M%C3%A9rida,+Yuc.&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ESQUEMA DE PAGO */}
      <section className="bg-sante-cream py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sante-terracottaDark text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Esquema de financiamiento
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sante-ink leading-tight mb-14">
            Invertir en Santé es simple
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { paso: "01", titulo: "Apartado", detalle: "$20,000 MXN, disponible para todas las tipologías." },
              { paso: "02", titulo: "Enganche", detalle: "25% del valor total del departamento." },
              { paso: "03", titulo: "Saldo", detalle: "El resto contra entrega, a la firma de escritura." },
            ].map((p) => (
              <div key={p.paso} className="card p-8">
                <div className="text-sante-terracotta text-4xl font-serif font-semibold">{p.paso}</div>
                <h3 className="text-lg font-semibold text-sante-ink mt-3">{p.titulo}</h3>
                <p className="text-sm text-gray-500 mt-2">{p.detalle}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-6">Pregunta por las promociones vigentes con tu asesor.</p>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="text-sante-terracotta text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Contacto
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-sante-ink leading-tight mb-5">
              Agenda tu cita en sala de ventas
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Un asesor te acompaña en todo el proceso: disponibilidad, precios, financiamiento y
              visita al departamento muestra.
            </p>
            <div className="space-y-4">
              <a
                href="https://wa.me/529992332340"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:text-sante-ink transition-colors"
              >
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-sante-ink/5 text-sante-ink">
                  <MessageCircle size={18} />
                </span>
                999 233 2340
              </a>
              <a
                href="mailto:ventas.calume@gmail.com"
                className="flex items-center gap-3 text-gray-700 hover:text-sante-ink transition-colors"
              >
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-sante-ink/5 text-sante-ink">
                  <Mail size={18} />
                </span>
                ventas.calume@gmail.com
              </a>
              <a
                href="tel:+529992332340"
                className="flex items-center gap-3 text-gray-700 hover:text-sante-ink transition-colors"
              >
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-sante-ink/5 text-sante-ink">
                  <Phone size={18} />
                </span>
                +52 999 233 2340
              </a>
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-sante-inkDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
            <div>
              <Image
                src="/logo/sante-wordmark.webp"
                alt="Santé"
                width={2000}
                height={823}
                className="h-7 w-auto brightness-0 invert opacity-90"
              />
              <p className="text-white/50 text-sm mt-4 max-w-xs">
                Santa Gertrudis Copó, Mérida, Yucatán.
              </p>
              <div className="mt-6">
                <p className="text-white/40 text-xs uppercase tracking-wide mb-2">Un proyecto de:</p>
                <p className="text-white/80 font-serif text-lg">Calume Desarrollos</p>
              </div>
            </div>
            <div>
              <p className="text-white/40 text-xs uppercase tracking-wide mb-3">
                Otros proyectos Calume
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {OTROS_PROYECTOS.map((p) => (
                  <span key={p} className="text-white/60 text-sm">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/40">
            <p>© {new Date().getFullYear()} Desarrolladora Calume · www.calume.mx</p>
            <p>Las imágenes son renders ilustrativos, sujetos a cambios en el proyecto ejecutivo.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
