export interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
  emoji?: string;
  image?: string;
}

export interface QuizStep {
  id: number;
  title: string;
  subtitle?: string;
  image?: string;
  type: 'intro' | 'options' | 'graph' | 'multi-select' | 'input' | 'slider' | 'loading' | 'sales';
  options?: QuizOption[];
  buttonText?: string;
  sections?: { title: string; options: string[] }[];
}

export const QUIZ_STEPS: QuizStep[] = [
  {
    id: 1,
    type: 'intro',
    title: "STOP: No hagas ayuno intermitente hasta ver esto",
    subtitle: "El 90% lo hace MAL y por eso no funciona. ¿Tu cara se ve hinchada, tienes grasa que no se va y sientes que tu metabolismo está \"roto\"? MAI se adapta 100% a TUS horarios, preferencias y estilo de vida.",
    image: "/intro-image.png",
    buttonText: "Quiero aprender también 😮"
  },
  {
    id: 2,
    type: 'options',
    title: "Ajusta tu plan de acuerdo a tu edad",
    options: [
      { id: '20-35', label: "Entre 20 y 35 años", sublabel: "Energía y vitalidad joven", image: "/edad-20-35.png" },
      { id: '36-45', label: "Entre 36 y 45 años", sublabel: "Equilibrio y madurez activa", image: "/edad-36-45.png" },
      { id: '46-55', label: "Entre 46 y 55 años", sublabel: "Bienestar y plenitud", image: "/edad-46-55.png" },
      { id: '56+', label: "Más de 56 años", sublabel: "Sabiduría y salud radiante", image: "/edad-56-plus.png" }
    ]
  },
  {
    id: 3,
    type: 'intro',
    title: "Más de 12,700 mujeres en España y Latinoamérica ya transformaron su metabolismo con este test",
    subtitle: "Eligieron el <span class='text-primary'>método</span> de ayuno inteligente",
    image: "/social-proof-v2.png",
    buttonText: "Continuar"
  },
  {
    id: 4,
    type: 'options',
    title: "¿Cuál es tu objetivo principal?",
    options: [
      { id: 'grasa', label: "Perder grasa corporal", image: "/objetivo-grasa.png" },
      { id: 'tonificar', label: "Tonificar y ganar músculo", image: "/objetivo-musculo.png" },
      { id: 'energia', label: "Aumentar mi nivel de energía", image: "/objetivo-energia.png" },
      { id: 'habitos', label: "Crear hábitos saludables", image: "/objetivo-habitos.png" }
    ]
  },
  {
    id: 5,
    type: 'options',
    title: "¿Cómo describirías tu físico?",
    options: [
      { id: 'thin', label: "Delgada", image: "/fisico-delgada.png" },
      { id: 'skinny-fat', label: "Delgada con grasa localizada", image: "/fisico-grasa-localizada.png" },
      { id: 'overweight', label: "Sobrepeso", image: "/fisico-sobrepeso.png" },
      { id: 'obese', label: "Obesa", image: "/fisico-obesa.png" }
    ]
  },
  {
    id: 6,
    type: 'intro',
    title: "Sabemos cómo mantenerte en forma y saludable a largo plazo",
    subtitle: "Nuestro método se adapta a tu estilo de vida para que los resultados sean permanentes",
    image: "/salud-largo-plazo.png",
    buttonText: "Continuar"
  },
  {
    id: 7,
    type: 'options',
    title: "¿Qué tipo de cuerpo deseas alcanzar?",
    options: [
      { id: 'curvy', label: "Curvilínea", image: "/cuerpo-curvilinea.png" },
      { id: 'thin-target', label: "Delgada", image: "/cuerpo-delgada.png" },
      { id: 'normal', label: "Normal", image: "/cuerpo-normal.png" },
      { id: 'fit-curvy', label: "En forma y con curvas", image: "/cuerpo-en-forma.png" }
    ]
  },
  {
    id: 8,
    type: 'options',
    title: "¿En qué áreas del cuerpo quieres enfocarte?",
    options: [
      { id: 'belly', label: "Vientre", image: "/enfoque-vientre.png" },
      { id: 'glutes', label: "Glúteos", image: "/enfoque-gluteos.png" },
      { id: 'chest', label: "Brazos", image: "/enfoque-brazos.png" },
      { id: 'legs', label: "Piernas", image: "/enfoque-piernas.png" }
    ],
    buttonText: "Continuar"
  },
  {
    id: 9,
    type: 'options',
    title: "¿Hace cuánto tiempo te sentiste en tu mejor forma?",
    image: "/mejor-forma.png",
    options: [
      { id: '0-6m', label: "De 0 a 6 meses" },
      { id: '7-12m', label: "De 7 a 12 meses" },
      { id: '1-3y', label: "De 1 a 3 años" },
      { id: '3y+', label: "Hace más de 3 años" }
    ]
  },
  {
    id: 10,
    type: 'graph',
    title: "El 68% de los cambios en tu peso están influenciados por tu metabolismo",
    subtitle: "Descubre un enfoque revolucionario: al sincronizar tu metabolismo con tus hábitos, transformarás tu cuerpo desde adentro hacia afuera.",
    buttonText: "Continuar"
  },
  {
    id: 11,
    type: 'options',
    title: "¿Qué te describe mejor?",
    options: [
      { id: 'hard-muscle', label: "Tengo dificultad para ganar músculo", emoji: "💪" },
      { id: 'easy-both', label: "Gano y pierdo peso sin esfuerzo", emoji: "⚖️" },
      { id: 'easy-gain', label: "Gano peso fácilmente y me cuesta perderlo", emoji: "📈" }
    ]
  },
  {
    id: 12,
    type: 'options',
    title: "¿Qué sabes sobre el ayuno?",
    options: [
      { id: 'nothing', label: "No sé nada", emoji: "🤷‍♀️" },
      { id: 'little', label: "He escuchado un poco", emoji: "👂" },
      { id: 'expert', label: "Entiendo bastante", emoji: "🧠" }
    ]
  },
  {
    id: 13,
    type: 'options',
    title: "¿A qué hora sueles tomar tu desayuno?",
    options: [
      { id: '6-8', label: "Entre 6 y 8 de la mañana", image: "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&q=80&w=200" },
      { id: '8-10', label: "Entre 8 y 10 de la mañana", image: "https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&q=80&w=200" },
      { id: '10-12', label: "Entre 10 de la mañana y el mediodía", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=200" },
      { id: 'skip', label: "Suelo saltarme el desayuno", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  {
    id: 14,
    type: 'options',
    title: "¿A qué hora sueles almorzar?",
    options: [
      { id: '10-12-l', label: "Entre las 10 de la mañana y el mediodía", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=200" },
      { id: '12-14', label: "Entre el mediodía y las 14 horas", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=200" },
      { id: '14-16', label: "Entre las 14 y las 16 horas", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=200" },
      { id: 'skip-l', label: "Suelo saltarme el almuerzo", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  {
    id: 15,
    type: 'options',
    title: "¿A qué hora sueles cenar?",
    options: [
      { id: '20-22', label: "Entre 20 y 22 horas", image: "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&q=80&w=200" },
      { id: '22-23', label: "Entre 22 y 23 horas", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=200" },
      { id: '23-00', label: "Entre 23 horas y medianoche", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=200" },
      { id: 'skip-d', label: "Suelo saltarme la cena", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  {
    id: 16,
    type: 'options',
    title: "¿Tienes alguna restricción alimentaria?",
    options: [
      { id: 'lactose', label: "Sin lactosa", sublabel: "No consumo alimentos con lactosa", emoji: "🥛" },
      { id: 'gluten', label: "Sin gluten", sublabel: "Evito los alimentos con gluten", emoji: "🌾" },
      { id: 'veg', label: "Vegetariano", sublabel: "No como carne", emoji: "🥗" },
      { id: 'vegan', label: "Vegano", sublabel: "No consumo productos de origen animal", emoji: "🌱" },
      { id: 'fish', label: "Ningún pescado", sublabel: "No como ningún tipo de pescado", emoji: "🐟" },
      { id: 'none', label: "Ninguna de las anteriores", sublabel: "Como casi de todo", emoji: "🍽️" }
    ],
    buttonText: "Continuar"
  },
  {
    id: 17,
    type: 'multi-select',
    title: "Elige las comidas que te gustan",
    sections: [
      { title: "Vegetales", options: ["Tomate", "Cebolla", "Zanahoria", "Espinaca", "Calabacín", "Pepino", "Pimiento", "Lechuga", "Champiñones"] },
      { title: "Granos y panes", options: ["Arroz", "Pan integral", "Avena", "Espagueti", "Cuscús", "Quinoa"] },
      { title: "Carnes y huevos", options: ["Huevo", "Pavo", "Carne de vaca", "Pollo", "Jamón", "Carne de cerdo"] },
      { title: "Pescado", options: ["Salmón", "Trucha", "Pejerrey", "Atún", "Camarón"] },
      { title: "Lácteos", options: ["Leche", "Yogur", "Tofu", "Mozzarella", "Queso", "Requesón", "Manteca"] },
      { title: "Frutas", options: ["Aguacate", "Pera", "Mango", "Frutilla", "Manzana", "Banana", "Naranja"] }
    ],
    buttonText: "Continuar"
  },
  {
    id: 18,
    type: 'options',
    title: "¿Prefieres cocinar, comer afuera o pedir comida?",
    options: [
      { id: 'cook', label: "Cocinar en casa", emoji: "🍳" },
      { id: 'restaurant', label: "Prefiero ir a un restaurante", emoji: "🍴" },
      { id: 'order', label: "Me gusta pedir comida", emoji: "🥡" },
      { id: 'mix', label: "Hago un poco de todo", emoji: "🔄" }
    ]
  },
  {
    id: 19,
    type: 'options',
    title: "¿Necesitas una pausa del ayuno durante el fin de semana?",
    options: [
      { id: 'yes-break', label: "Claro que sí, el fin de semana es para disfrutar", emoji: "🥂" },
      { id: 'no-break', label: "No, no paro ni siquiera el fin de semana", emoji: "🔥" }
    ]
  },
  {
    id: 20,
    type: 'options',
    title: "¿Con qué frecuencia haces ejercicio?",
    image: "/frecuencia-ejercicio.png",
    options: [
      { id: 'daily', label: "Casi todos los días" },
      { id: 'weekly', label: "Varias veces por semana" },
      { id: 'monthly', label: "Varias veces al mes" },
      { id: 'never', label: "Nunca" }
    ]
  },
  {
    id: 21,
    type: 'options',
    title: "¿Cómo es tu rutina de trabajo?",
    image: "/rutina-trabajo.png",
    options: [
      { id: '9-18', label: "De 9 horas a 18 horas" },
      { id: 'night', label: "Turnos nocturnos" },
      { id: 'flexible', label: "Mi horario es flexible" },
      { id: 'retired', label: "Estoy jubilada" }
    ]
  },
  {
    id: 22,
    type: 'options',
    title: "¿Cómo describirías tu día a día?",
    options: [
      { id: 'sitting', label: "Paso la mayor parte del día sentada", emoji: "💻" },
      { id: 'mixed', label: "Un poco sentada y un poco caminando", emoji: "🚶‍♀️" },
      { id: 'standing', label: "Estoy de pie todo el día", emoji: "🧍‍♀️" }
    ]
  },
  {
    id: 23,
    type: 'options',
    title: "¿Te quedas sin aliento después de subir un tramo de escaleras?",
    options: [
      { id: 'breathless', label: "Me quedo tan sin aliento que no puedo hablar", emoji: "😫" },
      { id: 'little-breathless', label: "Me quedo un poco sin aliento, pero puedo hablar", emoji: "😮" },
      { id: 'fine', label: "Me siento bien después de un tramo de escaleras", emoji: "🙂" },
      { id: 'pro', label: "Puedo subir varios tramos de escaleras sin problema", emoji: "🏃‍♀️" }
    ]
  },
  {
    id: 24,
    type: 'options',
    title: "¿Con qué frecuencia sales a caminar?",
    options: [
      { id: 'w-daily', label: "Casi todos los días", emoji: "👟" },
      { id: 'w-3-4', label: "De 3 a 4 veces por semana", emoji: "🚶‍♀️" },
      { id: 'w-1-2', label: "De 1 a 2 veces por semana", emoji: "🌳" },
      { id: 'w-month', label: "Más de una vez al mes", emoji: "🗓️" }
    ]
  },
  {
    id: 25,
    type: 'options',
    title: "¿Cuántas horas sueles dormir?",
    image: "https://images.unsplash.com/photo-1541480601022-2308c0f02487?auto=format&fit=crop&q=80&w=400",
    options: [
      { id: 's-5', label: "Duermo poco (menos de 5 horas)" },
      { id: 's-5-6', label: "Puedo dormir un poco (5 a 6 horas)" },
      { id: 's-7-8', label: "Duermo mucho y duermo bien (7 a 8 horas)" },
      { id: 's-8+', label: "Me gusta dormir más (más de 8 horas)" }
    ]
  },
  {
    id: 26,
    type: 'options',
    title: "¿Cuál es tu consumo diario de agua?",
    image: "/consumo-agua.png",
    options: [
      { id: 'tea-only', label: "Solo tomo té o café" },
      { id: '2-glasses', label: "Alrededor de dos vasos" },
      { id: '2-6-glasses', label: "De dos a seis vasos" },
      { id: '6+-glasses', label: "Más de seis vasos" }
    ]
  },
  {
    id: 27,
    type: 'options',
    title: "¿Tienes alguno de estos problemas?",
    options: [
      { id: 'knees', label: "Rodillas sensibles", image: "/problema-rodillas.png" },
      { id: 'back', label: "Espalda sensible", image: "/problema-espalda.png" },
      { id: 'none-p', label: "Ninguna de las anteriores" }
    ],
    buttonText: "Continuar"
  },
  {
    id: 28,
    type: 'options',
    title: "¿Tienes alguno de estos hábitos que pueden estar afectando tu vida?",
    options: [
      { id: 'late-eat', label: "Como tarde de noche", emoji: "🌙" },
      { id: 'sweets', label: "No puedo dejar de comer dulces", emoji: "🍩" },
      { id: 'soda', label: "Amo los refrescos", emoji: "🥤" },
      { id: 'fatty', label: "Me encantan los alimentos grasos y salados", emoji: "🍟" },
      { id: 'none-h', label: "Ninguna de las anteriores", emoji: "✅" }
    ],
    buttonText: "Continuar"
  },
  {
    id: 29,
    type: 'intro',
    title: "¡No solo es tu cuerpo! Mira cómo el ayuno puede cambiar tu rostro",
    subtitle: "Perder peso a través del ayuno puede reducir la grasa y la hinchazón del rostro, especialmente alrededor de los ojos, la barbilla y la mandíbula, dejando tu piel con una apariencia más joven y saludable",
    image: "/intro-image.png",
    buttonText: "Continuar"
  },
  {
    id: 30,
    type: 'options',
    title: "¿Alguno de estos acontecimientos te hizo subir de peso en los últimos años?",
    options: [
      { id: 'marriage', label: "Matrimonio o relación", emoji: "💍" },
      { id: 'busy', label: "Rutina agitada con trabajo y familia", emoji: "👨‍👩‍👧‍👦" },
      { id: 'money', label: "Dificultades financieras", emoji: "💸" },
      { id: 'injury', label: "Lesión o incapacidad", emoji: "🩹" },
      { id: 'stress-m', label: "Estrés o problemas de salud mental", emoji: "🧠" },
      { id: 'age-m', label: "Metabolismo más lento debido a la edad", emoji: "⏳" },
      { id: 'medical', label: "Complicaciones post-tratamientos médicos", emoji: "🏥" },
      { id: 'none-e', label: "Ninguna de las anteriores", emoji: "✅" }
    ],
    buttonText: "Continuar"
  },
  {
    id: 31,
    type: 'options',
    title: "¿Qué tan motivado estás para bajar de peso?",
    options: [
      { id: 'curiosity', label: "Estoy intentando hacer ayuno solo por curiosidad", emoji: "🤔" },
      { id: 'decided', label: "Estoy decidido a bajar una o dos tallas", emoji: "👗" },
      { id: 'unstoppable', label: "No voy a parar hasta alcanzar mi peso ideal", emoji: "🏆" }
    ]
  },
  {
    id: 32,
    type: 'input',
    title: "¿Cuál es tu estatura?",
    subtitle: "Ingresa tu estatura en centímetros (ej: 170)",
    buttonText: "Continuar"
  },
  {
    id: 33,
    type: 'input',
    title: "¿Cuál es tu peso actual?",
    subtitle: "Ingresa tu peso en kilogramos (ej: 70)",
    buttonText: "Continuar"
  },
  {
    id: 34,
    type: 'input',
    title: "¿Cuál es tu edad exacta?",
    subtitle: "Vamos a usar esta información para crear tu plan de ayuno. Las personas mayores tienden a tener más grasa corporal que las más jóvenes con el mismo IMC, por eso vamos a crear este plan de ayuno para ti",
    buttonText: "Continuar"
  },
  {
    id: 35,
    type: 'graph',
    title: "Resumen de nivel de acondicionamiento físico",
    subtitle: "Tu situación es preocupante. Felicidades por dar el primer paso. Vamos a crear un plan de ayuno para acelerar tu metabolismo, aumentar tu fuerza y mejorar tu salud",
    buttonText: "Continuar"
  },
  {
    id: 36,
    type: 'options',
    title: "¿Tienes algún evento importante próximamente?",
    subtitle: "Tener algo por lo cual esperar puede ser una gran motivación para alcanzar tu objetivo",
    options: [
      { id: 'vacation', label: "Vacaciones", emoji: "🏖️" },
      { id: 'wedding', label: "Boda", emoji: "👰" },
      { id: 'holiday', label: "Feriado", emoji: "🎉" },
      { id: 'sport', label: "Evento deportivo", emoji: "🏅" },
      { id: 'friends', label: "Reunión con amigos", emoji: "👯‍♀️" },
      { id: 'birthday', label: "Cumpleaños", emoji: "🎂" },
      { id: 'other', label: "Otro", emoji: "✨" },
      { id: 'none-ev', label: "No tengo ningún evento especial próximamente", emoji: "🗓️" }
    ],
    buttonText: "Continuar"
  },
  {
    id: 37,
    type: 'graph',
    title: "El único plan que necesitas para ponerte en forma",
    subtitle: "Según la información que nos proporcionaste, puedes alcanzar tu peso ideal en 67 días",
    image: "/plan-ideal.png",
    buttonText: "Continuar"
  },
  {
    id: 38,
    type: 'loading',
    title: "Creando tu plan de ayuno",
    buttonText: "Continuar"
  },
  {
    id: 39,
    type: 'sales',
    title: "Tu plan de ayuno inteligente está listo",
    buttonText: "Recibir mi plan"
  }
];
