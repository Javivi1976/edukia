/* EDUKIA · juego de iconos propio (trazo 24×24, sin dependencias) */
(function (global) {
  const P = {
    inicio: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
    biblioteca: '<rect x="4" y="4" width="4" height="16" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><path d="m16.2 5.4 3.4-.9 3 14.9-3.4.9z" transform="translate(-2.4 .2)"/>',
    libro: '<path d="M12 6.5C10.3 5 8 4.5 4 4.5v14c4 0 6.3.5 8 2 1.7-1.5 4-2 8-2v-14c-4 0-6.3.5-8 2z"/><path d="M12 6.5v14"/>',
    practicar: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
    examen: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="m8.5 11 1.5 1.5 3-3"/><path d="M8.5 16.5h7"/>',
    progreso: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="m7.5 15 3.5-4 3 2.5 5-6"/>',
    llama: '<path d="M12 21c-3.6 0-6-2.4-6-5.6 0-2.6 1.5-4.4 3-6 .3 1.6 1 2.6 2 3 0-3 1.5-6 4-8.4.3 3 1.3 4.6 2.4 6.2.9 1.3 1.6 2.6 1.6 4.6 0 3.6-3 6.2-7 6.2z"/>',
    rayo: '<path d="M13 3 5.5 13.5H11L10 21l8-11h-5.5z"/>',
    estrella: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
    reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    flechaDer: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    flechaIzq: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    chevronDer: '<path d="m9 6 6 6-6 6"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    bombilla: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    alerta: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4"/><circle cx="12" cy="16.8" r=".6" fill="currentColor"/>',
    trofeo: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5v1.5A3.5 3.5 0 0 0 8.5 11M16 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 13v4"/><path d="M8.5 20h7l-1-3h-5z"/>',
    buscar: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    repetir: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
    girar: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v4.5h-4.5"/>',
    candado: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    calendario: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    destello: '<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M19 15.5c.2 1.6 1 2.4 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.1 2.3-.9 2.5-2.5z"/>',
    lapiz: '<path d="m15 5 4 4L9 19H5v-4z"/><path d="m13 7 4 4"/>',
    tarjetas: '<rect x="3.5" y="7" width="12" height="13" rx="2"/><path d="M8 4.5h10.5a2 2 0 0 1 2 2V17"/>',
    capas: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5"/><path d="m3.5 16.5 8.5 4.5 8.5-4.5"/>',
    usuario: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    bandera: '<path d="M5 21V4"/><path d="M5 4.5h11l-2 3.5 2 3.5H5"/>',
    objetivo: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3"/><circle cx="12" cy="12" r="2.5"/>',
    regla: '<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6 8v3M9.5 8v4.5M13 8v3M16.5 8v4.5"/>',
    compas: '<circle cx="12" cy="5" r="1.8"/><path d="m11 6.6-5 13.4M13 6.6l5 13.4"/><path d="M7.5 15.5h9"/>',
    porcentaje: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    pizza: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    puntos: '<circle cx="6" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18" cy="12" r="1.3" fill="currentColor"/>',
    idioma: '<path d="M4 6h9M8.5 4v2M6 6c0 3.5 2.5 6.5 6 8M11 6c0 3.5-2.5 6.5-6 8"/><path d="m13 20 3.5-8 3.5 8M14.2 17.3h4.6"/>',
    hoja: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15z"/><path d="M5 19 14 10"/>',
    mundo: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.3 3.6 5.2 3.6 8.5s-1.1 6.2-3.6 8.5c-2.5-2.3-3.6-5.2-3.6-8.5S9.5 5.8 12 3.5z"/>',
    paleta: '<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.2 0 1.8-.9 1.4-2-.4-1.2.4-2.2 1.6-2.2h2.2a3.3 3.3 0 0 0 3.3-3.3c0-5.3-3.8-9.5-8.5-9.5z"/><circle cx="7.8" cy="11" r="1" fill="currentColor"/><circle cx="10.5" cy="7.3" r="1" fill="currentColor"/><circle cx="15" cy="7.8" r="1" fill="currentColor"/>',
    musica: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    pelota: '<circle cx="12" cy="12" r="8.5"/><path d="M3.8 9.5c3.5 1 6.5 3.5 8 7.5M12 3.5c1 3.5.6 7-1.6 10M20.3 10.5c-3.6.6-6.5 2.4-8.4 5"/>'
  };

  function icon(nombre, clase) {
    const c = 'icon' + (clase ? ' ' + clase : '');
    return '<svg class="' + c + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[nombre] || P.puntos) + '</svg>';
  }

  global.EK_ICON = icon;
})(window);
