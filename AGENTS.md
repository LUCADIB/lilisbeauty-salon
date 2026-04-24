AGENTS.md - Protocolo de Desarrollo: Landing Page Moderna
Este documento establece las reglas estrictas para el desarrollo y modificación de la interfaz de usuario y lógica de la landing page. El objetivo es mantener una estética de alto nivel, rendimiento óptimo y estabilidad total del sistema.

1. Estándares de Diseño y Estética
Estética: Se debe seguir un diseño moderno, minimalista y profesional. Uso de espacios en blanco (whitespace) generosos para mejorar la legibilidad.

Consistencia: Utilizar exclusivamente la paleta de colores, tipografías y radios de borde definidos en la configuración de Tailwind CSS.

Componentes: Priorizar el uso de componentes reutilizables. Cada nuevo elemento debe ser responsivo (Mobile First) y visualmente coherente con los elementos ya existentes.

Interactividad: Implementar micro-interacciones suaves (hovers, transiciones de estado) que mejoren la experiencia sin sobrecargar el DOM.

2. Reglas de Implementación Técnica
Framework: Next.js (App Router). Uso de Server Components por defecto y Client Components solo cuando la interactividad lo requiera.

Estilizado: Tailwind CSS de forma estricta. Evitar el uso de CSS purista o estilos en línea innecesarios.

Cero Errores: No se permiten entregas con errores de linting, tipos de TypeScript incorrectos o advertencias en la consola. Todo código debe ser validado antes de finalizar la tarea.

Despliegue: Optimización total para Vercel (Edge Runtime donde sea posible, optimización de imágenes con next/image).

3. Integridad del Código (Regla de Oro)
Alcance Estricto: Tocar únicamente los archivos y secciones de código solicitados explícitamente.

Preservación: Está prohibido modificar o eliminar funciones, componentes o configuraciones que ya estén funcionando y que no formen parte de la solicitud actual.

Refactorización: No refactorizar código existente a menos que sea estrictamente necesario para la tarea solicitada y no rompa la lógica actual.

4. Checklist de Entrega
Antes de marcar una tarea como completada, el agente debe verificar:

[ ] ¿El diseño se ve bien en móviles, tablets y escritorio?

[ ] ¿Se han mantenido intactas las rutas y funcionalidades previas?

[ ] ¿El código pasa el chequeo de tipos de TypeScript?

[ ] ¿La estética es coherente con el estilo "Modern Landing" definido?