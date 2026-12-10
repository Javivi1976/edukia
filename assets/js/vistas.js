/* EDUKIA · utilidades y pantallas principales */
(function (global) {
  const D = global.EK_DATOS;
  const I = global.EK_ICON;
  const EK = global.EK = global.EK || {};

  /* ---------- Utilidades ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bloque = id => D.bloques.find(b => b.id === id);
  const unidad = id => D.unidades.find(u => u.id === id);
  const media = arr => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
  const nota = n => n.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function logo(tam) {
    return '<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"' + (tam ? ' style="width:' + tam + 'px;height:' + tam + 'px"' : '') + '>' +
      '<rect width="40" height="40" rx="12" fill="var(--primary)"/>' +
      '<rect x="10" y="10" width="20" height="4.6" rx="2.3" fill="#fff"/>' +
      '<rect x="10" y="17.7" width="14" height="4.6" rx="2.3" fill="var(--sun)"/>' +
      '<rect x="10" y="25.4" width="20" height="4.6" rx="2.3" fill="#fff"/></svg>';
  }

  function barra(pct, color, clase) {
    return '<div class="bar ' + (clase || '') + '" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + pct + '%;' + (color ? 'background:' + color : '') + '"></span></div>';
  }

  function anillo(pct, color, etiqueta, sub, tam) {
    const r = 42, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return '<div class="ring"' + (tam ? ' style="width:' + tam + 'px;height:' + tam + 'px"' : '') + '>' +
      '<svg viewBox="0 0 100 100"><circle class="ring-bg" cx="50" cy="50" r="' + r + '"/>' +
      '<circle cx="50" cy="50" r="' + r + '" stroke="' + (color || 'var(--primary)') + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
      '<div class="ring-label"><div><strong>' + etiqueta + '</strong>' + (sub ? '<small>' + sub + '</small>' : '') + '</div></div></div>';
  }

  function estadoUnidad(u) {
    if (u.estado === 'hecho') return '<span class="unit-state done" title="Completada">' + I('check', 'icon-sm') + '</span>';
    if (u.estado === 'curso') return '<span class="unit-state doing" title="En curso">' + I('play', 'icon-sm') + '</span>';
    return '<span class="unit-state todo" title="Pendiente">' + I('candado', 'icon-sm') + '</span>';
  }

  /* Contenido enriquecido de los temas: [[i:icono]], [[barra:n:d:color]], [[cuadricula:n]], [[angulo:grados:texto]] */
  function enriquecer(html) {
    return html
      .replace(/\[\[i:(\w+)\]\]/g, (_, n) => I(n))
      .replace(/\[\[barra:(\d+):(\d+):([^\]]+)\]\]/g, (_, n, d, col) => {
        n = +n; d = +d; let s = '<svg width="210" height="54" viewBox="0 0 210 54" role="img" aria-label="' + n + '/' + d + '">';
        const w = 196 / d;
        for (let i = 0; i < d; i++) s += '<rect x="' + (7 + i * w) + '" y="6" width="' + (w - 3) + '" height="28" rx="5" fill="' + (i < n ? col : 'var(--surface-2)') + '"/>';
        return s + '<text x="105" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">' + n + '/' + d + '</text></svg>';
      })
      .replace(/\[\[cuadricula:(\d+)\]\]/g, (_, n) => {
        n = +n; let s = '<svg width="190" height="190" viewBox="0 0 190 190" role="img" aria-label="' + n + ' de 100">';
        for (let i = 0; i < 100; i++) { const x = (i % 10) * 18 + 5, y = Math.floor(i / 10) * 18 + 5; s += '<rect x="' + x + '" y="' + y + '" width="15" height="15" rx="3" fill="' + (i < n ? 'var(--b-porcentajes)' : 'var(--surface-2)') + '"/>'; }
        return s + '</svg>';
      })
      .replace(/\[\[angulo:(\d+):([^\]]+)\]\]/g, (_, g, t) => {
        g = +g; const rad = g * Math.PI / 180, cx = 20, cy = 70, L = 70;
        const x2 = cx + L * Math.cos(rad), y2 = cy - L * Math.sin(rad);
        const ax = cx + 22 * Math.cos(rad), ay = cy - 22 * Math.sin(rad);
        const arc = g === 90 ? '<path d="M' + (cx + 14) + ' ' + cy + ' V' + (cy - 14) + ' H' + cx + '" fill="none" stroke="var(--b-geometria)" stroke-width="2"/>'
          : '<path d="M' + (cx + 22) + ' ' + cy + ' A22 22 0 ' + (g > 180 ? 1 : 0) + ' 0 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="var(--b-geometria)" stroke-width="2.5"/>';
        const minX = Math.floor(Math.min(0, x2 - 10)), ancho = 120 - minX;
        return '<svg width="' + ancho + '" height="110" viewBox="' + minX + ' 0 ' + ancho + ' 110" role="img" aria-label="Ángulo ' + t + ' de ' + g + ' grados">' +
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + L) + '" y2="' + cy + '" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>' +
          '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>' + arc +
          '<text x="' + (cx + 35) + '" y="100" text-anchor="middle" font-size="12" font-weight="650" fill="var(--ink-2)">' + t + ' · ' + g + '°</text></svg>';
      });
  }

  function decoHero() {
    return '<svg class="hero-deco" viewBox="0 0 260 260" aria-hidden="true">' +
      '<circle cx="170" cy="90" r="62" fill="var(--sun)" opacity=".95"/>' +
      '<path d="M170 90 L170 28 A62 62 0 0 1 232 90 Z" fill="var(--coral)"/>' +
      '<rect x="70" y="150" width="70" height="70" rx="16" fill="var(--primary)" transform="rotate(-12 105 185)"/>' +
      '<path d="M200 170 l34 58 h-68 z" fill="#fff" opacity=".14"/>' +
      '<circle cx="90" cy="70" r="7" fill="#fff" opacity=".35"/><circle cx="235" cy="160" r="5" fill="#fff" opacity=".35"/></svg>';
  }

  function decoAsignatura(color) {
    return '<svg class="deco" viewBox="0 0 120 80" aria-hidden="true">' +
      '<circle cx="86" cy="34" r="26" fill="#fff" opacity=".22"/>' +
      '<rect x="20" y="30" width="36" height="36" rx="9" fill="#fff" opacity=".18" transform="rotate(14 38 48)"/>' +
      '<path d="M86 34 L86 8 A26 26 0 0 1 112 34 Z" fill="#fff" opacity=".35"/></svg>';
  }

  EK.util = { esc, bloque, unidad, media, nota, logo, barra, anillo, enriquecer };

  /* ---------- Pantalla: Inicio ---------- */
  function inicio() {
    const a = D.alumno, u = unidad('u5'), b = bloque(u.bloque);
    const pctMeta = Math.min(100, Math.round(a.xpHoy / a.metaXp * 100));
    const debiles = [
      { u: 'u3', txt: 'Fallaste 3 de 5 en problemas de m.c.d.' },
      { u: 'u7', txt: 'Te cuesta dividir con decimales' },
      { u: 'u8', txt: 'Hace 9 días que no repasas' }
    ];
    const prox = D.examenes.proximos;

    return '' +
      '<section class="hero">' + decoHero() +
        '<div style="position:relative;z-index:1">' +
          '<span class="eyebrow">Martes, 10 de diciembre</span>' +
          '<h1 style="margin-top:6px">¡Hola, ' + esc(a.nombre) + '! Hoy toca fracciones.</h1>' +
          '<p>Te quedan ' + (a.metaXp - a.xpHoy) + ' XP para tu meta diaria. Con una lección corta lo consigues.</p>' +
          '<a class="hero-continue" href="#/tema/u5">' +
            '<span class="unit-num" style="background:' + b.color + '">' + u.n + '</span>' +
            '<span style="flex:1;min-width:0"><span class="eyebrow" style="color:rgba(255,255,255,.6)">Continúa donde lo dejaste</span>' +
            '<strong style="display:block">' + esc(u.titulo) + '</strong>' + barra(u.progreso) + '</span>' +
            '<span class="btn btn-primary btn-sm">' + I('play', 'icon-sm') + 'Seguir</span>' +
          '</a>' +
        '</div>' +
      '</section>' +

      '<section class="grid grid-4 keep-2 section" style="margin-top:20px">' +
        '<div class="card card-tight stat"><span class="stat-icon" style="background:var(--coral-soft);color:var(--coral-strong)">' + I('llama') + '</span><div><strong class="num">' + a.racha + ' días</strong><span>Racha actual</span></div></div>' +
        '<div class="card card-tight stat"><span class="stat-icon" style="background:var(--sun-soft);color:var(--sun-strong)">' + I('rayo') + '</span><div><strong class="num">' + a.xpHoy + '/' + a.metaXp + ' XP</strong><span>Meta de hoy</span></div></div>' +
        '<div class="card card-tight stat"><span class="stat-icon" style="background:var(--primary-soft);color:var(--primary-strong)">' + I('estrella') + '</span><div><strong class="num">Nivel ' + a.nivel + '</strong><span>' + a.xpNivel + ' / ' + a.xpSiguiente + ' XP</span></div></div>' +
        '<div class="card card-tight stat"><span class="stat-icon" style="background:#E7E9FD;color:var(--b-numeros)">' + I('reloj') + '</span><div><strong class="num">' + Math.floor(a.minutosSemana / 60) + ' h ' + (a.minutosSemana % 60) + ' min</strong><span>Esta semana</span></div></div>' +
      '</section>' +

      '<section class="grid grid-main section" style="margin-top:20px">' +
        '<div class="stack">' +
          '<div class="card">' +
            '<div class="card-head"><div><h2>Tu plan de hoy</h2><p class="muted" style="font-size:.9rem">Preparado según lo que más te conviene repasar</p></div>' + anillo(pctMeta, 'var(--sun)', pctMeta + '%', 'meta', 76) + '</div>' +
            '<ul>' + D.plan.map(t =>
              '<li class="task' + (t.hecho ? ' is-done' : '') + '"><span class="task-check">' + (t.hecho ? I('check', 'icon-sm') : '') + '</span>' +
              '<a href="' + t.ir + '" style="flex:1;min-width:0"><div class="task-title">' + esc(t.titulo) + '</div><div class="task-meta">' + esc(t.meta) + '</div></a>' +
              '<span class="chip">' + t.tipo + '</span></li>').join('') + '</ul>' +
          '</div>' +

          '<div class="card">' +
            '<div class="card-head"><h2>Para reforzar</h2><a class="link" href="#/progreso">Ver progreso ' + I('chevronDer', 'icon-sm') + '</a></div>' +
            '<div class="grid grid-3" style="gap:12px">' + debiles.map(d => {
              const uu = unidad(d.u), bb = bloque(uu.bloque);
              return '<a class="card card-tight card-link" href="#/tema/' + uu.id + '" style="box-shadow:none">' +
                '<span class="chip" style="background:color-mix(in srgb,' + bb.color + ' 14%, white);color:' + bb.color + '">' + esc(bb.titulo) + '</span>' +
                '<h4 style="margin:10px 0 4px">U' + uu.n + ' · ' + esc(uu.titulo) + '</h4><p class="muted" style="font-size:.86rem">' + esc(d.txt) + '</p></a>';
            }).join('') + '</div>' +
          '</div>' +
        '</div>' +

        '<aside class="stack">' +
          '<div class="card">' +
            '<div class="card-head"><h3>Próximos exámenes</h3><a class="link" href="#/examenes">Todos</a></div>' +
            prox.map(x => '<div class="exam-card" style="margin-top:12px"><div class="exam-date"><span>' + x.mes + '</span><strong>' + x.dia + '</strong></div><div><h4>' + esc(x.titulo) + '</h4><p class="muted" style="font-size:.85rem">' + x.preguntas + ' preguntas · ' + x.duracion + ' min</p></div></div>').join('') +
            '<a class="btn btn-soft btn-block" style="margin-top:16px" href="#/examen/s2">' + I('examen', 'icon-sm') + 'Hacer un simulacro</a>' +
          '</div>' +
          '<div class="card">' +
            '<div class="card-head"><h3>Práctica rápida</h3></div>' +
            '<a class="tool-btn" href="#/practicar/test"><span class="tool-icon" style="background:var(--primary-soft);color:var(--primary-strong)">' + I('practicar') + '</span><span><strong>Test</strong><small>5 preguntas al azar</small></span></a>' +
            '<a class="tool-btn" href="#/practicar/flashcards"><span class="tool-icon" style="background:#EFE7FB;color:var(--b-medidas)">' + I('tarjetas') + '</span><span><strong>Flashcards</strong><small>12 tarjetas</small></span></a>' +
            '<a class="tool-btn" href="#/practicar/entrenador"><span class="tool-icon" style="background:var(--sun-soft);color:var(--sun-strong)">' + I('lapiz') + '</span><span><strong>Entrenador</strong><small>Explica con tus palabras</small></span></a>' +
          '</div>' +
        '</aside>' +
      '</section>';
  }

  /* ---------- Pantalla: Biblioteca ---------- */
  function biblioteca(filtro) {
    filtro = filtro || 'todas';
    const lista = D.asignaturas.filter(s => filtro === 'todas' || (filtro === 'curso' ? s.estado === 'activa' : s.estado === 'pronto'));
    return '' +
      '<div class="page-head"><div><span class="eyebrow">' + esc(D.alumno.curso) + ' · ' + esc(D.alumno.centro) + '</span><h1>Biblioteca</h1><p>Tus asignaturas y cursos. Empieza por la que tienes activa.</p></div>' +
      '<div class="filters" role="tablist">' +
        [['todas', 'Todas'], ['curso', 'En curso'], ['pronto', 'Próximamente']].map(f => '<button class="filter' + (filtro === f[0] ? ' is-active' : '') + '" data-accion="filtroBiblioteca" data-valor="' + f[0] + '">' + f[1] + '</button>').join('') +
      '</div></div>' +
      '<div class="grid grid-3">' + lista.map(s => {
        const activa = s.estado === 'activa';
        const inner =
          '<div class="subject-cover" style="background:' + s.color + '">' + decoAsignatura() +
            '<span class="subject-icon" style="color:' + s.color + '">' + I(s.icono) + '</span></div>' +
          '<div><h3>' + esc(s.titulo) + '</h3><p class="muted" style="font-size:.88rem">' + s.unidades + ' unidades' + (s.profe ? ' · ' + esc(s.profe) : '') + '</p></div>' +
          (activa
            ? '<div style="margin-top:auto"><div class="row-between" style="font-size:.85rem;margin-bottom:6px"><span class="muted">Progreso</span><strong class="num">' + s.progreso + '%</strong></div>' + barra(s.progreso, s.color) + '</div>'
            : '<div style="margin-top:auto"><span class="chip">' + I('candado', 'icon-sm') + 'Próximamente</span></div>');
        return activa
          ? '<a class="subject card-link" href="#/asignatura/' + s.id + '">' + inner + '</a>'
          : '<div class="subject is-soon" aria-disabled="true">' + inner + '</div>';
      }).join('') + '</div>';
  }

  /* ---------- Pantalla: Asignatura ---------- */
  function asignatura() {
    const s = D.asignaturas[0];
    const hechas = D.unidades.filter(u => u.estado === 'hecho').length;
    const total = D.unidades.length;
    const pct = Math.round(media(D.unidades.map(u => u.progreso)));
    return '' +
      '<section class="subject-hero">' +
        '<svg class="deco" viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="100" fill="#fff"/></svg>' +
        '<div style="position:relative">' +
          '<nav class="crumbs"><a href="#/biblioteca">Biblioteca</a>' + I('chevronDer', 'icon-sm') + '<span>Matemáticas</span></nav>' +
          '<h1>Matemáticas · 6.º de Primaria</h1>' +
          '<p>' + esc(s.profe) + ' · Grupo ' + esc(D.alumno.grupo) + '</p>' +
          '<div class="subject-hero-stats"><div><strong class="num">' + hechas + '/' + total + '</strong>unidades completadas</div><div><strong class="num">7,8</strong>nota media</div><div><strong class="num">12 h 40 min</strong>tiempo de estudio</div></div>' +
          '<div class="row" style="margin-top:18px;flex-wrap:wrap"><a class="btn btn-dark" href="#/tema/u5">' + I('play', 'icon-sm') + 'Continuar Unidad 5</a><a class="btn btn-ghost" style="background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.35);color:#fff" href="#/practicar">Practicar</a></div>' +
        '</div>' +
        '<div style="position:relative">' + anillo(pct, '#fff', pct + '%', 'del curso', 130) + '</div>' +
      '</section>' +
      D.bloques.map(b => {
        const us = D.unidades.filter(u => u.bloque === b.id);
        const bp = Math.round(media(us.map(u => u.progreso)));
        return '<section class="block">' +
          '<div class="block-head"><span class="block-dot" style="background:' + b.color + '"></span><h2>' + esc(b.titulo) + '</h2><span class="muted" style="font-size:.88rem">' + us.length + ' unidad' + (us.length > 1 ? 'es' : '') + '</span>' + barra(bp, b.color) + '</div>' +
          us.map(u => '<a class="unit" href="#/tema/' + u.id + '">' +
            '<span class="unit-num" style="background:' + b.color + '">' + u.n + '</span>' +
            '<span class="unit-body"><h3>' + esc(u.titulo) + '</h3><p>' + esc(u.resumen) + '</p></span>' +
            '<span class="unit-side"><span class="muted" style="font-size:.85rem">' + I('reloj', 'icon-sm') + '</span><span class="muted num" style="font-size:.85rem;margin-left:-8px">' + u.min + ' min</span>' + barra(u.progreso, b.color) + '<span class="num unit-pct" style="font-size:.85rem;font-weight:650;width:36px;text-align:right">' + u.progreso + '%</span>' + estadoUnidad(u) + '</span>' +
          '</a>').join('') +
        '</section>';
      }).join('');
  }

  /* ---------- Pantalla: Tema ---------- */
  function tema(id) {
    const u = unidad(id) || unidad('u5');
    const b = bloque(u.bloque);
    const t = D.temas[u.id];
    const sig = D.unidades.find(x => x.n === u.n + 1);
    const apartados = t ? t.apartados : [
      { titulo: 'Introducción', html: '<p>' + esc(u.resumen) + '</p><div class="callout callout-tip">' + I('bombilla') + '<div><h4>Contenido de ejemplo</h4><p>En este prototipo, el contenido completo solo está en las Unidades 5, 8 y 12. Aquí verías la explicación, ejemplos resueltos y actividades de esta unidad.</p></div></div>' },
      { titulo: 'Conceptos clave', html: '<p>Resumen de los conceptos más importantes de la unidad, con ejemplos visuales.</p>' },
      { titulo: 'Problemas resueltos', html: '<p>Problemas de la vida diaria resueltos paso a paso.</p>' }
    ];
    const leidos = Math.round(apartados.length * u.progreso / 100);

    return '' +
      '<nav class="crumbs"><a href="#/biblioteca">Biblioteca</a>' + I('chevronDer', 'icon-sm') + '<a href="#/asignatura/matematicas">Matemáticas</a>' + I('chevronDer', 'icon-sm') + '<span>Unidad ' + u.n + '</span></nav>' +
      '<div class="page-head" style="margin-top:0"><div class="row" style="align-items:center;gap:16px">' +
        '<span class="unit-num" style="background:' + b.color + ';width:58px;height:58px;font-size:1.3rem;border-radius:18px">' + u.n + '</span>' +
        '<div><span class="eyebrow" style="color:' + b.color + '">' + esc(b.titulo) + '</span><h1>' + esc(u.titulo) + '</h1></div></div>' +
        '<div class="tabs" role="tablist"><button class="tab is-active" data-accion="pestanaTema" data-valor="teoria">Teoría</button><button class="tab" data-accion="pestanaTema" data-valor="practica">Practicar</button><button class="tab" data-accion="pestanaTema" data-valor="recursos">Recursos</button></div>' +
      '</div>' +

      '<div class="grid grid-main">' +
        '<div id="tema-panel" data-unidad="' + u.id + '">' + temaTeoria(u, b, t, apartados) + '</div>' +
        '<aside class="side-sticky">' +
          '<div class="card">' +
            '<div class="row-between"><h3>Tu avance</h3><strong class="num">' + u.progreso + '%</strong></div>' +
            '<div style="margin:10px 0 14px">' + barra(u.progreso, b.color, 'bar-lg') + '</div>' +
            '<nav class="toc">' + apartados.map((a, i) => '<a href="#ap-' + i + '" data-accion="irApartado" data-valor="' + i + '"><span class="tick' + (i < leidos ? ' on' : '') + '">' + (i < leidos ? I('check', 'icon-sm') : '') + '</span>' + esc(a.titulo) + '</a>').join('') + '</nav>' +
          '</div>' +
          '<div class="card">' +
            '<h3 style="margin-bottom:12px">Practica esta unidad</h3>' +
            '<a class="tool-btn" href="#/practicar/test/' + u.id + '"><span class="tool-icon" style="background:var(--primary-soft);color:var(--primary-strong)">' + I('practicar') + '</span><span><strong>Test</strong><small>Preguntas con corrección</small></span></a>' +
            '<a class="tool-btn" href="#/practicar/entrenador/' + b.id + '"><span class="tool-icon" style="background:var(--sun-soft);color:var(--sun-strong)">' + I('lapiz') + '</span><span><strong>Entrenador</strong><small>Respuesta escrita</small></span></a>' +
            '<a class="tool-btn" href="#/practicar/flashcards/' + b.id + '"><span class="tool-icon" style="background:#EFE7FB;color:var(--b-medidas)">' + I('tarjetas') + '</span><span><strong>Flashcards</strong><small>Conceptos clave</small></span></a>' +
          '</div>' +
          (sig ? '<a class="card card-link" href="#/tema/' + sig.id + '"><span class="eyebrow">Siguiente unidad</span><div class="row-between" style="margin-top:6px"><h4>U' + sig.n + ' · ' + esc(sig.titulo) + '</h4>' + I('flechaDer') + '</div></a>' : '') +
        '</aside>' +
      '</div>';
  }

  function temaTeoria(u, b, t, apartados) {
    return '<div class="lesson">' +
      (t ? '<div class="card"><h3 class="row" style="gap:8px;margin-bottom:10px">' + I('objetivo', 'icon-sm') + 'Qué vas a aprender</h3><ul style="display:grid;gap:8px">' + t.objetivos.map(o => '<li class="row" style="align-items:flex-start;color:var(--ink-2)"><span style="color:var(--ok)">' + I('check', 'icon-sm') + '</span>' + esc(o) + '</li>').join('') + '</ul></div>' : '') +
      apartados.map((a, i) => '<article class="card lesson-section" id="ap-' + i + '"><h2><span class="n" style="background:' + b.color + '">' + (i + 1) + '</span>' + esc(a.titulo) + '</h2>' + enriquecer(a.html) + '</article>').join('') +
      (t ? '<div class="card quickcheck" id="comprobacion"><span class="chip chip-primary">' + I('destello', 'icon-sm') + 'Comprueba lo aprendido</span><p class="session-q">' + esc(t.pregunta.enunciado) + '</p>' +
        '<div class="options" data-correcta="' + t.pregunta.correcta + '" data-explicacion="' + esc(t.pregunta.explicacion) + '">' +
        t.pregunta.opciones.map((o, i) => '<button class="option" data-accion="respuestaRapida" data-valor="' + i + '"><span class="letter">' + 'ABCD'[i] + '</span>' + esc(o) + '</button>').join('') +
        '</div><div class="qc-feedback"></div></div>' : '') +
    '</div>';
  }

  function temaPractica(u, b) {
    const n = D.preguntas.filter(p => p.unidad === u.id).length || D.preguntas.filter(p => p.bloque === b.id).length;
    return '<div class="grid grid-3">' +
      modo('practicar', 'Test de la unidad', n + ' preguntas con corrección inmediata y explicación.', '#/practicar/test/' + u.id, 'var(--primary-soft)', 'var(--primary-strong)') +
      modo('lapiz', 'Entrenador', 'Responde con tus palabras y compara con la respuesta modelo.', '#/practicar/entrenador/' + b.id, 'var(--sun-soft)', 'var(--sun-strong)') +
      modo('tarjetas', 'Flashcards', 'Memoriza los conceptos clave con tarjetas que se voltean.', '#/practicar/flashcards/' + b.id, '#EFE7FB', 'var(--b-medidas)') +
    '</div>';
  }

  function temaRecursos(u) {
    const r = [
      ['libro', 'Resumen de la unidad (PDF)', '2 páginas · imprimible'],
      ['play', 'Vídeo: ' + u.titulo, '6 min · explicación con ejemplos'],
      ['capas', 'Fichas de ejercicios', '3 fichas con soluciones'],
      ['destello', 'Reto de la semana', 'Problema para pensar en familia']
    ];
    return '<div class="card"><h3 style="margin-bottom:12px">Recursos de la unidad</h3>' + r.map(x => '<button class="tool-btn" data-accion="aviso" data-valor="Los recursos descargables no están disponibles en el prototipo."><span class="tool-icon" style="background:var(--surface-2);color:var(--ink-2)">' + I(x[0]) + '</span><span><strong>' + esc(x[1]) + '</strong><small>' + esc(x[2]) + '</small></span></button>').join('') + '</div>';
  }

  function modo(icono, titulo, texto, href, bg, fg, extra) {
    return '<a class="card card-link mode-card" href="' + href + '"><span class="tool-icon" style="background:' + bg + ';color:' + fg + '">' + I(icono, 'icon-lg') + '</span><h3>' + titulo + '</h3><p>' + texto + '</p>' + (extra || '') + '<span class="link">Empezar ' + I('flechaDer', 'icon-sm') + '</span></a>';
  }

  /* ---------- Pantalla: Practicar ---------- */
  function practicar() {
    return '' +
      '<div class="page-head"><div><span class="eyebrow">Herramientas de aprendizaje</span><h1>Practicar</h1><p>Elige cómo quieres repasar hoy. Todo lo que practiques cuenta para tu progreso.</p></div></div>' +
      '<div class="grid grid-3">' +
        modo('practicar', 'Test', 'Preguntas de opción múltiple con corrección al momento y explicación de cada respuesta.', '#/practicar/test', 'var(--primary-soft)', 'var(--primary-strong)', '<span class="chip">' + D.preguntas.length + ' preguntas</span>') +
        modo('lapiz', 'Entrenador', 'Escribe la respuesta con tus palabras, compárala con la respuesta modelo y valórate.', '#/practicar/entrenador', 'var(--sun-soft)', 'var(--sun-strong)', '<span class="chip">' + D.entrenador.length + ' retos</span>') +
        modo('tarjetas', 'Flashcards', 'Tarjetas de memoria para definiciones, fórmulas y trucos. Dales la vuelta y marca si te las sabes.', '#/practicar/flashcards', '#EFE7FB', 'var(--b-medidas)', '<span class="chip">' + D.flashcards.length + ' tarjetas</span>') +
      '</div>' +
      '<section class="section"><div class="section-head"><h2>Practicar por bloque</h2></div>' +
      '<div class="grid grid-4">' + D.bloques.map(b => {
        const n = D.preguntas.filter(p => p.bloque === b.id).length;
        return '<a class="card card-tight card-link" href="#/practicar/test/' + b.id + '"><div class="row"><span class="stat-icon" style="background:color-mix(in srgb,' + b.color + ' 14%, white);color:' + b.color + ';width:40px;height:40px;border-radius:12px">' + I(b.icono, 'icon-sm') + '</span><div><h4>' + esc(b.titulo) + '</h4><p class="muted" style="font-size:.82rem">' + n + ' preguntas</p></div></div></a>';
      }).join('') + '</div></section>';
  }

  /* ---------- Pantalla: Exámenes ---------- */
  function examenes() {
    const X = D.examenes;
    const notas = X.historial.map(h => h.nota);
    return '' +
      '<div class="page-head"><div><span class="eyebrow">Matemáticas · 6.º</span><h1>Exámenes</h1><p>Consulta tus próximas pruebas, haz simulacros y revisa tus resultados.</p></div></div>' +
      '<div class="grid grid-main">' +
        '<div class="stack">' +
          '<div class="card"><div class="card-head"><h2>Próximas pruebas</h2><span class="chip chip-coral">' + I('calendario', 'icon-sm') + X.proximos.length + ' programadas</span></div>' +
          X.proximos.map(x => '<div class="exam-card" style="padding:14px 0;border-top:1px solid var(--line)"><div class="exam-date"><span>' + x.mes + '</span><strong>' + x.dia + '</strong></div><div style="flex:1;min-width:0"><span class="chip" style="margin-bottom:6px">' + x.tipo + '</span><h3>' + esc(x.titulo) + '</h3><p class="muted" style="font-size:.86rem">' + x.preguntas + ' preguntas · ' + x.duracion + ' minutos</p></div><a class="btn btn-ghost btn-sm" href="#/practicar/test/' + x.bloque + '">Preparar</a></div>').join('') +
          '</div>' +
          '<div class="card"><div class="card-head"><h2>Simulacros</h2></div><div class="grid grid-2" style="gap:12px">' +
          X.simulacros.map(s => '<div class="card card-tight" style="box-shadow:none;display:flex;flex-direction:column;gap:10px"><div class="row"><span class="tool-icon" style="background:var(--ink);color:#fff">' + I('examen') + '</span><div><h3>' + esc(s.titulo) + '</h3><p class="muted" style="font-size:.85rem">' + s.preguntas + ' preguntas · ' + s.duracion + ' min</p></div></div><p class="ink-2" style="font-size:.92rem">' + esc(s.descripcion) + '</p><a class="btn btn-primary btn-sm" style="align-self:flex-start" href="#/examen/' + s.id + '">' + I('play', 'icon-sm') + 'Empezar</a></div>').join('') +
          '</div></div>' +
          '<div class="card"><div class="card-head"><h2>Historial</h2></div><table class="table"><thead><tr><th>Prueba</th><th class="hide-sm">Fecha</th><th class="hide-sm">Tiempo</th><th style="text-align:right">Nota</th></tr></thead><tbody>' +
          X.historial.map(h => '<tr><td><strong style="font-weight:600">' + esc(h.titulo) + '</strong></td><td class="hide-sm muted">' + h.fecha + '</td><td class="hide-sm muted">' + h.tiempo + '</td><td style="text-align:right"><span class="grade" style="color:' + (h.nota >= 9 ? 'var(--ok)' : h.nota >= 7 ? 'var(--primary-strong)' : 'var(--sun-strong)') + '">' + nota(h.nota) + '</span></td></tr>').join('') +
          '</tbody></table></div>' +
        '</div>' +
        '<aside class="stack">' +
          '<div class="card" style="text-align:center">' + '<div style="display:flex;justify-content:center">' + anillo(Math.round(media(notas) * 10), 'var(--primary)', nota(media(notas)), 'nota media', 130) + '</div>' +
          '<p class="ink-2" style="margin-top:12px;font-size:.92rem">Has mejorado <strong style="color:var(--ok)">+2,5 puntos</strong> desde el control de divisibilidad.</p></div>' +
          '<div class="card"><h3 style="margin-bottom:8px">Consejo para el próximo control</h3><p class="ink-2" style="font-size:.92rem">Repasa la división de fracciones: es donde más fallas en los tests de esta semana.</p><a class="btn btn-soft btn-block btn-sm" style="margin-top:14px" href="#/tema/u5">Ir a la Unidad 5</a></div>' +
        '</aside>' +
      '</div>';
  }

  /* ---------- Pantalla: Progreso ---------- */
  function graficoNotas() {
    const ps = D.progreso.notas, W = 520, H = 200, pl = 28, pr = 12, pt = 14, pb = 28;
    const x = i => pl + i * (W - pl - pr) / (ps.length - 1), y = v => pt + (10 - v) / 10 * (H - pt - pb);
    let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Evolución de las notas">';
    [0, 5, 10].forEach(v => { s += '<line class="grid-line" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="' + (pl - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + '</text>'; });
    const d = ps.map((p, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' ');
    s += '<path d="' + d + ' L' + x(ps.length - 1) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + 'Z" fill="var(--primary)" opacity=".08"/>';
    s += '<path d="' + d + '" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    ps.forEach((p, i) => { s += '<circle cx="' + x(i) + '" cy="' + y(p.v) + '" r="5" fill="#fff" stroke="var(--primary)" stroke-width="2.5"/><text x="' + x(i) + '" y="' + (y(p.v) - 12) + '" text-anchor="middle" style="fill:var(--ink);font-weight:650">' + nota(p.v) + '</text><text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + p.e + '</text>'; });
    return s + '</svg>';
  }

  function graficoMinutos() {
    const ds = D.progreso.minutosDia, W = 320, H = 170, pb = 24, max = 45;
    const bw = 26, gap = (W - ds.length * bw) / (ds.length + 1);
    let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Minutos de estudio por día">';
    ds.forEach((d, i) => {
      const h = d.m / max * (H - pb - 18), x = gap + i * (bw + gap), y = H - pb - h;
      s += '<rect x="' + x + '" y="' + (H - pb - (H - pb - 18)) + '" width="' + bw + '" height="' + (H - pb - 18) + '" rx="8" fill="var(--surface-2)"/>';
      s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="8" fill="' + (i === 2 ? 'var(--sun)' : 'var(--primary)') + '"/>';
      s += '<text x="' + (x + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + d.d + '</text>';
    });
    return s + '</svg>';
  }

  function progreso() {
    const P = D.progreso, a = D.alumno;
    const niveles = P.actividad.map(v => '<i class="l' + v + '"></i>').join('');
    return '' +
      '<div class="page-head"><div><span class="eyebrow">Seguimiento</span><h1>Tu progreso</h1><p>Así vas en Matemáticas. Los datos se actualizan cada vez que practicas.</p></div></div>' +
      '<div class="grid grid-4 keep-2">' +
        '<div class="card card-tight stat"><span class="stat-icon" style="background:var(--primary-soft);color:var(--primary-strong)">' + I('objetivo') + '</span><div><strong>41%</strong><span>Curso completado</span></div></div>' +
        '<div class="card card-tight stat"><span class="stat-icon" style="background:var(--ok-soft);color:var(--ok)">' + I('check') + '</span><div><strong>312</strong><span>Respuestas correctas</span></div></div>' +
        '<div class="card card-tight stat"><span class="stat-icon" style="background:var(--sun-soft);color:var(--sun-strong)">' + I('trofeo') + '</span><div><strong>3/6</strong><span>Logros</span></div></div>' +
        '<div class="card card-tight stat"><span class="stat-icon" style="background:var(--coral-soft);color:var(--coral-strong)">' + I('llama') + '</span><div><strong>' + a.racha + ' días</strong><span>Mejor racha: 11</span></div></div>' +
      '</div>' +
      '<div class="grid grid-2 section" style="margin-top:20px">' +
        '<div class="card"><div class="card-head"><h2>Dominio por bloque</h2></div>' +
          D.bloques.map(b => { const v = Math.round(media(D.unidades.filter(u => u.bloque === b.id).map(u => u.progreso))); return '<div class="mastery-row"><span>' + esc(b.titulo.split(' y ')[0]) + '</span>' + barra(v, b.color, 'bar-lg') + '<span class="num">' + v + '%</span></div>'; }).join('') +
        '</div>' +
        '<div class="card"><div class="card-head"><h2>Evolución de las notas</h2><span class="chip chip-ok">' + I('progreso', 'icon-sm') + 'Subiendo</span></div>' + graficoNotas() + '</div>' +
      '</div>' +
      '<div class="grid grid-2 section" style="margin-top:20px">' +
        '<div class="card"><div class="card-head"><h2>Tiempo de estudio</h2><span class="muted num" style="font-size:.9rem">Esta semana: ' + Math.floor(a.minutosSemana / 60) + ' h ' + (a.minutosSemana % 60) + ' min</span></div>' + graficoMinutos() + '</div>' +
        '<div class="card"><div class="card-head"><h2>Actividad</h2><span class="muted" style="font-size:.9rem">Últimas 5 semanas</span></div><div class="heat-days"><span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span></div><div class="heat">' + niveles + '</div>' +
        '<div class="row" style="justify-content:flex-end;gap:6px;margin-top:12px;font-size:.78rem" aria-hidden="true"><span class="muted">Menos</span><div class="heat" style="grid-template-columns:repeat(5,14px)"><i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i></div><span class="muted">Más</span></div></div>' +
      '</div>' +
      '<section class="section"><div class="section-head"><h2>Logros</h2></div><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px">' +
        P.logros.map(l => '<div class="achv' + (l.ok ? '' : ' is-locked') + '"><span class="achv-medal" style="background:color-mix(in srgb,' + l.color + ' 16%, white);color:' + l.color + '">' + I(l.ok ? l.icono : 'candado', 'icon-lg') + '</span><strong>' + esc(l.titulo) + '</strong><small>' + esc(l.texto) + '</small></div>').join('') +
      '</div></section>';
  }

  EK.vistas = { inicio, biblioteca, asignatura, tema, temaTeoria, temaPractica, temaRecursos, practicar, examenes, progreso };
})(window);
