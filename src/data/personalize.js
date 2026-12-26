/**
 * PERSONALIZACIÓN FÁCIL PARA KRIS
 * -------------------------------
 * Para usar TUS PROPIAS FOTOS en la pantalla de "Momentos":
 *   1. Guarda la foto de ella en:  public/images/ella.jpg
 *   2. Guarda tu foto en:          public/images/yo.jpg
 *   (O cambia las rutas y dedicatorias aquí abajo).
 */
export const PERSONALIZE = {
  recipientName: "Kris",
  fullRecipientName: "Kristel",

  photos: {
    story: {
      src: "/images/recuerdo-comienzo.jpg",
      fallbackCaption: "Donde empezó la historia",
      backNote: "Desde hace tiempo estabas ahí... solo faltaba el momento perfecto. ♡",
    },
    her: {
      // Reemplaza public/images/ella.jpg con la foto de Kris
      src: "/images/ella.jpg",
      caption: "Tú ♡",
      backNote: "La persona que sin planearlo se volvió mi pensamiento favorito cada día.",
    },
    me: {
      // Reemplaza public/images/yo.jpg con tu foto
      src: "/images/yo.jpg",
      caption: "Yo",
      backNote: "Alguien con muchas ganas de seguir haciéndote sonreír y cuidarte.",
    },
    final: {
      src: "/images/detalle-final.jpg",
      alt: "Ramo botánico para Kris",
    },
  },
};
