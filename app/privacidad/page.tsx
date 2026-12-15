import type { Metadata } from 'next';
import LegalPage from '@/src/components/store/LegalPage';
import { STORE } from '@/src/lib/storeConfig';

export const metadata: Metadata = { title: `Política de privacidad | ${STORE.name}` };

export default function Page() {
  return (
    <LegalPage title="Política de privacidad" updated="15 de diciembre de 2026">
      <p>En {STORE.name} cuidamos tus datos personales. Esta política explica qué información recibimos, para qué la usamos y qué derechos tenés.</p>
      <h2>Qué datos recopilamos</h2>
      <ul>
        <li>Los que nos das al hacer un pedido o consulta: nombre, teléfono/WhatsApp y el contenido de tu mensaje o carrito.</li>
        <li>Datos técnicos mínimos del navegador necesarios para que la tienda funcione.</li>
      </ul>
      <h2>Para qué los usamos</h2>
      <p>Para preparar y entregar tus pedidos, responder consultas, coordinar entregas y cumplir obligaciones legales. No vendemos tus datos ni los usamos para perfiles publicitarios.</p>
      <h2>Pedidos por WhatsApp</h2>
      <p>Cuando enviás un pedido o un formulario, se abre WhatsApp con tu mensaje ya redactado. El envío lo realizás vos desde WhatsApp y queda sujeto también a las políticas de ese servicio. Esta tienda no envía tus datos a ningún servidor propio al usar el formulario de contacto.</p>
      <h2>Con quién los compartimos</h2>
      <p>Solo con proveedores necesarios para operar (por ejemplo, reparto o medios de pago) y cuando la ley lo exige.</p>
      <h2>Conservación</h2>
      <p>Guardamos los datos el tiempo necesario para cumplir las finalidades indicadas y las obligaciones legales y contables aplicables.</p>
      <h2>Tus derechos</h2>
      <p>Podés solicitar acceso, rectificación, actualización o supresión de tus datos personales, de acuerdo con la normativa de protección de datos personales aplicable en Uruguay (Ley N.º 18.331). Para ejercer estos derechos escribinos por WhatsApp{STORE.email ? ` o a ${STORE.email}` : ''}.</p>
      <h2>Cambios</h2>
      <p>Podemos actualizar esta política. La fecha de la última actualización figura al comienzo de esta página.</p>
    </LegalPage>
  );
}
