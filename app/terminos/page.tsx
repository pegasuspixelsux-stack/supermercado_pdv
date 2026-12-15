import type { Metadata } from 'next';
import LegalPage from '@/src/components/store/LegalPage';
import { STORE } from '@/src/lib/storeConfig';

export const metadata: Metadata = { title: `Términos de uso | ${STORE.name}` };

export default function Page() {
  return (
    <LegalPage title="Términos de uso" updated="15 de diciembre de 2026">
      <p>Al usar el sitio de {STORE.name} aceptás estos términos. Si no estás de acuerdo, te pedimos que no lo utilices.</p>
      <h2>Pedidos</h2>
      <p>Los pedidos armados en la web se envían por WhatsApp y quedan sujetos a la confirmación de disponibilidad por parte de {STORE.name}. El pedido se considera aceptado cuando te confirmamos el total final y la entrega.</p>
      <h2>Precios y disponibilidad</h2>
      <p>Los precios se muestran en pesos uruguayos e incluyen impuestos, salvo indicación en contrario. Pueden cambiar sin previo aviso y la disponibilidad de los productos puede variar. Las imágenes son ilustrativas.</p>
      <h2>Entrega y pago</h2>
      <p>La zona, los horarios, el costo de envío y los medios de pago se informan y acuerdan al confirmar cada pedido.</p>
      <h2>Cambios y devoluciones</h2>
      <p>Si un producto llega en mal estado o distinto del pedido, avisanos el mismo día por WhatsApp para gestionar el cambio o la devolución del importe.</p>
      <h2>Uso del sitio</h2>
      <p>No está permitido usar el sitio de forma ilícita, interferir con su funcionamiento ni copiar su contenido con fines comerciales sin autorización.</p>
      <h2>Responsabilidad</h2>
      <p>Hacemos lo posible por mantener la información actualizada, pero no garantizamos que el sitio esté libre de errores o disponible de forma ininterrumpida.</p>
      <h2>Ley aplicable</h2>
      <p>Estos términos se rigen por las leyes de la República Oriental del Uruguay, incluida la normativa de defensa del consumidor.</p>
    </LegalPage>
  );
}
