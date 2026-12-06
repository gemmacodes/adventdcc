// ============================================================
//  DUNGEON CRAWLER — configuración. Edita estos valores.
// ============================================================
window.CONFIG = {
  // El nombre, la clase y los textos de la interfaz se editan en strings.js.

  // ¿Cuándo corre el calendario? El día N se desbloquea el N de diciembre de este año.
  decemberYear: 2026,

  // URL pública de Vercel: https://TU-PROYECTO.vercel.app/api/progress.
  // Las credenciales se configuran solo en Vercel; nunca en este archivo.
  sync: {
    endpoint: "https://adventdcc.vercel.app/api/progress"
  },

  // --- Notificaciones (push al móvil con ntfy.sh) -----------
  notify: {
    enabled: true,
    // 1. Instala la app gratuita "ntfy" en tu móvil.
    // 2. Suscríbete a un tema (topic) SECRETO difícil de adivinar.
    // 3. Pon aquí el MISMO tema. Las alertas llegan como notificaciones push.
    ntfyTopic: "dcc-mazmorra-c14b260691133fed",
    server: "https://ntfy.sh"
  }
};
