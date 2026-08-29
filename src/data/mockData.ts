import { ScriptItem, InspirationCard, CreatorProfile } from '../types';

export const INITIAL_PROFILE: CreatorProfile = {
  name: "Tatiana",
  handle: "@tatiana.creator",
  niche: "Belleza",
  audience: "Jóvenes 18-35 interesados en cuidado personal y rutinas",
  preferredPlatform: "TikTok",
  goal: "Crecer en seguidores y engagement",
  tone: "Cercano, dinámico y estético",
  experienceLevel: "Intermedio",
  onboardingCompleted: true,
};

export const INITIAL_SCRIPTS: ScriptItem[] = [
  {
    id: "script-skincare-routine",
    title: "Rutina de skincare que cambió mi piel",
    summary: "Un paso a paso rápido y efectivo para una piel luminosa antes de dormir.",
    niche: "Belleza",
    status: "aprobado",
    updatedAt: "Hace 2h",
    durationEst: "45s",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhjwdhsT5RAKZG-HX9GHRowU6FBJTrawPeumkl8I4S0GAEqS8ahro0HDiy9KitSb05LucVuDG7dWWcwpjhfATHnGcXuUWRtWCPJVHoI8iqPeNdINoZGnSU1blJ8MY3vslmS28PxmP3tvyBoeBlqqvNdU7WW9gtPxe84vFHUREEw30xAPkIruIjjfncre9wXTULgp7blSFx8RGLNYkkSdK_ITwWHE7hyFhSy2TjLtSxdhCdWwns_07U",
    hook: {
      text: '"Tu piel no mejora por los productos caros..."',
      tags: ["Atención", "0-3 Segundos"],
      timeRange: "0-3 Segundos",
      alternatives: [
        '"Deja de tirar tu dinero en cremas virales si no haces esto primero..."',
        '"El 90% de personas arruina su barrera cutánea por este error nocturno..."'
      ]
    },
    body: {
      text: '"Te cuento los 3 pasos esenciales que realmente marcaron la diferencia. Primero, la limpieza doble no es negociable si usas protector solar. Segundo, la hidratación en capas comenzando con ácido hialurónico sobre piel húmeda. Y tercero, sellar todo con una crema con ceramidas."',
      steps: [
        {
          step: 1,
          title: "Doble Limpieza",
          content: "Usa bálsamo o aceite primero, luego limpiador en gel a base de agua."
        },
        {
          step: 2,
          title: "Hidratación en Capas",
          content: "Aplica serum con la piel ligeramente húmeda para maximizar absorción."
        },
        {
          step: 3,
          title: "Sellar Barrera",
          content: "Una fina capa de ceramidas para bloquear la humedad durante la noche."
        }
      ],
      timeRange: "4-35 Segundos"
    },
    cta: {
      text: '"¿Cuál de estos pasos vas a probar primero? Déjalo en los comentarios."',
      timeRange: "36-45 Segundos",
      alternatives: [
        '"Comenta \'RUTINA\' y te mando la lista exacta de productos recomendados."',
        '"Guarda este video para tu próxima compra de skincare."'
      ]
    },
    hashtags: ["#SkincareRoutine", "#PielRadiante", "#GlowUp", "#ConsejosBelleza"]
  },
  {
    id: "script-skincare-errors",
    title: "Errores que dañan tu piel",
    summary: "Evita estos 3 errores comunes al desmaquillarte por la noche.",
    niche: "Belleza",
    status: "revision",
    updatedAt: "Ayer",
    durationEst: "38s",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsyN65CvIE2mljSkwcr6nxedkKT8Ns6IvaY1NqCA_64olT9HjsWBiqoc3BqBRRtI-UFXOTIaUnF_bTXQs-7R8NYyArlNseKhc6LYiM_p2F6p1KHmuBCAkXzewiYWiOeyHI6zKuguHYTKs4-5GsbDi5WYr7xV7k9NF-tvccUIzZEJt_ApxBbFSkthFzBAl_AhaNlAPWyeYTW_s_irdJ975rRxtNvK9IGYqzcdISSl_oec3uSCKIa4hu",
    hook: {
      text: '"Si te desmaquillas así, estás envejeciendo tu piel 5 años más rápido..."',
      tags: ["Impacto", "0-3 Segundos"],
      timeRange: "0-3 Segundos",
      alternatives: [
        '"¿Por qué nadie te advirtió sobre usar toallitas desmaquillantes?"'
      ]
    },
    body: {
      text: '"Error 1: Frotar los ojos con toallitas ásperas. Rompe los capilares finos. Error 2: Usar agua hirviendo que deshidrata tu cutis. Error 3: No retirar el limpiador oleoso correctamente provocando brotes."',
      steps: [
        { step: 1, title: "Fricción excesiva", content: "El contorno de ojos es 4 veces más fino, no lo raspes." },
        { step: 2, title: "Temperatura del agua", content: "Usa agua tibia, nunca caliente." },
        { step: 3, title: "Residuos grasos", content: "Siempre enjuaga con abundante agua y seca a toquecitos." }
      ],
      timeRange: "4-30 Segundos"
    },
    cta: {
      text: '"¿Cuántos de estos cometías sin saberlo? Sé honesta en los comentarios 👇"',
      timeRange: "31-38 Segundos",
      alternatives: [
        '"Comparte este video con tu amiga que todavía usa toallitas."'
      ]
    },
    hashtags: ["#ErroresDeSkincare", "#CuidadoFacial", "#PielSana", "#DermatologiaTips"]
  },
  {
    id: "script-summer-products",
    title: "Top 5 Productos de Verano",
    summary: "Guion estructurado para mostrar los esenciales de temporada.",
    niche: "Belleza",
    status: "borrador",
    updatedAt: "Hace 3 días",
    durationEst: "50s",
    hook: {
      text: '"Los únicos 5 productos que necesitas en tu bolso de playa este 2026..."',
      tags: ["Curaduría", "0-3 Segundos"],
      timeRange: "0-3 Segundos"
    },
    body: {
      text: '"1. Protector solar en barra invisible que no arruina el maquillaje. 2. Bruma refrescante con agua de rosas. 3. Tinte de labios hidratante con SPF 30. 4. Aceite ligero de cuerpo con destellos dorados. 5. Bálsamo reparador post-sol."',
      timeRange: "4-42 Segundos"
    },
    cta: {
      text: '"¿Cuál es tu infaltable del verano? Dime el número del 1 al 5 en comentarios."',
      timeRange: "43-50 Segundos"
    },
    hashtags: ["#SummerEssentials", "#FavoritosVerano", "#MustHaves", "#BeautyTok"]
  }
];

export const INSPIRATION_FEED: InspirationCard[] = [
  {
    id: "insp-1",
    creatorName: "Alex Glows",
    creatorHandle: "@creatorname",
    creatorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaHGVm4FHjTUJpm8dlKW-p_MgNFeFAsryYSUQVFscmlphgmSaZmlqcqcrv2J1FdZIZqp-Kz8xREgWBbKdxb10sqyHxkiqRQbQiw_oQOPCVuzT5iTEESsJfpReFsBMuZuXU_RtgdbWAtNgNDhsuNGr4PbPnFMSr6ofw7OErvXIZa9haI54OKY4OzZ7Yxz29x7w1Vfsl9BD7JSrO8TiDCFx1sspx4EeYL-1d8oxOkpUDVCmB4eEalzMC",
    videoThumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuBk0NAQtimQx7h8OlA_s-CPFEm1nqs9lpdMVSoxxtT6d7dXI7vTSRbEx_41eNPAWatyP_uJZGR3GTX-uAd341Fp8tabesa8N9VFusxiAV6yvy1XqNEsKkrka1ji7VHXaW1i3ZkQDNOXsEiCAoFPHkQKGiAUwNq6nyEsm__sNqukGECAQJ46M0NHOFcaPbMW2BGIZRwHMcowqGqgRVxD0KREHF9D-ndk4-4P6mTa8QysgzOFZIyTaHkG",
    title: "3 pasos para un piel glow ✨",
    hookQuote: '"Tu piel no necesita 10 pasos, solo estos 3 secretos coreanos..."',
    tags: ["#Skincare", "#Beauty"],
    niche: "Belleza",
    views: "1.4M Views",
    likes: "89K",
    comments: "4500",
    shares: "12.8K",
    duration: "0:28 / 1:15",
    scriptIdea: {
      title: "El ritual de suero que transformó mi textura de piel",
      hook: '"¿Cansada de que tu base se vea acartonada? Mira esto."',
      body: "El secreto no es más polvo, es aplicar ácido hialurónico con la piel húmeda y masajear en dirección ascendente durante 60 segundos.",
      cta: "¿Quieres la lista de productos? Escribe 'GLOW' y te los comparto."
    }
  },
  {
    id: "insp-2",
    creatorName: "Camila V.",
    creatorHandle: "@camilastyle",
    creatorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    videoThumb: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
    title: "Cómo vestir cara sin gastar una fortuna 👗",
    hookQuote: '"La regla del monocromo que usan las estilistas de lujo..."',
    tags: ["#Moda", "#StyleHacks"],
    niche: "Moda",
    views: "2.8M Views",
    likes: "142K",
    comments: "3890",
    shares: "25K",
    duration: "0:35 / 0:58",
    scriptIdea: {
      title: "3 trucos para elevar cualquier outfit básico",
      hook: '"No necesitas ropa de marca, necesitas saber estas 3 reglas visuales."',
      body: "1. Mantén los accesorios del mismo tono metálico. 2. Plancha tus prendas (la textura arrugada arruina todo). 3. Usa la regla de los tercios en proporciones.",
      cta: "¿Cuál de estos trucos desconocías? Déjalo en los comentarios."
    }
  },
  {
    id: "insp-3",
    creatorName: "Coach David",
    creatorHandle: "@david_fitness",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    videoThumb: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80",
    title: "Desayuno con 40g de proteína en 3 minutos ⚡",
    hookQuote: '"Deja de comer avena aburrida si quieres perder grasa y ganar músculo."',
    tags: ["#Fitness", "#Nutrición"],
    niche: "Fitness",
    views: "980K Views",
    likes: "64K",
    comments: "1200",
    shares: "18.4K",
    duration: "0:22 / 0:45",
    scriptIdea: {
      title: "Bowl proteico rápido sin suplementos costosos",
      hook: '"Si siempre tienes hambre a las 11 AM, te falta este macronutriente en la mañana."',
      body: "Yogur griego alto en proteína + semillas de chía + frutos rojos congelados + un toque de crema de cacahuate. Te llena por 5 horas.",
      cta: "Guarda la receta antes de ir al supermercado y etiqueta a quien la necesite."
    }
  },
  {
    id: "insp-4",
    creatorName: "Valeria Emprende",
    creatorHandle: "@valeria.creators",
    creatorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    videoThumb: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80",
    title: "El método para ganar tus primeros $1,000 con contenido 🚀",
    hookQuote: '"No necesitas 100k seguidores para monetizar tus videos."',
    tags: ["#Emprendimiento", "#Creadores"],
    niche: "Emprendimiento",
    views: "3.2M Views",
    likes: "210K",
    comments: "8400",
    shares: "48K",
    duration: "0:45 / 1:20",
    scriptIdea: {
      title: "Monetización orgánica con micro-comunidades",
      hook: '"Tengo 3,000 seguidores y vivo 100% de crear videos. Te muestro el embudo."',
      body: "Paso 1: Contenido de dolor específico. Paso 2: Lead magnet gratuito en bio. Paso 3: Venta suave en newsletters semanales.",
      cta: "Comenta 'EMBUDO' para enviarte la plantilla editable gratis."
    }
  }
];

export const ONBOARDING_NICHES = [
  { id: "Belleza", label: "Belleza", icon: "sparkles", description: "Skincare, maquillaje, cabello y cuidado personal" },
  { id: "Moda", label: "Moda", icon: "checkroom", description: "Outfits, tendencias, haul y asesoría de imagen" },
  { id: "Fitness", label: "Fitness", icon: "fitness_center", description: "Entrenamientos, rutinas, técnica y motivación" },
  { id: "Lifestyle", label: "Lifestyle", icon: "nightlife", description: "Vlogs, viajes, rutinas diarias y organización" },
  { id: "Nutrición", label: "Nutrición", icon: "restaurant", description: "Recetas saludables, meal prep y hábitos alimenticios" },
  { id: "Emprendimiento", label: "Emprendimiento", icon: "trending_up", description: "Negocios digitales, marketing, ventas y marca personal" },
  { id: "Otro", label: "Otro", icon: "more_horiz", description: "Tecnología, gaming, arte, finanzas o nichos mixtos" }
];
