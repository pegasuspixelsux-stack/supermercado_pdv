// Builds src/data/sampleProducts.ts: 50 supermarket products with real EAN-13 codes and image URLs
// matched through the Open Food Facts API. Run: node scripts/build-catalog.mts
import { writeFileSync } from 'node:fs';
import { GS1_PREFIXES, generateValidEAN13, isValidEAN13 } from '../src/utils/ean13.ts';

type Seed = { category: string; q: string; fallback: string; description: string; price: number; emoji: string };
const A = 'Almacén / Despensa', B = 'Bebidas', L = 'Lácteos y Frescos', C = 'Carnicería y Fiambrería', P = 'Panadería', Z = 'Limpieza', H = 'Cuidado Personal';

const seeds: Seed[] = [
  [A,'yerba mate','Yerba Mate Tradicional 1 kg','Yerba mate de molienda tradicional, ideal para el mate de todos los días.',289,'🧉'],
  [A,'dulce de leche','Dulce de Leche 400 g','Dulce de leche cremoso, perfecto para untar, rellenar o acompañar postres.',165,'🍮'],
  [A,'aceite oliva','Aceite de Oliva Extra Virgen 500 ml','Aceite de oliva de primera prensada en frío, para ensaladas y cocina.',459,'🫒'],
  [A,'arroz','Arroz Parboiled 1 kg','Arroz parboiled de grano largo que queda suelto y firme tras la cocción.',89,'🍚'],
  [A,'fideos','Fideos Tallarines 500 g','Pasta seca de sémola de trigo duro, lista en pocos minutos.',59,'🍝'],
  [A,'cafe molido','Café Molido 250 g','Café tostado y molido de aroma intenso para cafetera de filtro o italiana.',239,'☕'],
  [A,'harina trigo','Harina de Trigo 000 1 kg','Harina de trigo común para panificados, tortas y pastas caseras.',55,'🌾'],
  [A,'azucar','Azúcar Blanca 1 kg','Azúcar blanca refinada para endulzar infusiones y preparar postres.',69,'🍬'],
  [B,'agua mineral','Agua Mineral sin Gas 2 L','Agua mineral natural sin gas, de bajo contenido de sodio.',55,'💧'],
  [B,'coca cola','Refresco Cola 2,25 L','Refresco sabor cola para compartir en la mesa familiar.',119,'🥤'],
  [B,'jugo naranja','Jugo de Naranja 1 L','Jugo de naranja listo para tomar, bien frío.',99,'🍊'],
  [B,'cerveza','Cerveza Rubia 1 L','Cerveza rubia estilo pilsen, suave y refrescante.',139,'🍺'],
  [B,'vino tinto','Vino Tinto Tannat 750 ml','Vino tinto de uva Tannat, cuerpo medio, ideal para asados.',320,'🍷'],
  [B,'agua gas','Agua Mineral con Gas 2 L','Agua mineral con gas natural, refrescante y sin calorías.',59,'🫧'],
  [B,'te','Té Negro en Saquitos x25','Té negro en saquitos, sabor clásico para cualquier hora del día.',89,'🍵'],
  [L,'leche entera','Leche Entera 1 L','Leche entera larga vida, fuente de calcio para toda la familia.',58,'🥛'],
  [L,'yogur','Yogur Natural 500 g','Yogur natural cremoso, sin agregado de azúcar.',85,'🥣'],
  [L,'mozzarella','Queso Mozzarella 500 g','Queso mozzarella de buena fundición para pizzas y tartas.',240,'🧀'],
  [L,'manteca','Manteca 200 g','Manteca de sabor suave para untar y cocinar.',139,'🧈'],
  [L,'cuartirolo','Queso Cuartirolo 500 g','Queso fresco de masa blanda y sabor suave.',230,'🧀'],
  [L,'crema leche','Crema de Leche 200 ml','Crema de leche para salsas, postres y rellenos.',99,'🥛'],
  [L,'huevos','Huevos Colorados x12','Huevos frescos seleccionados, maple de una docena.',169,'🥚'],
  [C,'jamon cocido','Jamón Cocido (100 g)','Jamón cocido de corte fino, para sándwiches y picadas.',85,'🥓'],
  [C,'salchichas','Salchichas x6','Salchichas tipo Viena, listas para pancho o guisos.',150,'🌭'],
  [C,'salame','Salame (100 g)','Salame de sabor intenso, ideal para la picada.',130,'🥩'],
  [C,'chorizo','Chorizo Parrillero x4','Chorizos frescos para la parrilla, bien condimentados.',210,'🌭'],
  [C,'hamburguesas','Hamburguesas de Carne x4','Hamburguesas de carne vacuna, listas para la plancha o parrilla.',220,'🍔'],
  [C,'paleta','Paleta Cocida (100 g)','Paleta cocida de sabor suave, en feteado fino.',65,'🥩'],
  [C,'mortadela','Mortadela (100 g)','Mortadela clásica en fetas para sándwiches.',55,'🥩'],
  [P,'pan molde','Pan de Molde 500 g','Pan de molde blanco, tierno y esponjoso.',129,'🍞'],
  [P,'galletas agua','Galletas de Agua 300 g','Galletas crocantes de agua, para acompañar quesos y fiambres.',110,'🍘'],
  [P,'tapas empanadas','Tapas de Empanadas x12','Tapas de empanadas para horno, masa fina y fácil de armar.',95,'🥟'],
  [P,'bizcochos','Bizcochos Surtidos 200 g','Bizcochos salados y crocantes para el mate.',89,'🥐'],
  [P,'tostadas','Tostadas 200 g','Tostadas de pan listas para untar.',79,'🍞'],
  [P,'galletitas','Galletitas Dulces 300 g','Galletitas dulces para la merienda.',99,'🍪'],
  [P,'alfajor','Alfajores x6','Alfajores rellenos con dulce de leche y cobertura de chocolate.',189,'🍫'],
  [Z,'detergente','Detergente Líquido 750 ml','Detergente para vajilla, desengrasa y cuida las manos.',129,'🧴'],
  [Z,'lavandina','Lavandina 1 L','Lavandina concentrada para desinfectar y blanquear.',45,'🧽'],
  [Z,'jabon polvo','Jabón en Polvo 800 g','Jabón en polvo para lavarropas, remueve manchas difíciles.',299,'🧺'],
  [Z,'papel higienico','Papel Higiénico x4','Papel higiénico de doble hoja, pack de 4 rollos.',149,'🧻'],
  [Z,'suavizante','Suavizante para Ropa 900 ml','Suavizante con fragancia duradera, ropa suave.',189,'🌸'],
  [Z,'limpiador','Limpiador Multiuso 500 ml','Limpiador líquido para pisos y superficies.',95,'✨'],
  [Z,'esponja','Esponjas de Cocina x3','Esponjas doble faz para vajilla, pack de 3.',69,'🧽'],
  [H,'shampoo','Shampoo 400 ml','Shampoo de uso diario para cabello normal.',189,'🧴'],
  [H,'acondicionador','Acondicionador 400 ml','Acondicionador que suaviza y facilita el peinado.',189,'🧴'],
  [H,'jabon','Jabón de Tocador x3','Jabón de tocador en pack de 3, limpia y perfuma suavemente.',99,'🧼'],
  [H,'pasta dental','Pasta Dental 90 g','Pasta dental con flúor para la protección diaria.',89,'🪥'],
  [H,'desodorante','Desodorante Aerosol 150 ml','Desodorante en aerosol de protección prolongada.',159,'🧴'],
  [H,'cepillo dental','Cepillo Dental','Cepillo de dientes de cerdas medias.',79,'🪥'],
  [H,'toallitas','Toallas Femeninas x8','Toallas femeninas con alas, absorbentes y cómodas.',99,'🌸'],
].map(([category,q,fallback,description,price,emoji]) => ({ category, q, fallback, description, price, emoji }) as Seed);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const used = new Set<string>();

const fold = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const STOP = new Set(['de', 'del', 'la', 'el', 'en', 'x', 'g', 'kg', 'ml', 'l', 'sin', 'con']);

async function search(q: string, country?: string) {
  const geo = country ? `&tagtype_0=countries&tag_contains_0=contains&tag_0=${country}` : '';
  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=60${geo}&fields=code,product_name,quantity,image_front_url`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(40000) });
      if (!r.ok) throw new Error(String(r.status));
      return ((await r.json()) as { products: { code: string; product_name?: string; quantity?: string; image_front_url?: string }[] }).products;
    } catch { await sleep(1500); }
  }
  return [];
}

async function lookup(q: string) {
  // Every meaningful word of the query (except sizes) must appear in the product name.
  const words = fold(q).split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w) && !/\d/.test(w));
  for (const country of [undefined, 'uruguay', 'argentina', 'brazil', 'spain']) {
    for (const p of await search(q, country)) {
      if (!p.image_front_url || !p.product_name || used.has(p.code)) continue;
      if (!GS1_PREFIXES.some((x) => p.code.startsWith(x)) || !isValidEAN13(p.code)) continue;
      const name = fold(p.product_name);
      if (!words.every((w) => name.includes(w.slice(0, Math.max(4, w.length - 1))))) continue;
      const head = await fetch(p.image_front_url, { method: 'HEAD', signal: AbortSignal.timeout(15000) }).catch(() => null);
      if (head?.ok) return p;
    }
    await sleep(400);
  }
  return null;
}

const out: unknown[] = [];
const generated: string[] = [];
let seq = 1;
for (const s of seeds) {
  const hit = await lookup(s.q);
  let sku: string, image: string | undefined;
  if (hit) {
    // Recompute the check digit from prefix + body and make sure it agrees with the source code.
    sku = generateValidEAN13(hit.code.slice(0, 3), hit.code.slice(3, 12));
    if (sku !== hit.code) throw new Error(`check digit mismatch ${hit.code} vs ${sku}`);
    image = hit.image_front_url;
    console.log('OK  ', sku, '<-', hit.product_name, '=>', s.fallback);
  } else {
    do { sku = generateValidEAN13('773', String(900000 + seq++).padStart(9, '0')); } while (used.has(sku));
    generated.push(s.fallback);
    console.log('GEN ', sku, s.fallback);
  }
  used.add(sku);
  out.push({ id: `p-${sku}`, sku, name: s.fallback, description: s.description, category: s.category, price: s.price, currency: 'UYU', image, emoji: s.emoji });
  await sleep(500);
}
console.log(`\n${out.length - generated.length} with Open Food Facts EAN + image; ${generated.length} generated EAN, no image.`);
writeFileSync('scripts/catalog.json', JSON.stringify(out, null, 1));
