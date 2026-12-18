import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getLinkClasses, getSolidSurfaceClasses } from '../utils/themeStyles';

const REPO_ISSUES_URL = 'https://github.com/EstebanRivera23/salon-estudio-frontend/issues';
const FECHA_DECLARACION = '17 de diciembre de 2026';

const TECLAS: Array<{ teclas: string; accion: string }> = [
  { teclas: 'Tab y Shift + Tab', accion: 'Pasar de un control al siguiente o al anterior.' },
  { teclas: 'Enter', accion: 'Abrir un enlace o activar un botón.' },
  { teclas: 'Barra espaciadora', accion: 'Encender o apagar micrófono, cámara y «Silenciar a los demás».' },
  { teclas: 'Esc', accion: 'Cerrar una ventana de confirmación sin hacer cambios.' },
];

const LIMITACIONES: Array<{ titulo: string; detalle: string }> = [
  {
    titulo: 'Sin subtítulos en la llamada',
    detalle:
      'El audio de la videollamada en vivo no tiene subtítulos (WCAG 1.2.4). Mientras tanto, el chat de la sala sirve para escribir lo importante.',
  },
  {
    titulo: 'Contenido que comparten otras personas',
    detalle:
      'Lo que alguien muestra al compartir su pantalla es una imagen de video: el lector de pantalla anuncia quién presenta, pero no puede leer lo que hay dentro.',
  },
  {
    titulo: 'Compartir pantalla en el celular',
    detalle:
      'Los navegadores de celular no permiten compartir pantalla. El botón aparece deshabilitado y explica por qué; el resto de la sala sí funciona.',
  },
];

export function AccessibilityStatementPage() {
  useDocumentTitle('Declaración de accesibilidad');
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const textoSuave = isDark ? 'text-[#cbd5e1]' : 'text-[#334155]';
  const enlace = getLinkClasses(theme);

  return (
    <article
      aria-labelledby="accesibilidad-heading"
      className={`rounded-[20px] p-6 sm:p-8 space-y-6 max-w-3xl mx-auto ${getSolidSurfaceClasses(theme)}`}
    >
      <header className="space-y-2">
        <h1 id="accesibilidad-heading" className="text-3xl font-bold text-balance">
          Declaración de accesibilidad
        </h1>
        <p className={`text-pretty ${textoSuave}`}>
          Queremos que cualquier estudiante pueda crear una sala, unirse, hablar, escribir y
          compartir su pantalla, use o no mouse, lector de pantalla o celular. Esta página dice
          qué tan accesible es Tuga hoy y cómo avisarnos si algo no funciona.
        </p>
      </header>

      <section aria-labelledby="estado-heading" className="space-y-2">
        <h2 id="estado-heading" className="text-xl font-bold">
          Estado de cumplimiento
        </h2>
        <p className={`text-pretty ${textoSuave}`}>
          Tomamos como referencia las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2,
          nivel AA. Tuga es <strong>parcialmente conforme</strong>: cumple los criterios A y AA
          que revisamos, salvo las limitaciones de la lista de abajo.
        </p>
      </section>

      <section aria-labelledby="hicimos-heading" className="space-y-2">
        <h2 id="hicimos-heading" className="text-xl font-bold">
          Lo que puedes esperar
        </h2>
        <ul className={`list-disc pl-5 space-y-1.5 ${textoSuave}`}>
          <li>Todas las tareas se pueden hacer solo con teclado, con el foco siempre visible.</li>
          <li>
            El enlace «Saltar al contenido» es lo primero que encuentras al presionar Tab en cada
            página.
          </li>
          <li>
            Los mensajes nuevos del chat, quién entra o sale de la sala, los cambios de micrófono y
            cámara y quién está presentando se anuncian sin mover el foco.
          </li>
          <li>
            Micrófono, cámara, «Silenciar a los demás» y «Compartir pantalla» dicen su nombre y si
            están encendidos o apagados.
          </li>
          <li>
            Los errores de los formularios dicen qué pasó y cómo corregirlo. Para ingresar no hay
            que resolver acertijos ni pruebas de memoria, y se puede pegar la contraseña.
          </li>
          <li>
            Textos y botones con buen contraste en modo Día y Noche, y botones de al menos 44 px en
            el celular.
          </li>
          <li>Puedes pausar el fondo animado, y la animación se detiene si tu equipo pide menos movimiento.</li>
        </ul>
      </section>

      <section aria-labelledby="teclas-heading" className="space-y-2">
        <h2 id="teclas-heading" className="text-xl font-bold">
          Teclas útiles
        </h2>
        <table className="w-full text-left text-sm border-collapse">
          <caption className="sr-only">Teclas para usar Tuga sin mouse</caption>
          <thead>
            <tr className={isDark ? 'border-b border-white/20' : 'border-b border-[#0f172a]/20'}>
              <th scope="col" className="py-2 pr-4 font-bold">
                Tecla
              </th>
              <th scope="col" className="py-2 font-bold">
                Para qué sirve
              </th>
            </tr>
          </thead>
          <tbody className={textoSuave}>
            {TECLAS.map(({ teclas, accion }) => (
              <tr
                key={teclas}
                className={isDark ? 'border-b border-white/10' : 'border-b border-[#0f172a]/10'}
              >
                <td className="py-2 pr-4 font-semibold whitespace-nowrap">{teclas}</td>
                <td className="py-2">{accion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="limitaciones-heading" className="space-y-2">
        <h2 id="limitaciones-heading" className="text-xl font-bold">
          Limitaciones conocidas
        </h2>
        <ul className={`space-y-3 ${textoSuave}`}>
          {LIMITACIONES.map(({ titulo, detalle }) => (
            <li key={titulo}>
              <strong className={isDark ? 'text-[#f8fafc]' : 'text-[#0f172a]'}>{titulo}.</strong>{' '}
              {detalle}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="como-heading" className="space-y-2">
        <h2 id="como-heading" className="text-xl font-bold">
          Cómo lo revisamos
        </h2>
        <p className={`text-pretty ${textoSuave}`}>
          El equipo recorre las tareas principales solo con teclado y con lector de pantalla
          (NVDA), revisa cada pantalla con Lighthouse y axe, y cada cambio pasa por pruebas
          automáticas de accesibilidad antes de publicarse.
        </p>
      </section>

      <section aria-labelledby="contacto-heading" className="space-y-2">
        <h2 id="contacto-heading" className="text-xl font-bold">
          ¿Encontraste una barrera?
        </h2>
        <p className={`text-pretty ${textoSuave}`}>
          Cuéntanos qué intentabas hacer, en qué pantalla y con qué navegador o lector de pantalla.
          Puedes{' '}
          <a href={REPO_ISSUES_URL} target="_blank" rel="noreferrer" className={enlace}>
            abrir un reporte en el repositorio del proyecto
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
          . También encuentras ayuda para usar Tuga en la página de{' '}
          <Link to="/ayuda" className={enlace}>
            Ayuda
          </Link>
          .
        </p>
      </section>

      <footer className={`text-sm ${textoSuave}`}>
        <p>
          Declaración preparada el {FECHA_DECLARACION} por el Equipo 6 del Proyecto Integrador,
          Universidad del Valle.
        </p>
      </footer>
    </article>
  );
}
