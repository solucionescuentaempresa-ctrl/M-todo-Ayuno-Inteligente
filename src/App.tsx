import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Star, Clock, CheckCircle2, ArrowRight, BookOpen, Flame, Sparkles, ClipboardList, Gift } from 'lucide-react';
import { QUIZ_STEPS, QuizStep, QuizOption } from './data/quizSteps';
import { cn } from './lib/utils';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell
} from 'recharts';

// --- Components ---

const Header = () => (
  <header className="py-6 text-center relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full bg-teal-50/30 -z-10 blur-3xl opacity-50" />
    <motion.h1 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="text-xl font-black tracking-widest text-[#1F2937] px-4"
    >
      <span className="animate-pulse inline-block mr-2">🔥</span> 
      <span className="text-gradient">METODO MAI AYUNO INTELIGENTE</span>
    </motion.h1>
  </header>
);

const ProgressBar = ({ current, total }: { current: number; total: number }) => {
  const segments = Array.from({ length: 10 }, (_, i) => i);
  const progress = (current / total) * 10;
  
  return (
    <div className="px-6 mb-8 flex flex-col gap-2">
      <div className="flex justify-between items-center text-[10px] font-bold text-gray-400 tracking-widest uppercase">
        <span>Progreso {Math.round((current/total) * 100)}%</span>
        <Clock size={12} className="animate-spin-slow" />
      </div>
      <div className="flex gap-1">
        {segments.map((s) => (
          <div key={s} className="progress-segment h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: s < progress ? '100%' : '0%' }}
              transition={{ type: "spring", stiffness: 100 }}
              className="h-full bg-gradient-to-r from-teal-400 to-teal-600 shadow-[0_0_10px_rgba(20,184,166,0.3)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const EnergyGraph = () => {
  const data = [
    { name: 'Hoy', calorias: 90, energia: 30 },
    { name: 'Después', calorias: 20, energia: 95 },
  ];

  return (
    <div className="h-64 w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <Tooltip />
          <Bar dataKey="calorias" fill="#6B7280" name="Calorías Vacías" radius={[4, 4, 0, 0]} />
          <Bar dataKey="energia" fill="#14B8A6" name="Energía" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const MetabolismGraph = () => {
  const data = [
    { name: 'Sem 1', metabolismo: 40, peso: 90 },
    { name: 'Sem 2', metabolismo: 60, peso: 85 },
    { name: 'Sem 3', metabolismo: 85, peso: 78 },
    { name: 'Sem 4', metabolismo: 95, peso: 72 },
  ];

  return (
    <div className="h-64 w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <Tooltip />
          <Line type="monotone" dataKey="metabolismo" stroke="#14B8A6" strokeWidth={3} name="Metabolismo" />
          <Line type="monotone" dataKey="peso" stroke="#F97316" strokeWidth={3} name="Peso" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const BMIGauge = () => {
  return (
    <div className="flex flex-col items-center py-8">
      <div className="relative w-64 h-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full border-[20px] border-gray-100" />
        <div 
          className="absolute top-0 left-0 w-64 h-64 rounded-full border-[20px] border-transparent border-t-red-500 border-r-red-500 rotate-[45deg]"
          style={{ clipPath: 'polygon(50% 50%, 0 0, 100% 0, 100% 100%, 0 100%)' }}
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
          <span className="text-4xl font-bold text-red-500">83%</span>
          <p className="text-xs text-gray-500 font-medium">IMC ALTO</p>
        </div>
      </div>
      <div className="flex w-full justify-between mt-4 px-8 text-[10px] font-bold text-gray-400">
        <span className="text-green-500">NORMAL</span>
        <span className="text-orange-500">SOBREPESO</span>
        <span className="text-red-500">OBESIDAD</span>
      </div>
    </div>
  );
};

const ProjectionGraph = () => {
  const data = [
    { day: 0, weight: 85 },
    { day: 7, weight: 80 },
    { day: 14, weight: 75 },
    { day: 21, weight: 70 },
  ];

  return (
    <div className="h-64 w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="day" label={{ value: 'Días', position: 'insideBottom', offset: -5 }} />
          <YAxis domain={[65, 90]} />
          <Tooltip />
          <Line type="monotone" dataKey="weight" stroke="#14B8A6" strokeWidth={4} dot={{ r: 6, fill: '#14B8A6' }} />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex justify-between px-4 mt-2 text-sm font-bold">
        <span className="text-red-500">TÚ (85kg)</span>
        <span className="text-green-500">OBJETIVO (70kg)</span>
      </div>
    </div>
  );
};
 interface Testimonial {
  name: string;
  age: number;
  result: string;
  text: string;
  image: string;
  location: string;
}

const TESTIMONIALS: Testimonial[] = [
  { name: "Andrea Rojas", age: 42, result: "Perdió 9kg en 1 mes", text: "Realmente, este desafío es impresionante. No imaginé que tendría el resultado que ustedes decían, pero sí. Al final del reto, perdí 9 kilos.", image: "/andrea.png.png", location: "Santiago, Chile" },
  { name: "Carla Méndez", age: 35, result: "Perdió 7kg en 1 mes", text: "Lo que más me gustó es que no tuve que dejar de comer lo que me gusta. Solo aprendí CUÁNDO hacerlo.", image: "/carla.png.png", location: "Bogotá, Colombia" },
  { name: "Lucía Torres", age: 51, result: "Perdió 12kg en 1 mes", text: "A mi edad pensaba que mi metabolismo estaba muerto. Este método me devolvió la energía y mi cuerpo de hace 10 años.", image: "https://i.pravatar.cc/150?u=lucia", location: "Madrid, España" },
  { name: "Valentina Paz", age: 29, result: "Perdió 5kg en 1 mes", text: "Me definí muchísimo. No solo bajé de peso, mi piel y mi cara se ven mucho más desinflamadas.", image: "/valentina.png.png", location: "México DF, México" },
  { name: "Martina Silva", age: 46, result: "Perdió 10kg en 1 mes", text: "La hoja de seguimiento fue clave. Ver los avances diarios me mantuvo motivada todo el proceso.", image: "/martina.png.png", location: "Buenos Aires, Argentina" },
  { name: "Gabriela Luna", age: 38, result: "Perdió 8kg en 1 mes", text: "Nunca pasé hambre. Es increíble cómo el cuerpo se adapta cuando le das lo que necesita en el momento justo.", image: "https://i.pravatar.cc/150?u=gabriela", location: "Lima, Perú" },
  { name: "Sofía Duarte", age: 44, result: "Perdió 11kg en 1 mes", text: "Mis amigas me preguntan qué hice. Me siento como una persona nueva, con muchísima más confianza.", image: "https://i.pravatar.cc/150?u=sofia", location: "Guayaquil, Ecuador" },
  { name: "Isabella Ruiz", age: 32, result: "Perdió 6kg en 1 mes", text: "El protocolo anti-rebote es lo mejor. Llevo 3 meses manteniendo mi peso sin esfuerzo.", image: "https://i.pravatar.cc/150?u=isabella", location: "San José, Costa Rica" },
];

const SalesPage = () => {
  const [timeLeft, setTimeLeft] = useState(172800); 
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const hotmartLink = "https://pay.hotmart.com/V105370703F?checkoutMode=10";

  return (
    <div className="font-sans text-slate-900 -mx-6 overflow-x-hidden">
      {/* Membrete Oscuro */}
      <div className="bg-slate-950 py-3 text-center border-b border-white/10">
        <p className="text-white font-black text-[10px] uppercase tracking-[0.4em]">
          Tu plan de ayuno inteligente
        </p>
      </div>

      {/* Ticker Ribbons */}
      <div className="bg-emerald-500 overflow-hidden py-3 relative">
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex gap-8 items-center"
          >
            {Array(10).fill("").map((_, i) => (
              <span key={i} className="text-emerald-950 font-black text-xs uppercase tracking-widest flex items-center gap-4">
                APROVECHÁ ESTA OPORTUNIDAD <span className="opacity-30">•</span> SÓLO POR ESTE MES <span className="opacity-30">•</span>
              </span>
            ))}
          </motion.div>
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex gap-8 items-center"
          >
            {Array(10).fill("").map((_, i) => (
              <span key={i} className="text-emerald-950 font-black text-xs uppercase tracking-widest flex items-center gap-4">
                APROVECHÁ ESTA OPORTUNIDAD <span className="opacity-30">•</span> SÓLO POR ESTE MES <span className="opacity-30">•</span>
              </span>
            ))}
          </motion.div>
        </div>
        
        {/* Secondary ribbon sliding opposite */}
        <div className="flex whitespace-nowrap mt-2 opacity-50">
          <motion.div
            animate={{ x: [-1000, 0] }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            className="flex gap-8 items-center"
          >
            {Array(10).fill("").map((_, i) => (
              <span key={i} className="text-emerald-900 font-bold text-[10px] uppercase tracking-[0.3em] flex items-center gap-4">
                SÓLO POR ESTE MES <span className="opacity-30">•</span> APROVECHÁ LA OPORTUNIDAD <span className="opacity-30">•</span>
              </span>
            ))}
          </motion.div>
          <motion.div
            animate={{ x: [-1000, 0] }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            className="flex gap-8 items-center"
          >
            {Array(10).fill("").map((_, i) => (
              <span key={i} className="text-emerald-900 font-bold text-[10px] uppercase tracking-[0.3em] flex items-center gap-4">
                SÓLO POR ESTE MES <span className="opacity-30">•</span> APROVECHÁ LA OPORTUNIDAD <span className="opacity-30">•</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* 1. HOOK - Apertura Fuerte (Gemstone) */}
      <section className="bg-gemstone py-24 px-6 relative flex flex-col items-center justify-center min-h-[100vh] text-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 pointer-events-none" />
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="space-y-6 mb-12">
            <p className="text-emerald-300 font-black text-sm uppercase tracking-[0.4em] mb-4">No es falta de disciplina.</p>
            <p className="text-emerald-300 font-black text-sm uppercase tracking-[0.4em] mb-8">No es que no sepas lo que tenés que hacer.</p>
          </div>
          
          <h2 className="text-5xl md:text-8xl font-black text-white leading-none tracking-tighter mb-12">
            Es peor que <span className="text-emerald-400 italic font-serif">eso...</span>
          </h2>

          <div className="space-y-4 text-emerald-50/90 text-2xl md:text-4xl font-medium max-w-2xl mx-auto mb-16">
            <p>Es que hiciste todo <span className="text-white font-black underline decoration-emerald-500 decoration-4">"bien"</span>...</p>
            <p>y tu cuerpo igual <span className="text-white font-black italic">no responde.</span></p>
          </div>

          <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ChevronRight size={48} className="text-emerald-400 rotate-90 mx-auto opacity-50" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. PROBLEMA - Identificación (White Section) */}
      <section className="bg-white py-24 px-6 rounded-t-[4rem] -mt-12 relative z-20">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-10 text-center md:text-left">
            <h3 className="text-3xl md:text-6xl font-black text-slate-900 leading-[1.1]">
              Probaste dietas. Intentaste comer menos. Incluso probaste ayunar...
            </h3>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl">
              Y por un tiempo funciona. Pero después... Volvés a lo mismo.
            </p>

            <div className="grid grid-cols-2 gap-6 pb-12 border-b border-slate-100">
               {[
                 { label: "Hinchazón", color: "text-red-400" },
                 { label: "Ansiedad por la comida", color: "text-orange-400" },
                 { label: "Cansancio constante", color: "text-blue-400" },
                 { label: "Cuerpo en tu contra", color: "text-slate-400" }
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 font-black text-sm uppercase tracking-wider">
                   <div className={cn("w-2 h-2 rounded-full", item.color === "text-red-400" ? "bg-red-400" : item.color === "text-orange-400" ? "bg-orange-400" : item.color === "text-blue-400" ? "bg-blue-400" : "bg-slate-400")} />
                   <span>{item.label}</span>
                 </div>
               ))}
            </div>

            <p className="text-2xl font-serif italic text-slate-800 leading-relaxed pt-6">
              "No entiendo... si estoy haciendo todo bien."
            </p>
            <p className="text-lg text-slate-500 uppercase font-black tracking-widest pt-4">Pero la verdad es esta:</p>
          </div>
        </div>
      </section>

      {/* 3. AGITACIÓN Y REVELACIÓN (Gemstone Glass) */}
      <section className="bg-gemstone py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="space-y-16">
            <div className="text-white space-y-6 text-center">
              <h4 className="text-emerald-400 font-black text-sm uppercase tracking-[0.4em] mb-12">Nunca te enseñaron cómo funciona realmente tu cuerpo.</h4>
              <p className="text-2xl md:text-4xl font-bold leading-tight max-w-2xl mx-auto">
                Te hicieron creer que todo es cuestión de fuerza de voluntad, cuando en realidad...
              </p>
              <div className="glass-emerald p-8 rounded-[2.5rem] border-emerald-500/30 max-w-2xl mx-auto">
                <p className="text-lg md:text-2xl text-emerald-100 font-medium italic">
                  "Tu cuerpo está reaccionando a años de estrés, exigencia y desorden."
                </p>
              </div>
              <p className="text-3xl font-black text-white">No es falta de disciplina. Es desregulación metabólica.</p>
            </div>

            <div className="h-px bg-white/10" />

            <div className="space-y-8 text-center text-white">
              <p className="text-4xl md:text-6xl font-black leading-none">Tu cuerpo no está fallando.</p>
              <p className="text-4xl md:text-6xl font-black leading-none text-emerald-400 italic font-serif">Tu cuerpo se está defendiendo.</p>
              <p className="text-lg text-emerald-50/60 max-w-xl mx-auto pt-8">
                Está diseñado para protegerte, no para obedecerte. Y mientras lo sigas forzando... Va a seguir resistiendo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRESENTACIÓN MÉTODO MAI (Sharp Background + Side Text) */}
      <section className="relative py-32 px-6 rounded-b-[4rem] z-20 shadow-2xl overflow-hidden min-h-[100vh] flex items-center">
        {/* Background Image Container - Sharp and clear */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/metodo-bg.jpg.png')" }}
        />
        
        {/* Soft Gradient Overlay for Readability (fades from left to right) */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="flex flex-col items-center">
            {/* Centered Content */}
            <div className="max-w-4xl w-full text-center">
              <div className="mb-16">
                <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-4 leading-[1.1]">
                  Método MAI — Método Ayuno Inteligente
                </h2>
                <p className="text-xl md:text-2xl font-serif italic text-slate-700 tracking-tight mb-12">
                  no es una dieta, no es un protocolo rígido, no es comer menos
                </p>
                
                <div className="bg-emerald-600 text-white px-8 py-5 rounded-3xl inline-block shadow-xl shadow-emerald-200 transition-transform hover:scale-105 mb-16">
                  <p className="font-black italic">
                    Reorganiza las señales de tu cuerpo para que vuelva a funcionar a tu favor.
                  </p>
                </div>
              </div>

              <div className="max-w-xl mx-auto">
                <h4 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-widest">Los cuatro pilares:</h4>
                <div className="space-y-4 text-left">
                  {[
                    { t: "Estructura metabólica", d: "Ordenar cuándo y cómo comés" },
                    { t: "Regulación del cortisol", d: "Bajar el estrés interno" },
                    { t: "Nutrición sin obsesión", d: "Sin prohibiciones extremas" },
                    { t: "Progresión sostenible", d: "Sin colapsar en el intento" }
                  ].map((p, i) => (
                    <div key={i} className="flex items-start gap-4 p-5 rounded-3xl bg-white/90 border border-slate-200 shadow-lg hover:border-emerald-500 transition-all hover:translate-x-3">
                      <CheckCircle2 size={24} className="text-emerald-500 shrink-0" />
                      <div>
                        <p className="font-black text-slate-900 text-sm tracking-tight">{p.t}</p>
                        <p className="text-xs text-slate-600 mt-1 font-medium">{p.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-24 text-center">
            <h4 className="text-emerald-600 font-black text-xs uppercase tracking-[0.4em] mb-12">Experiencia MAI</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto text-center">
              {[
                { label: "Primero observás", icon: "👁️" },
                { label: "Después ordenás", icon: "⚖️" },
                { label: "Finalmente... respondes", icon: "🌿" }
              ].map((step, i) => (
                <div key={i} className="p-8 rounded-[2.5rem] bg-white/95 border border-slate-100 shadow-xl flex flex-col items-center gap-4">
                  <span className="text-3xl">{step.icon}</span>
                  <p className="font-black text-slate-900 text-xs leading-tight uppercase tracking-widest">{step.label}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-xl font-serif italic text-slate-800 flex flex-wrap justify-center md:justify-start gap-x-12 gap-y-4">
              <span className="bg-white/50 px-3 py-1 rounded-lg">Sin forzarlo.</span>
              <span className="bg-white/50 px-3 py-1 rounded-lg">Sin pelearte.</span>
              <span className="bg-white/50 px-3 py-1 rounded-lg">Sin agotarte.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESULTADOS (8 Testimonials + Women) */}
      <section className="bg-slate-50 py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h4 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Y ahí pasa algo que no esperabas:</h4>
            <div className="flex flex-wrap justify-center gap-4 text-emerald-600 font-bold text-sm uppercase tracking-widest">
               <span>Dejás de pensar en comida</span>
               <span>•</span>
               <span>Menos ansiedad</span>
               <span>•</span>
               <span>Cuerpo desinflamado</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex gap-5 items-start text-left"
              >
                <img src={t.image} className="w-14 h-14 rounded-2xl shrink-0 object-cover grayscale" alt={t.name} />
                <div>
                  <div className="flex gap-0.5 mb-2">
                    {[1,2,3,4,5].map(s => <Star key={s} size={10} fill="#10B981" stroke="none" />)}
                  </div>
                  <p className="font-black text-slate-900 text-sm mb-0.5">{t.name}</p>
                  <p className="text-emerald-600 font-bold text-[10px] mb-3 uppercase tracking-tighter">{t.result}</p>
                  <p className="text-slate-500 text-xs italic leading-relaxed">"{t.text}"</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center font-black text-slate-900 text-2xl md:text-3xl max-w-xl mx-auto">
             "El cambio no solo se siente. <br />
             <span className="text-emerald-500 italic font-serif text-5xl">Se ve.</span>"
          </div>
        </div>
      </section>

      {/* 5.5. INVENTARIO DEL SISTEMA Y BONOS */}
      <section className="bg-white py-32 px-6 relative z-20 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          {/* Sistema Completo */}
          <div className="mb-32">
            <h4 className="text-emerald-600 font-black text-xs uppercase tracking-[0.4em] mb-12 text-center">Contenido del programa</h4>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 mb-16 text-center tracking-tight leading-none">
              📚 Tu Sistema Completo MAI incluye:
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { 
                  title: "📖 Guía: Cómo hacer Ayuno de la manera correcta", 
                  desc: "El protocolo exacto adaptado a mujeres, sin los errores que ralentizan tu metabolismo",
                  icon: <BookOpen className="text-emerald-500" size={28} />
                },
                { 
                  title: "🔥 Protocolo para potenciar la quema de grasa", 
                  desc: "Las estrategias específicas que aceleran tu pérdida de peso de forma natural",
                  icon: <Flame className="text-orange-500" size={28} />
                },
                { 
                  title: "✨ Cómo parecer otra persona frente al espejo en 7 días", 
                  desc: "Los cambios inmediatos que notarás desde la primera semana",
                  icon: <Sparkles className="text-yellow-500" size={28} />
                },
                { 
                  title: "📊 Hoja de seguimiento personalizada", 
                  desc: "Tracking imprimible para monitorear tu progreso día a día",
                  icon: <ClipboardList className="text-blue-500" size={28} />
                }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="p-10 rounded-[3rem] bg-slate-50 border border-slate-100 flex flex-col gap-6 hover:bg-emerald-50/50 transition-colors group"
                >
                  <div className="w-16 h-16 rounded-[1.5rem] bg-white shadow-xl shadow-slate-200 flex items-center justify-center transition-transform group-hover:scale-110">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xl mb-3 tracking-tight">{item.title}</h5>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bonos Exclusivos */}
          <div className="bg-[#FFF7ED] p-10 md:p-20 rounded-[4rem] border border-orange-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200/20 blur-[100px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-200/10 blur-[100px] rounded-full" />
            
            <div className="text-center mb-20 relative z-10">
              <span className="bg-orange-600 text-white text-[10px] font-black px-5 py-2 rounded-full uppercase tracking-widest mb-8 inline-block shadow-lg shadow-orange-200">
                Solo por tiempo limitado
              </span>
              <h3 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">
                🎁 BONOS EXCLUSIVOS <br />
                <span className="text-orange-600 italic font-serif text-3xl md:text-5xl">(Valor: $97)</span>
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {[
                { 
                  num: "1", 
                  title: "Protocolo Anti-Efecto Rebote", 
                  desc: "La estrategia científica para mantener tu peso ideal para siempre" 
                },
                { 
                  num: "2", 
                  title: "Definición de metas diarias", 
                  desc: "Sistema de motivación día a día para nunca perder el rumbo" 
                },
                { 
                  num: "3", 
                  title: "Protocolo Anti-procrastinación", 
                  desc: "Cómo vencer la resistencia mental y completar tus 21 días" 
                }
              ].map((bono, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="relative p-10 rounded-[3rem] bg-white border-2 border-orange-500 shadow-2xl shadow-orange-200/50 flex flex-col gap-6 group hover:translate-y-[-10px] transition-all duration-500"
                >
                  <div className="absolute -top-3 -right-3 bg-orange-600 text-white text-[11px] font-black px-4 py-1.5 rounded-xl shadow-lg ring-4 ring-[#FFF7ED]">
                    GRATIS
                  </div>
                  <div className="w-12 h-12 rounded-[1.2rem] bg-orange-50 text-orange-600 flex items-center justify-center font-black text-lg border border-orange-100">
                    #{bono.num}
                  </div>
                  <div>
                    <h5 className="font-black text-slate-900 text-[13px] mb-3 leading-tight uppercase tracking-widest decoration-orange-500/30 decoration-2 group-hover:underline underline-offset-4">BONO #{bono.num}: {bono.title}</h5>
                    <p className="text-slate-600 text-xs leading-relaxed font-medium">{bono.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CIERRE / OFERTA (Gemstone) */}
      <section className="bg-gemstone py-32 px-6 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          
          <div className="space-y-12 mb-20">
            <h3 className="text-4xl md:text-7xl font-black leading-none">El Método MAI no es para mujeres perfectas.</h3>
            <p className="text-3xl font-serif italic text-emerald-100">Es para mujeres reales...</p>
            <p className="text-emerald-50/60 text-lg leading-relaxed max-w-xl mx-auto">
              Que están cansadas de empezar de nuevo. Que quieren resultados... pero sin destruirse en el proceso.
            </p>
            <div className="text-2xl font-black">
              Porque esta vez no se trata de hacer más. <br />
              <span className="text-emerald-400 underline decoration-emerald-500 decoration-4 underline-offset-8">Se trata de hacer lo correcto.</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-12 rounded-[4rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-emerald-500/10 blur-[100px] rounded-full" />
            
            <p className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.5em] mb-10">Tu lugar está listo</p>
            
            <div className="space-y-4 mb-12 max-w-sm mx-auto">
              <div className="flex justify-between items-center text-emerald-50/40 text-xs font-bold uppercase tracking-widest border-b border-white/5 pb-2">
                <span>Método MAI Personalizado</span>
                <span className="line-through">$97.00</span>
              </div>
              <div className="flex justify-between items-center text-emerald-50/40 text-xs font-bold uppercase tracking-widest border-b border-white/5 pb-2">
                <span>Guía Quema de Grasa</span>
                <span className="line-through">$47.00</span>
              </div>
              <div className="flex justify-between items-center text-emerald-400 text-xs font-black uppercase tracking-widest border-b border-white/5 pb-2">
                <span>Bono: Protocolo Anti-Rebote</span>
                <span>GRATIS</span>
              </div>
              <div className="flex justify-between items-center text-emerald-400 text-xs font-black uppercase tracking-widest pb-2">
                <span>Bono: Hoja de Seguimiento</span>
                <span>GRATIS</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-12">
              <p className="text-emerald-50/20 line-through text-xl font-bold font-mono">Valor Total: $197.00 USD</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-8xl md:text-9xl font-black text-white leading-none tracking-tighter">$9.47</span>
                <span className="text-emerald-400 font-black text-3xl self-start mt-4 tracking-tighter uppercase">USD</span>
              </div>
            </div>

            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={hotmartLink}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-black py-8 rounded-3xl shadow-2xl shadow-emerald-500/30 transition-all block text-xl md:text-2xl uppercase tracking-tight"
            >
              Comenzar mi transformación
            </motion.a>
            
            <div className="mt-10 flex flex-wrap justify-center gap-4 text-emerald-50/30 text-[9px] font-black uppercase tracking-widest">
              <span>30 Días de Garantía</span>
              <span>•</span>
              <span>Protección SSL 256-bit</span>
              <span>•</span>
              <span>Acceso de Por Vida</span>
            </div>
          </div>

          <div className="mt-24 space-y-4">
             <h5 className="text-emerald-400 text-xl font-black uppercase tracking-widest">Frase final de impacto</h5>
             <p className="text-4xl md:text-6xl font-serif italic text-white leading-tight">
               Tu cuerpo no necesita más exigencia. <br />
               <span className="text-emerald-500">Necesita un sistema que lo entienda.</span>
             </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-24 px-6 relative z-20">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-16 text-center tracking-tight leading-none">
            Preguntas Frecuentes
          </h3>
          
          <div className="space-y-4">
            {[
              { 
                q: "¿Funciona si tengo +50 años?", 
                a: "Sí, el método se adapta a cualquier edad y metabolismo." 
              },
              { 
                q: "¿Necesito hacer ejercicio extremo?", 
                a: "No, MAI trabaja optimizando tus horarios de alimentación." 
              },
              { 
                q: "¿Qué pasa si no veo resultados?", 
                a: "Tenés una garantía de 30 días con reembolso completo sin preguntas." 
              }
            ].map((faq, i) => (
              <div key={i} className="border border-slate-100 rounded-3xl overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 text-left flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <span className="font-bold text-slate-900 text-lg">{faq.q}</span>
                  <ChevronRight 
                    className={cn("text-emerald-500 transition-transform", openFaq === i ? "rotate-90" : "")} 
                    size={20} 
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 text-slate-600 leading-relaxed border-t border-white">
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

      {/* Final Conversion Block */}
      <section className="bg-[#0B0F13] py-32 px-6 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-emerald-500/5 blur-[120px] rounded-full -top-20 -left-20" />
        <div className="max-w-4xl mx-auto relative z-10">
          <h3 className="text-4xl md:text-7xl font-black text-white leading-none tracking-tighter mb-8">
            No lo dudes más, <br />
            <span className="text-emerald-400 italic font-serif">esto es para vos</span>
          </h3>
          <p className="text-xl md:text-2xl text-emerald-50/60 mb-16 max-w-2xl mx-auto">
            Accedé hoy por un precio único y realmente accesible. Tu transformación comienza con un solo clic.
          </p>
          
          <motion.a 
            href={hotmartLink}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-emerald-500 hover:bg-emerald-400 text-white font-black px-12 py-8 rounded-3xl shadow-2xl shadow-emerald-500/40 text-2xl md:text-3xl uppercase tracking-tighter relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
            Quiero empezar ahora
          </motion.a>

          <div className="mt-12 flex items-center justify-center gap-4 text-emerald-50/30 text-xs font-black uppercase tracking-widest">
            <CheckCircle2 size={16} />
            <span>Garantía de Satisfacción Total</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-24 px-6 text-center border-t border-white/5">
        <div className="max-w-2xl mx-auto space-y-12">
          <p className="text-emerald-500 font-black text-xs uppercase tracking-[0.6em]">Metodo MAI — Ayuno Inteligente</p>
          <div className="flex justify-center gap-10 opacity-20 grayscale filter invert">
             <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-6" alt="Paypal" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" alt="Visa" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" alt="Mastercard" />
          </div>
          <p className="text-[9px] text-slate-700 leading-relaxed max-w-sm mx-auto opacity-50 uppercase tracking-[0.2em] font-bold">
            Este sitio no es parte de Facebook ni de Google Inc. Resultados garantizados solo bajo disciplina y seguimiento del plan.
          </p>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-2xl border-t border-slate-100 md:hidden z-50">
        <a 
          href={hotmartLink}
          className="w-full bg-emerald-600 flex items-center justify-center h-16 rounded-2xl text-white font-black text-sm shadow-2xl shadow-emerald-400/30 transition-transform active:scale-95 uppercase tracking-widest"
        >
          OBTENER MI PLAN - $9.47 🚀
        </a>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, string | string[]>>({});
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Requirement: URL must contain 'metodo-ayuno-inteligente'
    if (!window.location.pathname.includes('metodo-ayuno-inteligente')) {
      window.history.replaceState(null, '', '/metodo-ayuno-inteligente');
    }
  }, []);

  const currentStep = QUIZ_STEPS[stepIndex];

  useEffect(() => {
    if (currentStep.type === 'loading') {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStepIndex(stepIndex + 1), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [currentStep.type, stepIndex]);

  const handleNext = () => {
    if (stepIndex < QUIZ_STEPS.length - 1) {
      setStepIndex(stepIndex + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleOptionSelect = (optionId: string) => {
    setSelectedOptions({ ...selectedOptions, [currentStep.id]: optionId });
    setTimeout(handleNext, 300);
  };

  const handleMultiSelect = (option: string) => {
    const current = (selectedOptions[currentStep.id] as string[]) || [];
    const updated = current.includes(option)
      ? current.filter(o => o !== option)
      : [...current, option];
    setSelectedOptions({ ...selectedOptions, [currentStep.id]: updated });
  };

  return (
    <div className={cn(
      "mx-auto min-h-screen flex flex-col transition-colors duration-500",
      currentStep.type === 'sales' ? "max-w-none bg-[#0B0F13]" : "max-w-md bg-white relative overflow-hidden"
    )}>
      {/* Decorative dots background */}
      {currentStep.type !== 'sales' && (
        <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden -z-10 text-slate-800">
          <div className="absolute top-20 left-10 w-4 h-4 rounded-full bg-teal-100 animate-pulse" />
          <div className="absolute top-40 right-20 w-8 h-8 rounded-full bg-orange-50 animate-float" />
          <div className="absolute bottom-40 left-20 w-6 h-6 rounded-full bg-teal-50 animate-pulse delay-75" />
          <div className="absolute bottom-20 right-10 w-10 h-10 rounded-full bg-orange-100/50 animate-float delay-100" />
        </div>
      )}

      {currentStep.type !== 'sales' && <Header />}
      
      {currentStep.type !== 'sales' && (
        <ProgressBar current={stepIndex + 1} total={QUIZ_STEPS.length} />
      )}

      <main className={cn(
        "flex-1 relative",
        currentStep.type === 'sales' ? "p-0" : "px-6 pb-12"
      )}>
        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Step Title */}
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className={cn(
                "text-2xl font-black mb-4 leading-tight tracking-tight",
                (currentStep.type === 'sales' || currentStep.id === 1) ? "text-center" : ""
              )}
              dangerouslySetInnerHTML={{ __html: currentStep.title }}
            />

            {/* Step Subtitle */}
            {currentStep.subtitle && (
              <p className={cn(
                "text-gray-500 mb-6 font-medium leading-relaxed",
                currentStep.id === 1 ? "text-center text-justify mx-auto max-w-sm" : ""
              )} dangerouslySetInnerHTML={{ __html: currentStep.subtitle }} />
            )}

            {/* Step Image */}
            {currentStep.image && currentStep.type !== 'options' && (
              <div className="relative mb-8 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={currentStep.image} 
                  alt="Quiz" 
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            {/* Content based on type */}
            {currentStep.type === 'options' && (
              <div className="space-y-3">
                {currentStep.image && (
                   <div className="relative mb-6 rounded-3xl overflow-hidden shadow-xl">
                    <img src={currentStep.image} alt="Ref" className="w-full h-72 object-cover" />
                  </div>
                )}
                {currentStep.options?.map((opt, i) => (
                  <motion.div
                    key={opt.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.3 }}
                    onClick={() => handleOptionSelect(opt.id)}
                    className={cn(
                      "option-card",
                      selectedOptions[currentStep.id] === opt.id && "option-card-selected"
                    )}
                  >
                    {opt.image && (
                      <div className="relative w-16 h-16 shrink-0 overflow-hidden rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                        <img src={opt.image} alt={opt.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        {selectedOptions[currentStep.id] === opt.id && (
                          <div className="absolute inset-0 bg-teal-500/20 flex items-center justify-center">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-white rounded-full p-1 shadow-sm">
                              <CheckCircle2 size={12} className="text-teal-500" />
                            </motion.div>
                          </div>
                        )}
                      </div>
                    )}
                    {opt.emoji && (
                      <span className="text-2xl w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                        {opt.emoji}
                      </span>
                    )}
                    <div className="flex-1">
                      <p className={cn("font-bold transition-colors", selectedOptions[currentStep.id] === opt.id ? "text-teal-700" : "text-gray-800")}>{opt.label}</p>
                      {opt.sublabel && <p className="text-xs text-gray-500 font-medium">{opt.sublabel}</p>}
                    </div>
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                      selectedOptions[currentStep.id] === opt.id ? "border-teal-500 bg-teal-500" : "border-gray-200"
                    )}>
                      {selectedOptions[currentStep.id] === opt.id && <ChevronRight size={14} className="text-white" />}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {currentStep.type === 'multi-select' && (
              <div className="space-y-8">
                {currentStep.sections?.map((section, idx) => (
                  <div key={idx}>
                    <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">{section.title}</h4>
                    <div className="flex flex-wrap gap-2">
                      {section.options.map((opt) => {
                        const isSelected = (selectedOptions[currentStep.id] as string[])?.includes(opt);
                        return (
                          <button
                            key={opt}
                            onClick={() => handleMultiSelect(opt)}
                            className={cn(
                              "px-4 py-2 rounded-full text-sm font-bold transition-all border-2",
                              isSelected 
                                ? "bg-primary border-primary text-white" 
                                : "bg-gray-50 border-transparent text-gray-600"
                            )}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {currentStep.type === 'graph' && (
              <div className="flex flex-col items-center">
                {currentStep.id === 6 && <EnergyGraph />}
                {currentStep.id === 10 && <MetabolismGraph />}
                {currentStep.id === 35 && <BMIGauge />}
                {currentStep.id === 37 && <ProjectionGraph />}
              </div>
            )}

            {currentStep.type === 'input' && (
              <div className="py-8">
                <input 
                  type="number" 
                  inputMode="numeric"
                  placeholder={currentStep.id === 32 ? "170" : currentStep.id === 33 ? "70" : "35"}
                  className="w-full p-6 text-center text-4xl font-black bg-gray-50 rounded-3xl border-4 border-transparent focus:border-primary outline-none transition-all placeholder:text-gray-200"
                />
              </div>
            )}

            {currentStep.type === 'loading' && (
              <div className="py-12 flex flex-col items-center">
                <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden mb-4">
                  <motion.div 
                    className="h-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${loadingProgress}%` }}
                  />
                </div>
                <p className="text-primary font-black text-xl mb-12">Preparando... {loadingProgress}%</p>
                
                <div className="w-full bg-gray-50 p-6 rounded-3xl">
                  <p className="text-xs font-black text-gray-400 uppercase mb-4">Más de 45 mil personas nos eligieron</p>
                  <div className="flex gap-4 items-start">
                    <img src="https://i.pravatar.cc/150?u=andrea" className="w-12 h-12 rounded-full" alt="Andrea" />
                    <div>
                      <div className="flex gap-1 mb-1">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} fill="#EAB308" stroke="none" />)}
                      </div>
                      <p className="font-bold text-sm">Andrea Rojas, 42 años</p>
                      <p className="text-primary font-bold text-xs">Perdió 9kg en 1 mes</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 italic mt-4">
                    "Realmente, este desafío es impresionante. No imaginé que tendría el resultado que ustedes decían, pero sí. Al final del reto, perdí 9 kilos..."
                  </p>
                </div>
              </div>
            )}

            {currentStep.type === 'sales' && <SalesPage />}

            {/* Action Button */}
            {currentStep.buttonText && currentStep.type !== 'sales' && (
              <button 
                onClick={handleNext}
                className="quiz-button mt-8"
              >
                {currentStep.buttonText}
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
