import type { Metadata } from 'next';
import LegalPage from '@/src/components/store/LegalPage';
import { STORE } from '@/src/lib/storeConfig';

export const metadata: Metadata = { title: `Política de cookies | ${STORE.name}` };

export default function Page() {
  return (
    <LegalPage title="Política de cookies" updated="15 de diciembre de 2026">
      <p>Esta página explica qué almacenamiento usa el sitio de {STORE.name} en tu dispositivo.</p>
      <h2>Qué usamos</h2>
      <ul>
        <li><strong>Carrito (almacenamiento local):</strong> guarda los productos que agregaste para que no se pierdan al recargar la página.</li>
        <li><strong>Preferencia de vista:</strong> recuerda si elegiste ver los productos en 1 columna, 2 columnas o lista.</li>
      </ul>
      <p>Ambos son estrictamente necesarios para el funcionamiento y la comodidad de la tienda, se guardan solo en tu navegador y no se envían a ningún servidor.</p>
      <h2>Lo que no usamos</h2>
      <p>La tienda no utiliza cookies de publicidad, de seguimiento ni de analítica de terceros. Si en el futuro se incorporan, actualizaremos esta política y te pediremos tu consentimiento antes de activarlas.</p>
      <h2>Cómo borrarlos</h2>
      <p>Podés eliminar estos datos desde la configuración de tu navegador (borrar datos del sitio). Si lo hacés, se vaciará tu carrito y se restablecerá la vista por defecto.</p>
      <h2>Contacto</h2>
      <p>Por consultas sobre esta política escribinos por WhatsApp{STORE.email ? ` o a ${STORE.email}` : ''}.</p>
    </LegalPage>
  );
}
