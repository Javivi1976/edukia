/* EDUKIA · herramientas de aprendizaje: test, entrenador, flashcards y examen */
(function (global) {
  const D = global.EK_DATOS;
  const I = global.EK_ICON;
  const EK = global.EK;
  const U = EK.util;

  let S = null;          // sesión activa
  let reloj = null;      // temporizador del examen

  const barajar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function filtrar(lista, filtro) {
    if (!filtro) return lista;
    const porUnidad = lista.filter(x => x.unidad === filtro);
    if (porUnidad.length) return porUnidad;
    const porBloque = lista.filter(x => x.bloque === filtro);
    if (porBloque.length) return porBloque;
    const u = U.unidad(filtro);
    return u ? lista.filter(x => x.bloque === u.bloque) : lista;
  }

  function nombreFiltro(filtro) {
    if (!filtro) return 'Matemáticas · repaso variado';
    const u = U.unidad(filtro); if (u) return 'Unidad ' + u.n + ' · ' + u.titulo;
    const b = U.bloque(filtro); if (b) return b.titulo;
    return 'Matemáticas';
  }

  function cabecera(i, n, titulo, volver) {
    const pct = Math.round(i / n * 100);
    return '<div class="session-top">' +
      '<a class="icon-btn" href="' + volver + '" aria-label="Salir">' + I('x') + '</a>' +
      U.barra(pct) +
      '<span class="num" style="font-weight:700;min-width:48px;text-align:right">' + Math.min(i + 1, n) + '/' + n + '</span></div>' +
      '<span class="eyebrow">' + U.esc(titulo) + '</span>';
  }

  function resultado(opts) {
    return '<div class="session"><div class="result card" style="padding:32px 24px">' +
      '<span class="chip ' + (opts.pct >= 70 ? 'chip-ok' : 'chip-sun') + '" style="margin-bottom:16px">' + I(opts.pct >= 70 ? 'trofeo' : 'destello', 'icon-sm') + opts.etiqueta + '</span>' +
      U.anillo(opts.pct, opts.pct >= 70 ? 'var(--ok)' : 'var(--sun)', opts.grande, opts.sub) +
      '<h1>' + opts.titulo + '</h1><p class="ink-2" style="margin-top:8px">' + opts.texto + '</p>' +
      '<div class="result-grid">' + opts.datos.map(d => '<div><strong class="num">' + d[0] + '</strong><span class="muted" style="font-size:.82rem">' + d[1] + '</span></div>').join('') + '</div>' +
      (opts.extra || '') +
      '<div class="row" style="justify-content:center;flex-wrap:wrap;margin-top:8px">' + opts.botones + '</div>' +
    '</div></div>';
  }

  /* ================= TEST ================= */
  function test(filtro) {
    const lista = barajar(filtrar(D.preguntas, filtro)).slice(0, filtro ? 6 : 5);
    S = { tipo: 'test', filtro, titulo: nombreFiltro(filtro), preguntas: lista, i: 0, elegida: null, comprobada: false, aciertos: 0, fallos: [] };
    pintarTest();
  }

  function pintarTest() {
    if (S.i >= S.preguntas.length) return finTest();
    const p = S.preguntas[S.i];
    const ok = S.comprobada && S.elegida === p.correcta;
    EK.pintar('<div class="session">' + cabecera(S.i, S.preguntas.length, 'Test · ' + S.titulo, '#/practicar') +
      '<div class="card" style="margin-top:12px"><p class="session-q">' + U.esc(p.enunciado) + '</p>' +
      '<div class="options' + (S.comprobada ? ' is-locked' : '') + '">' + p.opciones.map((o, k) => {
        let c = '';
        if (S.comprobada) { if (k === p.correcta) c = ' is-correct'; else if (k === S.elegida) c = ' is-wrong'; }
        else if (k === S.elegida) c = ' is-selected';
        return '<button class="option' + c + '" data-accion="testElegir" data-valor="' + k + '"><span class="letter">' + 'ABCD'[k] + '</span>' + U.esc(o) + '</button>';
      }).join('') + '</div>' +
      (S.comprobada ? '<div class="feedback ' + (ok ? 'ok' : 'ko') + '">' + I(ok ? 'check' : 'bombilla') + '<div><strong>' + (ok ? '¡Correcto! +10 XP' : 'Casi. La respuesta correcta es la ' + 'ABCD'[p.correcta] + '.') + '</strong><p style="margin-top:2px">' + U.esc(p.explicacion) + '</p></div></div>' : '') +
      '</div>' +
      '<div class="session-foot"><span class="muted row" style="font-size:.9rem;gap:6px">' + I('rayo', 'icon-sm') + '+10 XP por acierto</span>' +
      (S.comprobada
        ? '<button class="btn btn-primary" data-accion="testSiguiente">' + (S.i + 1 < S.preguntas.length ? 'Continuar' : 'Ver resultado') + I('flechaDer', 'icon-sm') + '</button>'
        : '<button class="btn btn-primary" data-accion="testComprobar"' + (S.elegida === null ? ' disabled' : '') + '>Comprobar</button>') +
      '</div></div>');
  }

  function finTest() {
    const n = S.preguntas.length, pct = Math.round(S.aciertos / n * 100);
    const repaso = S.fallos.length ? '<div class="card card-tight" style="text-align:left;box-shadow:none;margin-bottom:16px"><h4 style="margin-bottom:8px">Para repasar</h4>' + S.fallos.map(p => '<p class="ink-2" style="font-size:.9rem;padding:6px 0;border-top:1px solid var(--line)">' + U.esc(p.enunciado) + ' <strong style="color:var(--ok)">→ ' + U.esc(p.opciones[p.correcta]) + '</strong></p>').join('') + '</div>' : '';
    EK.pintar(resultado({
      pct, grande: S.aciertos + '/' + n, sub: 'aciertos', etiqueta: pct >= 70 ? '¡Muy bien!' : 'Sigue practicando',
      titulo: pct === 100 ? '¡Pleno!' : pct >= 70 ? 'Buen trabajo' : 'Vas por buen camino',
      texto: 'Has ganado ' + (S.aciertos * 10) + ' XP en este test.',
      datos: [[S.aciertos, 'Correctas'], [n - S.aciertos, 'Para repasar'], ['+' + S.aciertos * 10, 'XP']],
      extra: repaso,
      botones: '<button class="btn btn-primary" data-accion="repetir">' + I('repetir', 'icon-sm') + 'Otro test</button><a class="btn btn-ghost" href="#/practicar">Volver</a>'
    }));
  }

  /* ================= ENTRENADOR ================= */
  function entrenador(filtro) {
    let lista = filtrar(D.entrenador, filtro);
    if (!lista.length) lista = D.entrenador;
    S = { tipo: 'entrenador', filtro, titulo: nombreFiltro(filtro), items: barajar(lista).slice(0, 4), i: 0, visto: false, texto: '', notas: { bien: 0, regular: 0, mal: 0 } };
    pintarEntrenador();
  }

  function pintarEntrenador() {
    if (S.i >= S.items.length) return finEntrenador();
    const e = S.items[S.i];
    EK.pintar('<div class="session">' + cabecera(S.i, S.items.length, 'Entrenador · ' + S.titulo, '#/practicar') +
      '<div class="card" style="margin-top:12px"><span class="chip chip-sun">' + I('lapiz', 'icon-sm') + 'Responde con tus palabras</span><p class="session-q">' + U.esc(e.pregunta) + '</p>' +
      '<label class="sr-only" for="respuesta">Tu respuesta</label>' +
      '<textarea id="respuesta" class="answer-box" style="margin-top:14px" placeholder="Escribe aquí tu explicación…"' + (S.visto ? ' readonly' : '') + '>' + U.esc(S.texto) + '</textarea>' +
      (S.visto
        ? '<div class="model-answer"><span class="eyebrow">Respuesta modelo</span><p style="margin-top:6px">' + U.esc(e.respuesta) + '</p></div>' +
          '<p style="margin-top:16px;font-weight:650">¿Cómo te ha salido?</p>' +
          '<div class="selfgrade"><button data-accion="autoevaluar" data-valor="mal"><span style="color:var(--coral-strong)">' + I('repetir') + '</span>Repasar</button><button data-accion="autoevaluar" data-valor="regular"><span style="color:var(--sun-strong)">' + I('destello') + '</span>Casi</button><button data-accion="autoevaluar" data-valor="bien"><span style="color:var(--ok)">' + I('check') + '</span>Bien</button></div>'
        : '') +
      '</div>' +
      (S.visto ? '' : '<div class="session-foot"><button class="btn btn-ghost" data-accion="entrenadorVer">Saltar</button><button class="btn btn-primary" data-accion="entrenadorVer">Ver respuesta modelo</button></div>') +
      '</div>');
    const ta = document.getElementById('respuesta');
    if (ta && !S.visto) { ta.addEventListener('input', () => { S.texto = ta.value; }); }
  }

  function finEntrenador() {
    const n = S.items.length, pct = Math.round((S.notas.bien + S.notas.regular * .5) / n * 100);
    EK.pintar(resultado({
      pct, grande: pct + '%', sub: 'dominio', etiqueta: 'Sesión completada',
      titulo: 'Entrenamiento terminado', texto: 'Explicar con tus palabras es la mejor forma de comprobar si lo entiendes de verdad.',
      datos: [[S.notas.bien, 'Bien'], [S.notas.regular, 'Casi'], [S.notas.mal, 'Repasar']],
      botones: '<button class="btn btn-primary" data-accion="repetir">' + I('repetir', 'icon-sm') + 'Otra ronda</button><a class="btn btn-ghost" href="#/practicar">Volver</a>'
    }));
  }

  /* ================= FLASHCARDS ================= */
  function flashcards(filtro, soloEstas) {
    let lista = soloEstas || filtrar(D.flashcards, filtro);
    if (!lista.length) lista = D.flashcards;
    S = { tipo: 'flashcards', filtro, titulo: nombreFiltro(filtro), items: soloEstas ? lista : barajar(lista), i: 0, girada: false, sabe: [], repasar: [] };
    pintarFlash();
  }

  function pintarFlash() {
    if (S.i >= S.items.length) return finFlash();
    const f = S.items[S.i], b = U.bloque(f.bloque);
    EK.pintar('<div class="session">' + cabecera(S.i, S.items.length, 'Flashcards · ' + S.titulo, '#/practicar') +
      '<div class="flash-wrap" style="margin-top:14px"><div class="flash' + (S.girada ? ' is-flipped' : '') + '" data-accion="girar" role="button" tabindex="0" aria-label="Dar la vuelta a la tarjeta">' +
        '<div class="flash-face flash-front"><span class="chip" style="background:color-mix(in srgb,' + b.color + ' 14%, white);color:' + b.color + '">' + U.esc(b.titulo) + '</span><div class="big">' + U.esc(f.frente) + '</div><span class="flash-hint">' + I('girar', 'icon-sm') + ' Toca para ver la respuesta</span></div>' +
        '<div class="flash-face flash-back"><span class="eyebrow" style="color:var(--sun)">Respuesta</span><div class="big">' + U.esc(f.reverso) + '</div><span class="flash-hint">¿Te la sabías?</span></div>' +
      '</div></div>' +
      '<div class="flash-actions"><button class="btn btn-ghost" data-accion="flashMarcar" data-valor="repasar"' + (S.girada ? '' : ' disabled') + '>' + I('repetir', 'icon-sm') + 'Repasar</button><button class="btn btn-primary" data-accion="flashMarcar" data-valor="sabe"' + (S.girada ? '' : ' disabled') + '>' + I('check', 'icon-sm') + 'Me la sé</button></div>' +
      '<p class="muted" style="text-align:center;font-size:.85rem;margin-top:14px">Atajos: espacio para girar · ← repasar · → me la sé</p>' +
      '</div>');
  }

  function finFlash() {
    const n = S.items.length, pct = Math.round(S.sabe.length / n * 100);
    EK.pintar(resultado({
      pct, grande: S.sabe.length + '/' + n, sub: 'dominadas', etiqueta: 'Mazo completado',
      titulo: S.repasar.length ? 'Te quedan ' + S.repasar.length + ' por afianzar' : '¡Las dominas todas!',
      texto: 'Las tarjetas que marques para repasar volverán a aparecer antes.',
      datos: [[S.sabe.length, 'Me la sé'], [S.repasar.length, 'Repasar'], ['+' + S.sabe.length * 5, 'XP']],
      botones: (S.repasar.length ? '<button class="btn btn-primary" data-accion="flashRepasar">' + I('repetir', 'icon-sm') + 'Repasar ' + S.repasar.length + '</button>' : '<button class="btn btn-primary" data-accion="repetir">' + I('repetir', 'icon-sm') + 'Otra vez</button>') + '<a class="btn btn-ghost" href="#/practicar">Volver</a>'
    }));
  }

  /* ================= EXAMEN ================= */
  function examen(id) {
    pararReloj();
    const sim = D.examenes.simulacros.find(s => s.id === id) || D.examenes.simulacros[0];
    let banco = sim.bloques ? D.preguntas.filter(p => sim.bloques.includes(p.bloque)) : D.preguntas;
    S = { tipo: 'examen', sim, preguntas: barajar(banco).slice(0, sim.preguntas), i: 0, resp: {}, marcadas: {}, restante: sim.duracion * 60, empezado: false };
    pintarExamen();
  }

  const mmss = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

  function pintarExamen() {
    const sim = S.sim;
    if (!S.empezado) {
      EK.pintar('<div class="session"><nav class="crumbs"><a href="#/examenes">Exámenes</a>' + I('chevronDer', 'icon-sm') + '<span>' + U.esc(sim.titulo) + '</span></nav>' +
        '<div class="card" style="padding:30px"><span class="tool-icon" style="background:var(--ink);color:#fff;width:56px;height:56px;border-radius:16px">' + I('examen', 'icon-lg') + '</span>' +
        '<h1 style="margin-top:16px">' + U.esc(sim.titulo) + '</h1><p class="ink-2" style="margin-top:6px">' + U.esc(sim.descripcion) + '</p>' +
        '<div class="result-grid" style="margin:22px 0"><div><strong class="num">' + S.preguntas.length + '</strong><span class="muted" style="font-size:.82rem">Preguntas</span></div><div><strong class="num">' + sim.duracion + ' min</strong><span class="muted" style="font-size:.82rem">Tiempo</span></div><div><strong>0–10</strong><span class="muted" style="font-size:.82rem">Nota</span></div></div>' +
        '<ul style="display:grid;gap:8px;margin-bottom:22px">' +
          ['Verás la corrección al entregar, no durante el examen.', 'Puedes marcar preguntas con la bandera para revisarlas.', 'Si se acaba el tiempo, el examen se entrega solo.'].map(t => '<li class="row ink-2" style="align-items:flex-start">' + '<span style="color:var(--primary)">' + I('check', 'icon-sm') + '</span>' + t + '</li>').join('') +
        '</ul><button class="btn btn-primary btn-block" data-accion="examenEmpezar">' + I('play', 'icon-sm') + 'Empezar examen</button></div></div>');
      return;
    }
    const p = S.preguntas[S.i], n = S.preguntas.length;
    const contestadas = Object.keys(S.resp).length;
    EK.pintar('<div class="exam-runner">' +
      '<div><div class="row-between" style="margin-bottom:12px"><span class="eyebrow">' + U.esc(sim.titulo) + '</span><span class="chip">Pregunta ' + (S.i + 1) + ' de ' + n + '</span></div>' +
        '<div class="card"><p class="session-q">' + U.esc(p.enunciado) + '</p><div class="options">' +
        p.opciones.map((o, k) => '<button class="option' + (S.resp[S.i] === k ? ' is-selected' : '') + '" data-accion="examenElegir" data-valor="' + k + '"><span class="letter">' + 'ABCD'[k] + '</span>' + U.esc(o) + '</button>').join('') +
        '</div></div>' +
        '<div class="session-foot"><button class="btn btn-ghost" data-accion="examenMover" data-valor="-1"' + (S.i === 0 ? ' disabled' : '') + '>' + I('flechaIzq', 'icon-sm') + 'Anterior</button>' +
        '<button class="btn btn-ghost" data-accion="examenMarcar">' + I('bandera', 'icon-sm') + (S.marcadas[S.i] ? 'Quitar marca' : 'Marcar') + '</button>' +
        (S.i + 1 < n ? '<button class="btn btn-dark" data-accion="examenMover" data-valor="1">Siguiente' + I('flechaDer', 'icon-sm') + '</button>' : '<button class="btn btn-primary" data-accion="examenEntregar">Entregar</button>') +
        '</div></div>' +
      '<aside class="card side-sticky" style="gap:0"><span class="eyebrow">Tiempo restante</span><div class="timer' + (S.restante < 60 ? ' is-low' : '') + '" id="timer">' + I('reloj') + '<span class="num">' + mmss(S.restante) + '</span></div>' +
        '<p class="muted" style="font-size:.86rem;margin-top:12px">' + contestadas + ' de ' + n + ' respondidas</p>' + U.barra(Math.round(contestadas / n * 100)) +
        '<div class="qgrid">' + S.preguntas.map((_, k) => '<button class="' + (S.resp[k] !== undefined ? 'is-answered ' : '') + (k === S.i ? 'is-current ' : '') + (S.marcadas[k] ? 'is-flagged' : '') + '" data-accion="examenIr" data-valor="' + k + '" aria-label="Pregunta ' + (k + 1) + '">' + (k + 1) + '</button>').join('') + '</div>' +
        '<button class="btn btn-primary btn-block" style="margin-top:18px" data-accion="examenEntregar">Entregar examen</button>' +
      '</aside></div>');
  }

  function tic() {
    if (!S || S.tipo !== 'examen') return pararReloj();
    S.restante--;
    const t = document.getElementById('timer');
    if (t) { t.querySelector('span').textContent = mmss(Math.max(0, S.restante)); t.classList.toggle('is-low', S.restante < 60); }
    if (S.restante <= 0) { pararReloj(); finExamen(true); }
  }
  function pararReloj() { if (reloj) { clearInterval(reloj); reloj = null; } }

  function finExamen(porTiempo) {
    pararReloj();
    const n = S.preguntas.length;
    const ok = S.preguntas.filter((p, k) => S.resp[k] === p.correcta).length;
    const notaFinal = Math.round(ok / n * 100) / 10;
    const porBloque = {};
    S.preguntas.forEach((p, k) => { const b = porBloque[p.bloque] = porBloque[p.bloque] || { ok: 0, n: 0 }; b.n++; if (S.resp[k] === p.correcta) b.ok++; });
    const tiempo = S.sim.duracion * 60 - S.restante;
    const desglose = '<div class="card card-tight" style="text-align:left;box-shadow:none;margin-bottom:16px"><h4 style="margin-bottom:6px">Resultado por bloque</h4>' +
      Object.keys(porBloque).map(id => { const b = U.bloque(id), v = porBloque[id]; return '<div class="mastery-row"><span>' + U.esc(b.titulo.split(' y ')[0]) + '</span>' + U.barra(Math.round(v.ok / v.n * 100), b.color, 'bar-lg') + '<span class="num">' + v.ok + '/' + v.n + '</span></div>'; }).join('') +
      '</div>' +
      '<details class="card card-tight" style="text-align:left;box-shadow:none;margin-bottom:16px"><summary style="cursor:pointer;font-weight:650">Revisar respuestas</summary>' +
      S.preguntas.map((p, k) => { const bien = S.resp[k] === p.correcta; return '<div style="padding:10px 0;border-top:1px solid var(--line);margin-top:8px"><p style="font-weight:600">' + (k + 1) + '. ' + U.esc(p.enunciado) + '</p><p style="font-size:.9rem;color:' + (bien ? 'var(--ok)' : 'var(--coral-strong)') + '">' + (S.resp[k] === undefined ? 'Sin responder' : 'Tu respuesta: ' + U.esc(p.opciones[S.resp[k]])) + (bien ? ' ✓' : ' · Correcta: ' + U.esc(p.opciones[p.correcta])) + '</p><p class="muted" style="font-size:.86rem">' + U.esc(p.explicacion) + '</p></div>'; }).join('') +
      '</details>';
    S.tipo = 'examen-fin';
    EK.pintar(resultado({
      pct: Math.round(notaFinal * 10), grande: U.nota(notaFinal), sub: 'sobre 10', etiqueta: porTiempo ? 'Tiempo agotado' : 'Examen entregado',
      titulo: notaFinal >= 9 ? '¡Sobresaliente!' : notaFinal >= 7 ? 'Notable' : notaFinal >= 5 ? 'Aprobado' : 'Necesitas repasar',
      texto: 'Has respondido bien ' + ok + ' de ' + n + ' preguntas en ' + mmss(tiempo) + ' minutos.',
      datos: [[ok, 'Correctas'], [n - ok, 'Incorrectas'], [mmss(tiempo), 'Tiempo']],
      extra: desglose,
      botones: '<button class="btn btn-primary" data-accion="examenRepetir">' + I('repetir', 'icon-sm') + 'Repetir simulacro</button><a class="btn btn-ghost" href="#/examenes">Volver a exámenes</a>'
    }));
  }

  /* ================= ACCIONES ================= */
  const A = {
    testElegir(v) { if (S.comprobada) return; S.elegida = +v; pintarTest(); },
    testComprobar() { if (S.elegida === null) return; const p = S.preguntas[S.i]; S.comprobada = true; if (S.elegida === p.correcta) S.aciertos++; else S.fallos.push(p); pintarTest(); },
    testSiguiente() { S.i++; S.elegida = null; S.comprobada = false; pintarTest(); },
    entrenadorVer() { const ta = document.getElementById('respuesta'); if (ta) S.texto = ta.value; S.visto = true; pintarEntrenador(); },
    autoevaluar(v) { S.notas[v]++; S.i++; S.visto = false; S.texto = ''; pintarEntrenador(); },
    girar() { S.girada = !S.girada; const c = document.querySelector('.flash'); if (c) c.classList.toggle('is-flipped', S.girada); document.querySelectorAll('[data-accion="flashMarcar"]').forEach(b => b.disabled = !S.girada); },
    flashMarcar(v) { const f = S.items[S.i]; (v === 'sabe' ? S.sabe : S.repasar).push(f); S.i++; S.girada = false; pintarFlash(); },
    flashRepasar() { flashcards(S.filtro, S.repasar.slice()); },
    repetir() { if (S.tipo === 'test') test(S.filtro); else if (S.tipo === 'entrenador') entrenador(S.filtro); else if (S.tipo === 'flashcards') flashcards(S.filtro); },
    examenEmpezar() { S.empezado = true; pintarExamen(); pararReloj(); reloj = setInterval(tic, 1000); },
    examenElegir(v) { S.resp[S.i] = +v; pintarExamen(); },
    examenMover(v) { S.i = Math.max(0, Math.min(S.preguntas.length - 1, S.i + (+v))); pintarExamen(); },
    examenIr(v) { S.i = +v; pintarExamen(); },
    examenMarcar() { S.marcadas[S.i] = !S.marcadas[S.i]; pintarExamen(); },
    examenEntregar() { const faltan = S.preguntas.length - Object.keys(S.resp).length; if (faltan && !confirm('Te quedan ' + faltan + ' preguntas sin responder. ¿Quieres entregar igualmente?')) return; finExamen(false); },
    examenRepetir() { examen(S.sim.id); }
  };

  function teclado(e) {
    if (!S || S.tipo !== 'flashcards' || S.i >= S.items.length) return;
    if (e.target.closest('input, textarea')) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); A.girar(); }
    else if (S.girada && e.key === 'ArrowRight') A.flashMarcar('sabe');
    else if (S.girada && e.key === 'ArrowLeft') A.flashMarcar('repasar');
  }

  EK.herramientas = { test, entrenador, flashcards, examen, acciones: A, teclado, salir() { pararReloj(); S = null; } };
})(window);
