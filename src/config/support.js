/** Canais de suporte do Salvô (usados na Central de Ajuda, no login e nos termos). */
export const SUPPORT = {
  whatsapp: "5511978264990",
  whatsappLabel: "(11) 97826-4990",
  email: "gleisson.gpd10@gmail.com",
  hours: "Segunda a sexta, das 8h às 18h",
};

export const supportWhatsappLink = (text = "") =>
  `https://wa.me/${SUPPORT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
