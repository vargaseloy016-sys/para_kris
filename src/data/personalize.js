/**
 * PERSONALIZACIÓN FÁCIL PARA KRIS
 * -------------------------------
 * 1. Para usar TUS PROPIAS FOTOS:
 *    Guarda tus fotos dentro de la carpeta "public/images/"
 *    (por ejemplo: "public/images/recuerdo-comienzo.jpg" o "public/images/mi-foto.jpg")
 *    y actualiza la ruta abajo si cambias el nombre.
 *
 * 2. Para usar TU PROPIA CANCIÓN (MP3 / M4A / OGG / WAV):
 *    Guarda tu archivo de audio en "public/music/cancion.mp3"
 *    (o cambia "src" por el nombre de tu archivo).
 *    Mientras no exista ese archivo, sonará automáticamente la melodía
 *    romántica integrada estilo caja de música.
 */
export const PERSONALIZE = {
  recipientName: "Kris",
  fullRecipientName: "Kristel",

  music: {
    // Coloca tu canción aquí: public/music/cancion.mp3
    src: "/music/cancion.mp3",
    title: "Nuestra canción",
    subtitle: "Melodía para Kris",
  },

  photos: {
    story: {
      // Reemplaza public/images/recuerdo-comienzo.jpg con tu foto si deseas
      src: "/images/recuerdo-comienzo.jpg",
      fallbackCaption: "Donde empezó la historia",
      backNote: "Desde hace tiempo estabas ahí... solo faltaba el momento perfecto. ♡",
    },
    moments: {
      // Reemplaza public/images/recuerdo-momentos.jpg con tu foto si deseas
      src: "/images/recuerdo-momentos.jpg",
      fallbackCaption: "Pequeños momentos",
      backNote: "Cada conversación y cada risa contigo se volvió mi parte favorita del día.",
    },
    final: {
      src: "/images/detalle-final.jpg",
      alt: "Ramo botánico para Kris",
    },
  },
};
