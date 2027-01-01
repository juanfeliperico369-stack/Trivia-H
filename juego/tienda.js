/* HILVANA · Colección, tienda y ajustes (2.0). El juego nunca cobra: pide a la tienda del celular y recibe lo entregado. */
(function () {
  'use strict';
  const { T, C, S, K, ACC, AJ, $, esc, ver, capa, aviso, nombre, barra, btn } = window.HV, U = window.Solo, G = window.HilvanaConfig, ID = window.Idiomas;
  const TIPOS = Object.keys(C.TIPOS); let tab = 'hilo';
  const objetos = t => [{ tipo: t, id: C.TIPOS[t].base, clave: t + ':' + C.TIPOS[t].base, nivel: 0 }].concat(C.CAMINO.filter(o => o.tipo === t));
  const nom = o => o.tipo === 'retrato' && o.id === 'aguja' ? T('La aguja') : U.nombreObj(o);
  const cuantos = () => C.CAMINO.filter(o => C.tiene(o.tipo, o.id)).length;

  function coleccion() {
    ver('<div class="pag">' + barra(T('Colección'), cuantos() + '/100') + '<div class="prueba"><div class="carta-r">' + K.reverso(C.puesto('reverso')) + '</div>' + window.HV.carta(0, { hilos: true, extra: 'med' }) + '<figure class="marco">' + K.vineta(1, 38, 3, 200, 150) + '</figure></div>' +
      '<nav class="tabs">' + TIPOS.map(t => '<button data-a="tab" data-v="' + t + '"' + (t === tab ? ' class="on" aria-current="true"' : '') + '>' + esc(T(C.TIPOS[t].n)) + '</button>').join('') + '</nav><div class="rejilla">' +
      objetos(tab).map(o => { const ok = C.tiene(o.tipo, o.id), on = C.puesto(o.tipo) === o.id; return '<button class="obj' + (ok ? '' : ' cerrado') + (on ? ' on' : '') + '" data-a="obj" data-v="' + o.clave + '"' + (on ? ' aria-pressed="true"' : '') + '>' + U.muestra(o) + '<b>' + esc(nom(o)) + '</b><small>' + esc(on ? T('Puesto') : ok ? T('Usar') : T('Nivel {0}', o.nivel)) + '</small></button>'; }).join('') + '</div></div>', U.clase('', U.tomoHoy()), U.inicio);
  }
  ACC.coleccion = coleccion; ACC.tab = b => { tab = b.dataset.v; S.fx('pasa'); coleccion(); };
  ACC.obj = b => {
    const [t, id] = b.dataset.v.split(':'); if (C.equipar(t, id)) { window.HV.vestir(); S.fx('cose', 1); if (t === 'golpe') K.golpe('ZAS!', id, 2); const y = scrollY; coleccion(); scrollTo(0, y); return; }
    const o = C.POR[b.dataset.v], tp = C.TIPOS[t], falta = tp.ca - C.P.carretes; S.fx('toca');
    capa(U.muestra(o) + '<h2>' + esc(nom(o)) + '</h2><p>' + esc(T('Se gana en el nivel {0} de la campaña.', o.nivel)) + '</p>' + (falta <= 0 ? btn('cambia', esc(T('Cambiar por {0} carretes', tp.ca)), 'ocre', o.clave) : '<p class="nota">' + esc(T('O por {0} carretes. Te faltan {1}.', tp.ca, falta)) + '</p>') + (C.cobra() ? btn('compra', esc(T('Comprar')) + ' · ' + tp.usd + ' USD', '', 'item_' + o.nivel) : '') + btn('cerrar', esc(T('Volver')), 'sec'));
  };
  ACC.cambia = b => { if (C.cambiar(b.dataset.v)) { const [t, id] = b.dataset.v.split(':'); C.equipar(t, id); window.HV.vestir(); S.fx('logro'); coleccion(); aviso(T('Ya es tuyo')); } };
  // La tienda del celular muestra su propio precio y su confirmación; aquí solo se pide
  ACC.compra = b => { const p = C.puente(); if (!C.cobra()) return aviso(T('Las compras se abren cuando el juego esté en la tienda')); try { p.comprar(String(b.dataset.v)); } catch (e) { aviso(T('No se pudo abrir la compra')); } };
  ACC.restaura = () => { const p = C.puente(); if (p && p.restaurar) { p.restaurar(); aviso(T('Buscando tus compras')); } else aviso(T('Las compras se abren cuando el juego esté en la tienda')); };
  window.HilvanaTienda.alEntregar = sku => { window.HV.vestir(); S.fx('logro'); aviso(/^donar/.test(sku) ? T('Gracias. De verdad.') : T('Ya es tuyo')); if ($('.tienda-p')) tienda(); else if ($('.rejilla')) coleccion(); };

  function tienda() {
    const web = G.canal === 'web', pago = C.esPago(), lista = Object.entries(G.tiendas);
    ver('<div class="pag tienda-p">' + barra(T('Tienda'), U.carretes()) + K.vineta(1, 38, 6, 360, 180) +
      (web ? '<section class="marco of"><h3>' + esc(T('Aquí todo es gratis')) + '</h3><p>' + esc(C.todo() ? T('En la página oficial y en sus descargas el juego es gratis y completo. Tienes todo abierto.') : T('Cada nivel de la campaña te da un objeto. Si prefieres no esperar, abre todo de una vez: no cuesta nada.')) + '</p>' + (C.todo() ? '' : btn('abreTodo', esc(T('Abrir todo gratis')), '')) + btn('abrir', esc(T('Descargar para Windows, Mac o Linux')), 'hilo', G.descargas) + '</section>' :
        pago || C.P.completo ? '<section class="marco of"><h3>' + esc(T('Tienes el juego completo')) + '</h3><p>' + esc(T('Todo abierto, sin anuncios, para siempre. Gracias.')) + '</p></section>' :
          '<section class="marco of"><h3>' + esc(T('Todo abierto')) + ' · ' + esc(G.precio) + '</h3><p>' + esc(T('Los cien objetos, los diez tomos y sin anuncios. Se paga una sola vez.')) + '</p>' + btn('compra', esc(T('Abrir todo')) + ' · ' + esc(G.precio), 'hilo', 'completo') + btn('restaura', esc(T('Ya lo compré')), 'sec') + '</section><section class="marco of"><h3>' + esc(T('O gánalo jugando')) + '</h3><p>' + esc(T('Cada nivel de la campaña da un objeto. Al terminarla lo tienes todo sin pagar nada.')) + '</p>' + btn('coleccion', esc(T('Ver la colección')), '') + '</section>') +
      (pago ? '' : G.canal !== 'web' ? '<section class="marco of"><h3>' + esc(T('Donar')) + '</h3><p>' + esc(T('Es opcional y no cambia el juego.')) + '</p><div class="cuatro-b">' + [1, 3, 5, 10].map(n => btn('compra', n + ' USD', 'chico', 'donar_' + n)).join('') + '</div></section>' :
        G.donar ? '<section class="marco of"><h3>' + esc(T('Donar')) + '</h3><p>' + esc(T('Es opcional y no cambia el juego.')) + '</p>' + btn('abrir', esc(T('Donar')), 'ocre', G.donar) + '</section>' : '') +
      (web ? '<section class="marco of"><h3>' + esc(T('Dónde más jugar')) + '</h3><p>' + esc(T('Comprarlo en una tienda cuesta {0} y es la mejor forma de apoyarnos.', G.precio)) + '</p><ul class="tds">' + lista.map(x => '<li><b>' + esc(x[0]) + '</b>' + (x[1] ? btn('abrir', esc(T('Abrir')), 'chico', x[1]) : '<small>' + esc(T('Pronto')) + '</small>') + '</li>').join('') + '</ul></section>' : '') + (G.comunidad ? btn('abrir', esc(T('Entrar a la comunidad')), '', G.comunidad) : '') + '</div>', U.clase('', U.tomoHoy()), U.inicio);
  }
  ACC.tienda = tienda;

  // ---------- ajustes ----------
  const SI = [['musica', 'Música'], ['efectos', 'Efectos de sonido'], ['vibra', 'Vibración'], ['calma', 'Menos movimiento'], ['grande', 'Letra grande'], ['contraste', 'Alto contraste'], ['luz', 'Luz y relieve en los dibujos'], ['zurda', 'Botones para mano izquierda']];
  function ajustes() {
    ver('<div class="pag">' + barra(T('Ajustes'), '') + '<label class="campo" for="idi">' + esc(T('Idioma')) + '</label><select id="idi">' + ID.LISTA.map(x => '<option value="' + x[0] + '"' + (x[0] === ID.id ? ' selected' : '') + ' lang="' + x[0] + '">' + x[1] + '</option>').join('') + '</select>' +
      '<div class="llaves">' + SI.map(x => '<button role="switch" aria-checked="' + AJ[x[0]] + '" data-a="llave" data-v="' + x[0] + '"><span>' + esc(T(x[1])) + '</span><i></i></button>').join('') + '</div>' +
      (G.canal === 'web' && !C.todo() ? '<h3>' + esc(T('Aquí todo es gratis')) + '</h3><p class="nota">' + esc(T('Cada nivel de la campaña te da un objeto. Si prefieres no esperar, abre todo de una vez: no cuesta nada.')) + '</p>' + btn('abreTodo', esc(T('Abrir todo gratis')), '') : '') +
      '<h3>' + esc(T('Tu partida es tuya')) + '</h3><p class="nota">' + esc(T('Se guarda solo en este dispositivo. Copia este texto para llevarla a otro.')) + '</p><textarea id="copia" rows="4" spellcheck="false" aria-label="' + esc(T('Copia de la partida')) + '"></textarea><div class="dos">' + btn('saca', esc(T('Sacar copia')), '') + btn('mete', esc(T('Cargar copia')), '') + '</div>' + btn('borra', esc(T('Borrar mi partida')), 'sec') +
      '<p class="creditos">' + esc(T('Un juego de OneZero por Infinite Tree')) + ' · v' + window.HV.VERSION + '</p></div>', U.clase('', U.tomoHoy()), U.inicio);
    $('#idi').addEventListener('change', e => { window.HV.ajustar('idioma', e.target.value); ajustes(); });
  }
  ACC.abreTodo = () => { if (G.canal !== 'web') return; C.abrirTodo(1); S.fx('logro'); aviso(T('Todo quedó abierto')); $('#idi') ? ajustes() : tienda(); };
  ACC.ajustes = ajustes; ACC.llave = b => { const k = b.dataset.v; window.HV.ajustar(k, !AJ[k]); b.setAttribute('aria-checked', AJ[k]); S.fx('toca'); };
  ACC.saca = () => { const a = $('#copia'); a.value = 'HILVANA2:' + btoa(JSON.stringify(Object.assign({}, C.P, { completo: '' }))); a.select(); try { navigator.clipboard.writeText(a.value).then(() => aviso(T('Texto copiado')), () => {}); } catch (e) {} };
  ACC.mete = () => {
    let x = null; try { const s = $('#copia').value.trim(); if (s.indexOf('HILVANA2:') === 0 && s.length < 60000) x = JSON.parse(atob(s.slice(9))); } catch (e) {} if (!x) return aviso(T('Ese texto no es una partida'));
    x.completo = ''; const o = C.sanear(x), antes = C.P; o.completo = antes.completo; o.donante = antes.donante; poner(o); aviso(T('Partida cargada')); U.inicio();
  };
  const poner = o => { C.cargar(o, window.HV.guardarP); C.guardar(); window.HV.vestir(); };
  ACC.borra = () => capa('<h2>' + esc(T('¿Borrar tu partida?')) + '</h2><p>' + esc(T('Se pierden los niveles, los objetos y el libro. Lo comprado se recupera en la tienda.')) + '</p>' + btn('cerrar', esc(T('No borrar')), 'hilo') + btn('borraSi', esc(T('Borrar todo')), 'sec'));
  ACC.borraSi = () => { poner({ completo: C.P.completo }); aviso(T('Partida borrada')); U.inicio(); };
})();
