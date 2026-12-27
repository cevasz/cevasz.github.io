// Demos del portafolio. Sin dependencias.
'use strict';
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const elegir = (xs) => xs[Math.floor(Math.random() * xs.length)];
const pesos = (n) => '$ ' + Math.round(n).toLocaleString('es-CO');
const h = (tag, attrs = {}, ...hijos) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === 'class' ? (e.className = v) : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v);
  for (const c of hijos.flat()) e.append(c);
  return e;
};

/* ───── 01 · galería de capturas ───── */
document.querySelectorAll('[data-galeria]').forEach((fig) => {
  const img = fig.querySelector('.telefono img');
  const estado = { app: 'catedra', tema: 'oscuro', vista: 'hoy' };
  const nombres = { hoy: 'Hoy', semana: 'Semana', lista: 'la lista', detalle: 'el detalle' };
  const pinta = () => {
    img.classList.add('cambiando');
    const src = `img/${estado.app}-${estado.tema}-${estado.vista}.webp`;
    const pre = new Image();
    pre.onload = () => { img.src = src; img.alt = `Pantalla ${nombres[estado.vista]} de ${estado.app === 'catedra' ? 'Cátedra' : 'Kairós'}, tema ${estado.tema}`; img.classList.remove('cambiando'); };
    pre.src = src;
  };
  fig.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    const clave = ['app', 'tema', 'vista'].find((k) => b.dataset[k]);
    estado[clave] = b.dataset[clave];
    b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    pinta();
  }));
  // Precarga el resto para que el cambio sea inmediato.
  setTimeout(() => ['catedra', 'kairos'].forEach((a) => ['oscuro', 'claro'].forEach((t) => ['hoy', 'semana', 'lista', 'detalle'].forEach((v) => { new Image().src = `img/${a}-${t}-${v}.webp`; }))), 1500);
});

/* ───── 02 · Arrendamientos (datos ficticios) ───── */
(() => {
  const raiz = document.getElementById('arr');
  if (!raiz) return;
  const nombres = ['María', 'Luis', 'Andrea', 'Carlos', 'Yolanda', 'Jorge', 'Diana', 'Fabio', 'Rosa', 'Hernán', 'Patricia', 'Édgar', 'Gloria', 'Wilson', 'Nubia', 'Óscar'];
  const apellidos = ['Gómez', 'Pardo', 'Suárez', 'Rojas', 'Camargo', 'Niño', 'Vargas', 'Becerra', 'Soler', 'Cely', 'Avella', 'Moreno', 'Patiño', 'Chaparro'];
  const giros = ['Frutas y verduras', 'Carnes', 'Abarrotes', 'Granos', 'Comidas', 'Lácteos', 'Hierbas', 'Pescado'];
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const locales = Array.from({ length: 48 }, (_, i) => ({
    codigo: 'LOCAL ' + String(i + 1).padStart(3, '0'),
    nombre: `${elegir(nombres)} ${elegir(apellidos)} ${elegir(apellidos)}`,
    giro: elegir(giros),
    area: (azar(60, 240) / 10).toFixed(2).replace('.', ','),
    valor: azar(9, 46) * 10000 + elegir([0, 2500, 5000, 7500]),
  }));
  let numero = azar(1000, 1400);
  let mes = new Date().getMonth();
  let anio = new Date().getFullYear();
  const facturas = [];
  const facturar = (m, a, estados) => locales.map((l) => {
    const r = Math.random();
    const estado = estados ? (r < .62 ? 'pagada' : r < .8 ? 'pendiente' : r < .92 ? 'mora' : r < .98 ? 'acuerdo' : 'anulada') : 'pendiente';
    const dias = azar(3, 27);
    // El vencimiento concuerda con el estado: en mora ya pasó, pendiente aún no llega.
    const v = new Date();
    if (estados && estado === 'mora') v.setDate(v.getDate() - dias);
    else if (estados && estado === 'pendiente') v.setDate(v.getDate() + dias);
    else v.setFullYear(a, m, azar(10, 15));
    const vence = `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, '0')}-${String(v.getDate()).padStart(2, '0')}`;
    return { num: ++numero, local: l, mes: m, anio: a, valor: l.valor, estado, vence, dias, cuotas: [azar(1, 5), 6] };
  });
  facturas.push(...facturar(mes, anio, true));

  const ico = {
    inicio: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    facturas: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
    plano: '<path d="M3 5h18v14H3zM3 12h18M9 5v14M15 5v14"/>',
    recibos: '<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2.5"/>',
    acuerdos: '<path d="M4 9h13l-3-3M20 15H7l3 3"/>',
    comparacion: '<path d="M4 5h6v14H4zM14 5h6v14h-6zM6 9h2M6 13h2M16 9h2M16 13h2"/>',
    informes: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  };
  const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const senal = (f) => {
    const t = { pagada: 'Pagada', pendiente: 'Pendiente', mora: 'En mora', acuerdo: 'En acuerdo', anulada: 'Anulada' }[f.estado];
    let g;
    if (f.estado === 'pagada') g = '<circle cx="8" cy="8" r="7" fill="#1d7a3a"/><path class="chequeo" d="M4.6 8.2l2.3 2.3 4.5-4.7" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    else if (f.estado === 'pendiente') { const a = Math.min(f.dias / 30, .97) * 2 * Math.PI, x = 8 + 6 * Math.sin(a), y = 8 - 6 * Math.cos(a); g = `<circle cx="8" cy="8" r="6" fill="none" stroke="#b07a1033" stroke-width="2.4"/><path d="M8 2 A6 6 0 ${a > Math.PI ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}" fill="none" stroke="#b07a10" stroke-width="2.4" stroke-linecap="round"/>`; }
    else if (f.estado === 'mora') g = '<g class="rombo"><rect x="3.2" y="3.2" width="9.6" height="9.6" rx="1.5" transform="rotate(45 8 8)" fill="#b42323"/></g><path d="M8 5.2v3.4M8 10.6v.3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
    else if (f.estado === 'acuerdo') g = Array.from({ length: f.cuotas[1] }, (_, i) => { const a0 = i / 6 * 2 * Math.PI + .12, a1 = (i + 1) / 6 * 2 * Math.PI - .12; return `<path d="M${8 + 6 * Math.sin(a0)} ${8 - 6 * Math.cos(a0)} A6 6 0 0 1 ${8 + 6 * Math.sin(a1)} ${8 - 6 * Math.cos(a1)}" fill="none" stroke="${i < f.cuotas[0] ? '#0b6391' : '#0b639133'}" stroke-width="2.4"/>`; }).join('');
    else g = '<circle cx="8" cy="8" r="6.2" fill="none" stroke="#4a5866" stroke-width="1.6"/><path d="M3.8 12.2l8.4-8.4" stroke="#4a5866" stroke-width="1.6"/>';
    const sub = f.estado === 'mora' && f.vence ? ` · ${f.dias} días` : f.estado === 'acuerdo' ? ` · cuota ${f.cuotas[0]} de 6` : '';
    return `<span class="arr-estado e-${f.estado}"><svg viewBox="0 0 16 16" aria-hidden="true">${g}</svg>${t}${sub}</span>`;
  };

  let vista = 'facturas';
  let detalle = null;
  let filtro = '';
  let periodo = `${anio}-${mes}`;
  const menu = h('nav', { class: 'arr-menu', 'aria-label': 'Menú del módulo' },
    h('div', { class: 'arr-logo' }, h('i'), 'Arrendamientos'));
  [['inicio', 'Inicio'], ['facturas', 'Facturas'], ['plano', 'Plano de locales'], ['acuerdos', 'Acuerdos'], ['comparacion', 'Comparación']].forEach(([id, t]) => {
    const b = h('button', { onclick: () => { vista = id; detalle = null; pinta(); } });
    b.innerHTML = svg(ico[id]) + t; b.dataset.id = id; menu.append(b);
  });
  const cuerpo = h('div', { class: 'arr-cuerpo' });
  raiz.append(menu, cuerpo);

  const delPeriodo = () => facturas.filter((f) => `${f.anio}-${f.mes}` === periodo);
  const cabecera = (titulo, sub, ...extra) => { const c = h('div', { class: 'arr-cab' }, h('div', {}, h('p', {}, sub), h('h3', {}, titulo))); if (extra.length) c.append(h('div', { style: 'display:flex;gap:.5rem;flex-wrap:wrap' }, ...extra)); return c; };

  function pinta() {
    menu.querySelectorAll('button').forEach((b) => (b.dataset.id === vista ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
    cuerpo.replaceChildren();
    if (vista === 'inicio') return pintaInicio();
    if (vista === 'plano') return pintaPlano();
    if (vista === 'acuerdos') return pintaAcuerdos();
    if (vista === 'comparacion') return pintaComparacion();
    return detalle ? pintaDetalle(detalle) : pintaFacturas();
  }

  function pintaInicio() {
    cuerpo.append(cabecera('Arrendamientos', 'Cobro mensual de locales comerciales'));
    const grupos = h('div', { class: 'arr-grupos' });
    [['facturas', 'Facturas', 'Facture el mes y consulte por periodo'], ['plano', 'Plano de locales', 'Estado de cobro de cada local'], ['acuerdos', 'Acuerdos de pago', 'Reparto de una deuda en cuotas exactas'], ['comparacion', 'Comparación', 'Validación contra el sistema anterior']].forEach(([id, t, s]) => {
      const b = h('button', { onclick: () => { vista = id; pinta(); } });
      b.innerHTML = `<i>${svg(ico[id])}</i><b>${t}</b><span>${s}</span>`;
      grupos.append(b);
    });
    cuerpo.append(grupos);
  }

  function resumen(fs) {
    const tot = fs.filter((f) => f.estado !== 'anulada').reduce((s, f) => s + f.valor, 0);
    const rec = fs.filter((f) => f.estado === 'pagada').reduce((s, f) => s + f.valor, 0);
    return h('div', { class: 'arr-resumen' }, ...[['Facturado', pesos(tot)], ['Recaudado', pesos(rec)], ['Por cobrar', pesos(tot - rec)], ['En mora', ((n) => `${n} ${n === 1 ? 'local' : 'locales'}`)(fs.filter((f) => f.estado === 'mora').length)]].map(([a, b]) => h('div', {}, h('span', {}, a), h('b', {}, b))));
  }

  function pintaFacturas() {
    const fs = delPeriodo();
    const [pa, pm] = periodo.split('-').map(Number);
    const siguiente = new Date(anio, mes + 1);
    const btn = h('button', { class: 'arr-btn principal', onclick: facturarMes }, `Facturar ${MESES[siguiente.getMonth()].toLowerCase()}`);
    if (facturas.some((f) => f.mes === siguiente.getMonth() && f.anio === siguiente.getFullYear())) { btn.disabled = true; btn.title = 'Ese mes ya está facturado'; }
    cuerpo.append(h('div', { class: 'arr-barra-carga' }), cabecera('Facturas de arriendo', `${MESES[pm]} ${pa} · ${fs.length} facturas`, btn), resumen(fs));
    const sel = h('select', { onchange: (e) => { periodo = e.target.value; pinta(); } });
    [...new Set(facturas.map((f) => `${f.anio}-${f.mes}`))].forEach((p) => { const [a, m] = p.split('-').map(Number); const o = h('option', { value: p }, `${MESES[m]} ${a}`); if (p === periodo) o.selected = true; sel.append(o); });
    const buscar = h('input', { type: 'search', placeholder: 'Local, arrendatario o FAC', value: filtro, oninput: (e) => { filtro = e.target.value; llena(); } });
    const tbody = h('tbody');
    const caja = h('div', { class: 'arr-tabla-caja' }, h('table', { class: 'arr-facturas' }, h('thead', {}, h('tr', {}, h('th', {}, 'Factura'), h('th', {}, 'Local'), h('th', { class: 'ocultar-movil' }, 'Arrendatario'), h('th', { class: 'num' }, 'Valor'), h('th', {}, 'Estado'))), tbody));
    function llena() {
      const q = filtro.trim().toLowerCase();
      tbody.replaceChildren(...fs.filter((f) => !q || `fac ${f.num} ${f.local.codigo} ${f.local.nombre}`.toLowerCase().includes(q)).map((f) => {
        const tr = h('tr', { tabindex: 0, onclick: () => { detalle = f; pinta(); }, onkeydown: (e) => e.key === 'Enter' && (detalle = f, pinta()) });
        tr.innerHTML = `<td><span class="celda-p">FAC ${f.num}</span><span class="celda-s">Vence ${f.vence}</span></td><td><span class="celda-p">${f.local.codigo}</span><span class="celda-s">${f.local.giro}</span></td><td class="ocultar-movil">${f.local.nombre}</td><td class="num">${pesos(f.valor)}</td><td>${senal(f)}</td>`;
        return tr;
      }));
    }
    llena();
    cuerpo.append(h('div', { class: 'arr-tarjeta' }, h('div', { class: 'arr-filtros' }, h('label', {}, 'Periodo', sel), h('label', {}, 'Buscar', buscar)), caja));
  }

  function facturarMes() {
    const sig = new Date(anio, mes + 1);
    const barra = cuerpo.querySelector('.arr-barra-carga');
    barra.classList.add('activa');
    cuerpo.querySelector('.arr-tabla-caja').classList.add('cargando');
    setTimeout(() => {
      mes = sig.getMonth(); anio = sig.getFullYear();
      const nuevas = facturar(mes, anio, false);
      facturas.push(...nuevas);
      periodo = `${anio}-${mes}`;
      pinta();
      cuerpo.querySelector('tbody').querySelectorAll('tr').forEach((tr) => tr.classList.add('nueva'));
      const aviso = h('div', { class: 'arr-aviso', role: 'status' }, `${nuevas.length} facturas generadas`, h('button', { onclick: () => { facturas.splice(facturas.length - nuevas.length); const p = new Date(anio, mes - 1); mes = p.getMonth(); anio = p.getFullYear(); periodo = `${anio}-${mes}`; numero -= nuevas.length; pinta(); } }, 'Deshacer'));
      cuerpo.append(aviso);
      setTimeout(() => aviso.remove(), 5000);
    }, quieto ? 50 : 1300);
  }

  function pintaDetalle(f) {
    const volver = h('button', { class: 'arr-btn', onclick: () => { detalle = null; pinta(); } }, '← Volver');
    const acciones = [volver];
    if (f.estado === 'pendiente' || f.estado === 'mora') acciones.push(h('button', { class: 'arr-btn principal', onclick: () => { f.estado = 'pagada'; pinta(); } }, 'Registrar pago'));
    if (f.estado !== 'anulada' && f.estado !== 'pagada') acciones.push(h('button', { class: 'arr-btn', onclick: () => { f.estado = 'anulada'; pinta(); } }, 'Anular con nota crédito'));
    cuerpo.append(cabecera(`FAC ${f.num}`, `${f.local.codigo} · ${MESES[f.mes]} ${f.anio}`, ...acciones));
    const dl = h('dl');
    [['Arrendatario', f.local.nombre], ['Local', `${f.local.codigo} · ${f.local.giro}`], ['Área', `${f.local.area} m²`], ['Periodo', `${MESES[f.mes]} ${f.anio}`], ['Vence', f.vence], ['Estado', '']].forEach(([a, b]) => { dl.append(h('dt', {}, a)); const dd = h('dd', {}, b); if (a === 'Estado') dd.innerHTML = senal(f); dl.append(dd); });
    const talon = h('div', { class: 'arr-talon' }, h('span', { class: 'celda-s' }, 'Valor del mes'), h('b', {}, pesos(f.valor)), h('span', { class: 'celda-s' }, `Arriendo ${pesos(Math.round(f.valor * .84 / 100) * 100)} · Servicios ${pesos(f.valor - Math.round(f.valor * .84 / 100) * 100)}`));
    const det = h('div', { class: 'arr-tarjeta arr-detalle' }, dl, talon);
    if (f.estado === 'pagada' || f.estado === 'anulada') det.append(h('div', { class: `arr-sello e-${f.estado}` }, f.estado === 'pagada' ? 'Pagada' : 'Anulada'));
    cuerpo.append(det);
  }

  function pintaPlano() {
    const ultimas = new Map(facturas.filter((f) => f.mes === mes && f.anio === anio).map((f) => [f.local.codigo, f]));
    cuerpo.append(cabecera('Plano de locales', `Locales comerciales · ${MESES[mes]} ${anio}`));
    const info = h('div', { class: 'arr-info', 'aria-live': 'polite' }, 'Seleccione un local para consultar su estado.');
    const color = { pagada: 'var(--a-ok)', pendiente: 'var(--a-pend)', mora: 'var(--a-mora)', acuerdo: 'var(--a-acuerdo)', anulada: '#4a5866' };
    const fila = (desde, clase) => h('div', { class: `arr-fila-locales ${clase}` }, ...locales.slice(desde, desde + 12).map((l, i) => {
      const f = ultimas.get(l.codigo);
      const b = h('button', { class: `arr-local ${f.estado === 'mora' ? 'mora' : ''}`, 'aria-label': `${l.codigo}, ${f.estado}`, onclick: () => { info.innerHTML = `<b style="color:var(--a-primario)">${l.codigo}</b> · ${l.nombre} · ${l.giro} · ${pesos(l.valor)} — ${senal(f)}`; } }, h('span', {}, l.codigo.slice(-3)));
      b.style.setProperty('--c', color[f.estado]);
      const lleno = f.estado === 'pagada' || f.estado === 'mora' ? 100 : f.estado === 'pendiente' ? Math.round(f.dias / 30 * 100) : f.estado === 'acuerdo' ? Math.round(f.cuotas[0] / 6 * 100) : 0;
      setTimeout(() => b.style.setProperty('--lleno', lleno + '%'), quieto ? 0 : 60 + (desde + i) * 22);
      return b;
    }));
    const ley = h('div', { class: 'arr-leyenda' });
    ley.innerHTML = ['pagada', 'pendiente', 'mora', 'acuerdo'].map((e) => senal({ estado: e, dias: 18, cuotas: [3, 6] })).join('');
    cuerpo.append(h('div', { class: 'arr-tarjeta' }, h('div', { class: 'arr-plano' }, fila(0, 'arriba'), h('div', { class: 'arr-pasillo' }, 'Pasillo A'), fila(12, 'abajo'), h('div', { style: 'height:.6rem' }), fila(24, 'arriba'), h('div', { class: 'arr-pasillo' }, 'Pasillo B'), fila(36, 'abajo')), ley, info));
  }

  const centena = (x) => Math.round(x / 100) * 100;
  // Reparte una deuda en cuotas de centenas; la última cuota y el último concepto absorben el redondeo.
  function repartir(conceptos, n) {
    const total = conceptos.reduce((a, c) => a + c.valor, 0);
    const base = centena(total / n);
    const resto = conceptos.map((c) => c.valor);
    return Array.from({ length: n }, (_, i) => {
      const cuota = i === n - 1 ? resto.reduce((a, b) => a + b, 0) : base;
      const partes = conceptos.map((c, k) => (i === n - 1 ? resto[k] : k < conceptos.length - 1 ? centena(c.valor / n) : 0));
      if (i < n - 1) partes[partes.length - 1] = cuota - partes.reduce((a, b) => a + b, 0);
      partes.forEach((p, k) => (resto[k] -= p));
      return { cuota, partes };
    });
  }

  const deuda = [{ nombre: 'Arriendo', valor: azar(90, 180) * 10000 + 3700 }, { nombre: 'Servicios', valor: azar(12, 40) * 10000 + 1900 }, { nombre: 'Intereses', valor: azar(5, 15) * 10000 + 800 }];
  let cuotas = 7;
  function pintaAcuerdos() {
    const total = deuda.reduce((a, c) => a + c.valor, 0);
    const plan = repartir(deuda, cuotas);
    const suma = plan.reduce((a, p) => a + p.cuota, 0);
    const sel = h('select', { onchange: (e) => { cuotas = Number(e.target.value); pinta(); } }, ...[3, 6, 7, 9, 12].map((n) => { const o = h('option', { value: n }, `${n} cuotas`); if (n === cuotas) o.selected = true; return o; }));
    cuerpo.append(cabecera('Acuerdo de pago', `Deuda de ${pesos(total)} en ${cuotas} cuotas`),
      h('div', { class: 'arr-tarjeta' }, h('div', { class: 'arr-filtros' }, h('label', {}, 'Plazo', sel)),
        h('div', { class: 'arr-tabla-caja' }, h('table', {},
          h('thead', {}, h('tr', {}, h('th', {}, 'Cuota'), ...deuda.map((c) => h('th', { class: 'num ocultar-movil' }, c.nombre)), h('th', { class: 'num' }, 'Valor'))),
          h('tbody', {}, ...plan.map((p, i) => h('tr', {}, h('td', {}, `${i + 1} de ${cuotas}`), ...p.partes.map((x) => h('td', { class: 'num ocultar-movil' }, pesos(x))), h('td', { class: 'num' }, pesos(p.cuota))))))),
        h('p', { class: `arr-veredicto ${suma === total ? 'ok' : 'mal'}`, role: 'status' }, `Suma de cuotas: ${pesos(suma)}. ${suma === total ? 'Coincide con la deuda.' : 'No coincide con la deuda.'}`)));
  }

  // Comparación: el sistema anterior redondea cada componente; redondear solo el total da otro valor.
  const porComponente = (m) => centena(m.area * m.tarifa) + centena(m.area * m.tarifa * .19);
  const porTotal = (m) => centena(m.area * m.tarifa * 1.19);
  let muestra;
  do muestra = locales.slice(0, 12).map((l) => ({ codigo: l.codigo, area: azar(60, 240) / 10, tarifa: azar(9000, 19000) }));
  while (muestra.filter((m) => porComponente(m) !== porTotal(m)).length < 3);
  let regla = 'total';
  function pintaComparacion() {
    const filas = muestra.map((m) => ({ ...m, a: porComponente(m), b: regla === 'componente' ? porComponente(m) : porTotal(m) }));
    const mal = filas.filter((f) => f.a !== f.b).length;
    const sel = h('select', { onchange: (e) => { regla = e.target.value; pinta(); } }, ...[['total', 'Redondear solo el total'], ['componente', 'Redondear base e impuesto por separado']].map(([v, t]) => { const o = h('option', { value: v }, t); if (v === regla) o.selected = true; return o; }));
    cuerpo.append(cabecera('Comparación de resultados', 'Mismo periodo calculado en ambos sistemas'),
      h('div', { class: 'arr-tarjeta' }, h('div', { class: 'arr-filtros' }, h('label', {}, 'Regla del sistema nuevo', sel)),
        h('p', { class: `arr-veredicto ${mal ? 'mal' : 'ok'}`, role: 'status' }, mal ? `${mal} de ${filas.length} facturas difieren. La regla de redondeo no es la del sistema anterior.` : `Las ${filas.length} facturas coinciden. La regla es equivalente.`),
        h('div', { class: 'arr-tabla-caja' }, h('table', {},
          h('thead', {}, h('tr', {}, h('th', {}, 'Local'), h('th', { class: 'num' }, 'Anterior'), h('th', { class: 'num' }, 'Nuevo'), h('th', { class: 'num' }, 'Diferencia'))),
          h('tbody', {}, ...filas.map((f) => h('tr', { class: f.a === f.b ? '' : 'difiere' }, h('td', {}, f.codigo), h('td', { class: 'num' }, pesos(f.a)), h('td', { class: 'num' }, pesos(f.b)), h('td', { class: 'num' }, f.a === f.b ? '0' : `${f.b > f.a ? '+' : '−'} ${pesos(Math.abs(f.b - f.a))}`))))))));
  }

  pinta();
})();

/* ───── 03 · Kivo ───── */
(() => {
  const tel = document.getElementById('kivo-demo');
  if (!tel) return;
  const ejemplos = [
    { app: 'Nequi', txt: 'Pagaste $ 45.000 en Drogueria La Rebaja', tipo: 'egr', cat: 'Salud', regla: 'nequi.pago' },
    { app: 'Bancolombia', txt: 'Recibiste una transferencia por $ 350.000 de ANDREA GOMEZ en tu cuenta **1234', tipo: 'ing', cat: 'Transferencia', regla: 'bancolombia.transferencia_recibida' },
    { app: 'Daviplata', txt: 'Enviaste $ 30.000 a 3112233445', tipo: 'egr', cat: 'Transferencia', regla: 'daviplata.envio' },
    { app: 'Nu', txt: 'Compraste $ 62.900 en RAPPI RESTAURANTES', tipo: 'egr', cat: 'Comida', regla: 'nu.compra' },
    { app: 'Lulo Bank', txt: 'Recibiste $ 1.200.000 de NOMINA EMPRESA SAS', tipo: 'ing', cat: 'Salario', regla: 'lulo.ingreso' },
  ];
  const RE = /\$\s?([\d.]+)(?:\s(?:en|de|a)\s([^*]+?))?(?:\s+en tu cuenta.*)?$/;
  let balance = 1845000;
  let i = 0;
  const pantalla = h('div', { class: 'k-pantalla' });
  const bal = h('b', {}, pesos(balance));
  const lista = h('div', { class: 'k-lista', 'aria-live': 'polite' });
  const notif = h('div', { class: 'k-notif', 'aria-hidden': 'true' });
  pantalla.append(
    h('div', { class: 'k-estado' }, h('span', {}, '9:41'), h('span', {}, '5G ▮▮▮')),
    h('div', { class: 'k-cab' }, h('h4', {}, 'Kivo'), h('p', {}, 'Tu dinero, en orden')),
    h('div', { class: 'k-balance' }, h('span', {}, 'Balance neto'), bal, h('small', {}, 'Movimientos confirmados del mes')),
    h('div', { class: 'k-seccion' }, 'Movimientos'),
    lista, notif);
  tel.append(pantalla);
  const fila = (e, monto, quien, revision) => {
    const el = h('div', { class: 'k-mov' + (revision ? ' k-revision' : '') },
      h('i', { style: `background:${e.tipo === 'ing' ? '#6b7d4f' : '#9c4a3c'}` }, e.app[0]),
      h('div', {}, h('div', { class: 't' }, quien || e.cat), h('div', { class: 's' }, `${e.app} · ${e.cat}${revision ? ' · por confirmar' : ''}`)),
      h('div', { class: 'v ' + (e.tipo === 'ing' ? 'k-ing' : 'k-egr') }, (e.tipo === 'ing' ? '+' : '−') + pesos(monto)));
    return el;
  };
  [{ app: 'Nequi', tipo: 'egr', cat: 'Transporte' }, { app: 'Bancolombia', tipo: 'egr', cat: 'Mercado' }].forEach((e, k) => lista.append(fila(e, [8400, 126300][k], ['Recarga TuLlave', 'Supermercado'][k])));
  const btn = document.getElementById('kivo-simular');
  btn.addEventListener('click', () => {
    btn.disabled = true;
    const e = ejemplos[i++ % ejemplos.length];
    const m = e.txt.match(RE);
    const monto = Number(m[1].replace(/\./g, ''));
    const quien = (m[2] || '').trim();
    let marcado = e.txt.replace(m[1], `<mark>${m[1]}</mark>`);
    if (quien) marcado = marcado.replace(quien, `<mark>${quien}</mark>`);
    notif.innerHTML = `<div class="app">${e.app} · ahora</div><div>${e.txt}</div><div class="regla">regla ${e.regla} → monto ${pesos(monto)}${quien ? `, contraparte «${quien}»` : ''}</div>`;
    notif.classList.add('visible');
    setTimeout(() => { notif.children[1].innerHTML = marcado; notif.querySelector('.regla').classList.add('visible'); }, quieto ? 0 : 900);
    setTimeout(() => {
      notif.classList.remove('visible');
      const prop = fila(e, monto, quien, true);
      const acc = h('div', { class: 'acciones-k' },
        h('button', { class: 'k-ok', onclick: () => { balance += e.tipo === 'ing' ? monto : -monto; bal.textContent = pesos(balance); prop.replaceWith(fila(e, monto, quien)); btn.disabled = false; } }, 'Confirmar'),
        h('button', { class: 'k-no', onclick: () => { prop.remove(); btn.disabled = false; } }, 'Descartar'));
      prop.append(acc);
      lista.prepend(prop);
      while (lista.children.length > 5) lista.lastChild.remove();
      prop.querySelector('.k-ok').focus({ preventScroll: true });
    }, quieto ? 600 : 3000);
  });
})();

/* ───── 04 · colonia (run and tumble) ───── */
(() => {
  const cv = document.getElementById('colonia');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  let fuente = { x: W * .75, y: H * .35 };
  const glucosa = (x, y) => Math.exp(-((x - fuente.x) ** 2 + (y - fuente.y) ** 2) / (2 * 120 ** 2));
  const bacterias = Array.from({ length: 90 }, () => ({ x: Math.random() * W * .4 + 10, y: Math.random() * H, a: Math.random() * 6.28, c: 0, gira: 0 }));
  const lectura = document.getElementById('colonia-glucosa');
  let corriendo = !quieto;
  let pausado = quieto; // lo decide el usuario; salir de la vista no lo cambia
  let marco = 0;
  const pausa = document.getElementById('colonia-pausa');
  pausa.textContent = corriendo ? 'Pausar' : 'Reproducir';
  pausa.addEventListener('click', () => { corriendo = !corriendo; pausado = !corriendo; pausa.textContent = corriendo ? 'Pausar' : 'Reproducir'; if (corriendo) requestAnimationFrame(paso); });
  cv.addEventListener('pointerdown', (e) => { const r = cv.getBoundingClientRect(); fuente = { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; if (!corriendo) dibuja(); });
  function dibuja() {
    const g = ctx.createRadialGradient(fuente.x, fuente.y, 0, fuente.x, fuente.y, 260);
    g.addColorStop(0, '#c68a3d55'); g.addColorStop(1, '#c68a3d00');
    ctx.fillStyle = '#0f1512d0'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    let suma = 0;
    for (const b of bacterias) {
      suma += glucosa(b.x, b.y);
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a);
      ctx.fillStyle = b.gira ? '#e8c9a0' : '#a9b98a';
      ctx.beginPath(); ctx.ellipse(0, 0, 6, 2.6, 0, 0, 6.28); ctx.fill();
      ctx.strokeStyle = '#a9b98a66'; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-10, Math.sin(marco * .4 + b.x) * 3, -14, 0); ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = '#efddbb'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(fuente.x, fuente.y, 8, 0, 6.28); ctx.stroke(); ctx.lineWidth = 1;
    lectura.textContent = (suma / bacterias.length).toFixed(2).replace('.', ',');
  }
  function paso() {
    if (!corriendo) return;
    marco++;
    for (const b of bacterias) {
      const c = glucosa(b.x, b.y);
      // Si la concentración sube, gira menos: el sesgo que produce la quimiotaxis.
      const pGiro = c > b.c ? .02 : .2;
      b.c = c;
      if (b.gira > 0) { b.gira--; b.a += (Math.random() - .5) * 1.4; continue; }
      if (Math.random() < pGiro) { b.gira = 4; continue; }
      b.x += Math.cos(b.a) * 2.6; b.y += Math.sin(b.a) * 2.6;
      if (b.x < 0 || b.x > W) { b.a = Math.PI - b.a; b.x = Math.max(0, Math.min(W, b.x)); }
      if (b.y < 0 || b.y > H) { b.a = -b.a; b.y = Math.max(0, Math.min(H, b.y)); }
    }
    dibuja();
    requestAnimationFrame(paso);
  }
  ctx.fillStyle = '#0f1512'; ctx.fillRect(0, 0, W, H);
  dibuja();
  // Solo anima cuando se ve.
  new IntersectionObserver(([e]) => { if (!pausado) { const antes = corriendo; corriendo = e.isIntersecting; if (corriendo && !antes) requestAnimationFrame(paso); } }).observe(cv);
})();
