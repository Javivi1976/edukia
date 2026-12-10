/* EDUKIA · datos ficticios del prototipo (sin conexión a ningún servicio) */
window.EK_DATOS = {
  alumno: {
    nombre: 'Tino', apellidos: 'Martín Ortega', iniciales: 'TM',
    curso: '6.º de Primaria', grupo: '6.º B', centro: 'CEIP Los Almendros',
    racha: 6, xpHoy: 35, metaXp: 50, nivel: 7, xpNivel: 1340, xpSiguiente: 1600,
    minutosSemana: 186
  },

  asignaturas: [
    { id: 'matematicas', titulo: 'Matemáticas', icono: 'objetivo', color: 'var(--b-numeros)', unidades: 15, progreso: 41, estado: 'activa', profe: 'Prof. Andrés Gil' },
    { id: 'lengua', titulo: 'Lengua Castellana', icono: 'lapiz', color: 'var(--b-fracciones)', unidades: 12, progreso: 0, estado: 'pronto' },
    { id: 'ciencias', titulo: 'Ciencias de la Naturaleza', icono: 'hoja', color: 'var(--b-geometria)', unidades: 9, progreso: 0, estado: 'pronto' },
    { id: 'sociales', titulo: 'Ciencias Sociales', icono: 'mundo', color: 'var(--b-decimales)', unidades: 9, progreso: 0, estado: 'pronto' },
    { id: 'ingles', titulo: 'Inglés', icono: 'idioma', color: 'var(--b-porcentajes)', unidades: 8, progreso: 0, estado: 'pronto' },
    { id: 'artistica', titulo: 'Educación Artística', icono: 'paleta', color: 'var(--b-medidas)', unidades: 6, progreso: 0, estado: 'pronto' }
  ],

  bloques: [
    { id: 'numeros', titulo: 'Números y operaciones', color: 'var(--b-numeros)', icono: 'capas' },
    { id: 'fracciones', titulo: 'Fracciones', color: 'var(--b-fracciones)', icono: 'pizza' },
    { id: 'decimales', titulo: 'Números decimales', color: 'var(--b-decimales)', icono: 'regla' },
    { id: 'porcentajes', titulo: 'Porcentajes y proporcionalidad', color: 'var(--b-porcentajes)', icono: 'porcentaje' },
    { id: 'medidas', titulo: 'Magnitudes y medida', color: 'var(--b-medidas)', icono: 'regla' },
    { id: 'geometria', titulo: 'Geometría', color: 'var(--b-geometria)', icono: 'compas' },
    { id: 'estadistica', titulo: 'Estadística y probabilidad', color: 'var(--b-estadistica)', icono: 'progreso' }
  ],

  // estado: hecho | curso | pendiente
  unidades: [
    { id: 'u1', n: 1, bloque: 'numeros', titulo: 'Números naturales hasta los millones', resumen: 'Lectura, escritura, valor posicional y redondeo.', progreso: 100, estado: 'hecho', min: 40 },
    { id: 'u2', n: 2, bloque: 'numeros', titulo: 'Potencias y raíz cuadrada', resumen: 'Cuadrados, cubos, potencias de 10 y raíces exactas.', progreso: 100, estado: 'hecho', min: 45 },
    { id: 'u3', n: 3, bloque: 'numeros', titulo: 'Divisibilidad: m.c.m. y m.c.d.', resumen: 'Múltiplos, divisores, primos y problemas de reparto.', progreso: 85, estado: 'curso', min: 50 },
    { id: 'u4', n: 4, bloque: 'fracciones', titulo: 'Fracciones equivalentes y comparación', resumen: 'Amplificar, simplificar y ordenar fracciones.', progreso: 100, estado: 'hecho', min: 40 },
    { id: 'u5', n: 5, bloque: 'fracciones', titulo: 'Operaciones con fracciones', resumen: 'Sumar, restar, multiplicar y dividir fracciones.', progreso: 60, estado: 'curso', min: 55 },
    { id: 'u6', n: 6, bloque: 'decimales', titulo: 'Los números decimales', resumen: 'Décimas, centésimas, milésimas y comparación.', progreso: 70, estado: 'curso', min: 40 },
    { id: 'u7', n: 7, bloque: 'decimales', titulo: 'Operaciones con decimales', resumen: 'Suma, resta, multiplicación y división con decimales.', progreso: 20, estado: 'curso', min: 50 },
    { id: 'u8', n: 8, bloque: 'porcentajes', titulo: 'Porcentajes', resumen: 'Calcular porcentajes, descuentos y aumentos.', progreso: 35, estado: 'curso', min: 45 },
    { id: 'u9', n: 9, bloque: 'porcentajes', titulo: 'Proporcionalidad y escalas', resumen: 'Regla de tres, magnitudes proporcionales y planos.', progreso: 0, estado: 'pendiente', min: 45 },
    { id: 'u10', n: 10, bloque: 'medidas', titulo: 'Longitud, masa y capacidad', resumen: 'Unidades del sistema métrico y cambios de unidad.', progreso: 0, estado: 'pendiente', min: 40 },
    { id: 'u11', n: 11, bloque: 'medidas', titulo: 'Superficie y tiempo', resumen: 'm², hectáreas, horas, minutos y segundos.', progreso: 0, estado: 'pendiente', min: 40 },
    { id: 'u12', n: 12, bloque: 'geometria', titulo: 'Ángulos y polígonos', resumen: 'Medir y clasificar ángulos, triángulos y cuadriláteros.', progreso: 50, estado: 'curso', min: 45 },
    { id: 'u13', n: 13, bloque: 'geometria', titulo: 'Circunferencia y círculo', resumen: 'Elementos, longitud de la circunferencia y número π.', progreso: 0, estado: 'pendiente', min: 40 },
    { id: 'u14', n: 14, bloque: 'geometria', titulo: 'Áreas y cuerpos geométricos', resumen: 'Áreas de figuras planas, prismas y pirámides.', progreso: 0, estado: 'pendiente', min: 55 },
    { id: 'u15', n: 15, bloque: 'estadistica', titulo: 'Estadística y probabilidad', resumen: 'Media, moda, mediana, gráficos y sucesos.', progreso: 0, estado: 'pendiente', min: 45 }
  ],

  // Contenido completo de ejemplo para algunas unidades
  temas: {
    u5: {
      objetivos: ['Sumar y restar fracciones con igual y distinto denominador.', 'Multiplicar y dividir fracciones.', 'Resolver problemas de la vida diaria con fracciones.'],
      apartados: [
        { titulo: 'Sumar y restar con el mismo denominador', html:
          '<p>Cuando dos fracciones tienen el <strong>mismo denominador</strong>, se suman (o restan) los numeradores y se deja el mismo denominador.</p>' +
          '<div class="formula"><span class="frac"><span>2</span><span>7</span></span> + <span class="frac"><span>3</span><span>7</span></span> = <span class="frac"><span>5</span><span>7</span></span></div>' +
          '<figure class="visual">[[barra:2:7:var(--b-fracciones)]][[barra:3:7:var(--b-decimales)]][[barra:5:7:var(--b-geometria)]]<figcaption>2 partes de 7 más 3 partes de 7 son 5 partes de 7.</figcaption></figure>' },
        { titulo: 'Sumar y restar con distinto denominador', html:
          '<p>Si los denominadores son distintos, primero buscamos fracciones <strong>equivalentes</strong> con un denominador común. El más cómodo es el <strong>mínimo común múltiplo</strong> de los denominadores.</p>' +
          '<ol class="steps"><li>Calcula el m.c.m. de los denominadores: m.c.m.(4, 6) = 12.</li><li>Transforma cada fracción: 3/4 = 9/12 y 1/6 = 2/12.</li><li>Suma los numeradores: 9/12 + 2/12 = 11/12.</li></ol>' +
          '<div class="formula"><span class="frac"><span>3</span><span>4</span></span> + <span class="frac"><span>1</span><span>6</span></span> = <span class="frac"><span>9</span><span>12</span></span> + <span class="frac"><span>2</span><span>12</span></span> = <span class="frac"><span>11</span><span>12</span></span></div>' +
          '<div class="callout callout-warn">[[i:alerta]]<div><h4>Error frecuente</h4><p>No se suman los denominadores: 1/2 + 1/3 no es 2/5. Comprueba: 1/2 ya es más que 2/5.</p></div></div>' },
        { titulo: 'Multiplicar fracciones', html:
          '<p>Para multiplicar fracciones se multiplican los numeradores entre sí y los denominadores entre sí. Al final, <strong>simplifica</strong> si se puede.</p>' +
          '<div class="formula"><span class="frac"><span>2</span><span>3</span></span> × <span class="frac"><span>3</span><span>5</span></span> = <span class="frac"><span>6</span><span>15</span></span> = <span class="frac"><span>2</span><span>5</span></span></div>' +
          '<div class="callout callout-tip">[[i:bombilla]]<div><h4>Truco</h4><p>«Los 2/3 de 3/5» es lo mismo que 2/3 × 3/5. La palabra «de» suele indicar una multiplicación.</p></div></div>' },
        { titulo: 'Dividir fracciones', html:
          '<p>Para dividir, se multiplica la primera fracción por la <strong>inversa</strong> de la segunda (se le da la vuelta). También se puede hacer «en cruz».</p>' +
          '<div class="formula"><span class="frac"><span>3</span><span>4</span></span> : <span class="frac"><span>2</span><span>5</span></span> = <span class="frac"><span>3</span><span>4</span></span> × <span class="frac"><span>5</span><span>2</span></span> = <span class="frac"><span>15</span><span>8</span></span></div>' +
          '<div class="callout callout-key">[[i:estrella]]<div><h4>Ejemplo resuelto</h4><p>Una botella tiene 3/4 de litro de zumo. ¿Cuántos vasos de 1/8 de litro se llenan? 3/4 : 1/8 = 24/4 = <strong>6 vasos</strong>.</p></div></div>' }
      ],
      pregunta: { enunciado: '¿Cuánto es 1/2 + 1/4?', opciones: ['2/6', '3/4', '2/4', '1/8'], correcta: 1, explicacion: 'm.c.m.(2, 4) = 4. Entonces 1/2 = 2/4, y 2/4 + 1/4 = 3/4.' }
    },
    u8: {
      objetivos: ['Entender el porcentaje como una fracción de denominador 100.', 'Calcular el porcentaje de una cantidad.', 'Aplicar descuentos y aumentos.'],
      apartados: [
        { titulo: '¿Qué es un porcentaje?', html:
          '<p>Un porcentaje indica cuántas partes de cada <strong>100</strong> tomamos. El 25 % significa 25 de cada 100, es decir, la fracción 25/100 o el decimal 0,25.</p>' +
          '<figure class="visual">[[cuadricula:25]]<figcaption>25 de 100 cuadrados coloreados: el 25 %.</figcaption></figure>' },
        { titulo: 'Calcular el porcentaje de una cantidad', html:
          '<p>Para calcular el tanto por ciento de una cantidad, se <strong>multiplica la cantidad por el porcentaje y se divide entre 100</strong>.</p>' +
          '<div class="formula">20 % de 80 = 80 × 20 : 100 = 16</div>' +
          '<div class="callout callout-tip">[[i:bombilla]]<div><h4>Atajos útiles</h4><p>50 % es la mitad, 25 % es la cuarta parte y 10 % es dividir entre 10.</p></div></div>' },
        { titulo: 'Descuentos y aumentos', html:
          '<p>En un <strong>descuento</strong> se resta el porcentaje al precio; en un <strong>aumento</strong>, se suma.</p>' +
          '<div class="callout callout-key">[[i:estrella]]<div><h4>Ejemplo resuelto</h4><p>Unas zapatillas cuestan 60 € y tienen un 15 % de descuento. 15 % de 60 = 9 €. Precio final: 60 − 9 = <strong>51 €</strong>.</p></div></div>' +
          '<div class="callout callout-warn">[[i:alerta]]<div><h4>Error frecuente</h4><p>Un 10 % de descuento y después otro 10 % no es un 20 %: el segundo se calcula sobre un precio ya rebajado.</p></div></div>' }
      ],
      pregunta: { enunciado: 'Un libro cuesta 40 € y tiene un 25 % de descuento. ¿Cuánto pagas?', opciones: ['15 €', '30 €', '35 €', '10 €'], correcta: 1, explicacion: '25 % de 40 es la cuarta parte: 10 €. 40 − 10 = 30 €.' }
    },
    u12: {
      objetivos: ['Medir ángulos con el transportador.', 'Clasificar ángulos y triángulos.', 'Saber que los ángulos de un triángulo suman 180°.'],
      apartados: [
        { titulo: 'Tipos de ángulos', html:
          '<p>Según su abertura, un ángulo puede ser <strong>agudo</strong> (menos de 90°), <strong>recto</strong> (90°), <strong>obtuso</strong> (entre 90° y 180°) o <strong>llano</strong> (180°).</p>' +
          '<figure class="visual">[[angulo:50:Agudo]][[angulo:90:Recto]][[angulo:130:Obtuso]][[angulo:180:Llano]]<figcaption>Clasificación de ángulos según su abertura.</figcaption></figure>' },
        { titulo: 'Los ángulos de un triángulo', html:
          '<p>En cualquier triángulo, la suma de sus tres ángulos es siempre <strong>180°</strong>.</p>' +
          '<div class="formula">Â + B̂ + Ĉ = 180°</div>' +
          '<div class="callout callout-key">[[i:estrella]]<div><h4>Ejemplo resuelto</h4><p>Si dos ángulos miden 60° y 70°, el tercero mide 180° − 60° − 70° = <strong>50°</strong>.</p></div></div>' }
      ],
      pregunta: { enunciado: 'Un ángulo de 135° es…', opciones: ['Agudo', 'Recto', 'Obtuso', 'Llano'], correcta: 2, explicacion: 'Está entre 90° y 180°, así que es obtuso.' }
    }
  },

  // Banco de preguntas tipo test
  preguntas: [
    { id: 'p1', unidad: 'u5', bloque: 'fracciones', enunciado: '¿Cuál es el resultado de 2/5 + 1/5?', opciones: ['3/10', '3/5', '2/25', '1/5'], correcta: 1, explicacion: 'Mismo denominador: se suman los numeradores. 2 + 1 = 3, así que 3/5.' },
    { id: 'p2', unidad: 'u5', bloque: 'fracciones', enunciado: '¿Cuánto es 2/3 × 3/4?', opciones: ['6/7', '5/12', '1/2', '8/9'], correcta: 2, explicacion: '2 × 3 = 6 y 3 × 4 = 12. 6/12 simplificado es 1/2.' },
    { id: 'p3', unidad: 'u5', bloque: 'fracciones', enunciado: 'Marta se come 1/4 de una pizza y Pablo 2/8. ¿Qué parte se han comido entre los dos?', opciones: ['3/12', '1/2', '3/8', '1/4'], correcta: 1, explicacion: '2/8 = 1/4. Entonces 1/4 + 1/4 = 2/4 = 1/2.' },
    { id: 'p4', unidad: 'u4', bloque: 'fracciones', enunciado: '¿Qué fracción es equivalente a 3/4?', opciones: ['6/8', '4/3', '3/8', '6/4'], correcta: 0, explicacion: 'Multiplicando numerador y denominador por 2: 3/4 = 6/8.' },
    { id: 'p5', unidad: 'u5', bloque: 'fracciones', enunciado: '¿Cuánto es 3/4 : 1/2?', opciones: ['3/8', '3/2', '4/6', '1/4'], correcta: 1, explicacion: '3/4 × 2/1 = 6/4 = 3/2.' },
    { id: 'p6', unidad: 'u6', bloque: 'decimales', enunciado: '¿Qué número es mayor?', opciones: ['0,8', '0,75', '0,09', '0,705'], correcta: 0, explicacion: 'Comparando décimas: 0,8 tiene 8 décimas, más que los demás.' },
    { id: 'p7', unidad: 'u7', bloque: 'decimales', enunciado: '¿Cuánto es 3,5 × 10?', opciones: ['0,35', '3,50', '35', '350'], correcta: 2, explicacion: 'Al multiplicar por 10, la coma se desplaza un lugar a la derecha: 35.' },
    { id: 'p8', unidad: 'u7', bloque: 'decimales', enunciado: '¿Cuánto es 4,2 + 1,35?', opciones: ['5,55', '5,37', '4,55', '6,55'], correcta: 0, explicacion: 'Alinea las comas: 4,20 + 1,35 = 5,55.' },
    { id: 'p9', unidad: 'u8', bloque: 'porcentajes', enunciado: '¿Cuánto es el 10 % de 250?', opciones: ['2,5', '25', '10', '240'], correcta: 1, explicacion: 'El 10 % es dividir entre 10: 250 : 10 = 25.' },
    { id: 'p10', unidad: 'u8', bloque: 'porcentajes', enunciado: 'Una camiseta de 20 € tiene un 50 % de descuento. ¿Cuál es su precio final?', opciones: ['15 €', '10 €', '5 €', '19,50 €'], correcta: 1, explicacion: 'El 50 % es la mitad: 20 − 10 = 10 €.' },
    { id: 'p11', unidad: 'u8', bloque: 'porcentajes', enunciado: 'En una clase de 25 alumnos, 5 llevan gafas. ¿Qué porcentaje es?', opciones: ['5 %', '20 %', '25 %', '50 %'], correcta: 1, explicacion: '5/25 = 1/5 = 20/100 = 20 %.' },
    { id: 'p12', unidad: 'u12', bloque: 'geometria', enunciado: 'Dos ángulos de un triángulo miden 45° y 85°. ¿Cuánto mide el tercero?', opciones: ['40°', '50°', '60°', '130°'], correcta: 1, explicacion: '180° − 45° − 85° = 50°.' },
    { id: 'p13', unidad: 'u12', bloque: 'geometria', enunciado: '¿Cómo se llama un triángulo con los tres lados iguales?', opciones: ['Isósceles', 'Escaleno', 'Equilátero', 'Rectángulo'], correcta: 2, explicacion: 'Equilátero: tres lados y tres ángulos iguales (60° cada uno).' },
    { id: 'p14', unidad: 'u14', bloque: 'geometria', enunciado: '¿Cuál es el área de un rectángulo de 8 cm de base y 5 cm de altura?', opciones: ['13 cm²', '26 cm²', '40 cm²', '45 cm²'], correcta: 2, explicacion: 'Área = base × altura = 8 × 5 = 40 cm².' },
    { id: 'p15', unidad: 'u10', bloque: 'medidas', enunciado: '¿Cuántos centímetros son 2,5 metros?', opciones: ['25 cm', '250 cm', '2500 cm', '0,25 cm'], correcta: 1, explicacion: '1 m = 100 cm, así que 2,5 × 100 = 250 cm.' },
    { id: 'p16', unidad: 'u10', bloque: 'medidas', enunciado: '¿Cuántos gramos son 3 kg?', opciones: ['30 g', '300 g', '3000 g', '0,3 g'], correcta: 2, explicacion: '1 kg = 1000 g, así que 3 kg = 3000 g.' },
    { id: 'p17', unidad: 'u11', bloque: 'medidas', enunciado: '¿Cuántos minutos hay en 2 horas y cuarto?', opciones: ['125', '135', '145', '215'], correcta: 1, explicacion: '2 h = 120 min y un cuarto de hora = 15 min: 135 min.' },
    { id: 'p18', unidad: 'u2', bloque: 'numeros', enunciado: '¿Cuánto es 5³?', opciones: ['15', '25', '125', '53'], correcta: 2, explicacion: '5³ = 5 × 5 × 5 = 125.' },
    { id: 'p19', unidad: 'u3', bloque: 'numeros', enunciado: '¿Cuál es el m.c.m. de 4 y 6?', opciones: ['2', '12', '24', '10'], correcta: 1, explicacion: 'Múltiplos de 4: 4, 8, 12… Múltiplos de 6: 6, 12… El menor común es 12.' },
    { id: 'p20', unidad: 'u15', bloque: 'estadistica', enunciado: '¿Cuál es la media de 4, 6 y 8?', opciones: ['5', '6', '7', '18'], correcta: 1, explicacion: '(4 + 6 + 8) : 3 = 18 : 3 = 6.' }
  ],

  // Entrenador: preguntas de respuesta abierta
  entrenador: [
    { id: 'e1', bloque: 'fracciones', pregunta: 'Explica con tus palabras cómo se suman dos fracciones con distinto denominador.', respuesta: 'Se busca un denominador común (el m.c.m. de los denominadores), se transforman las fracciones en equivalentes con ese denominador y se suman los numeradores, dejando el denominador común. Al final se simplifica si se puede.' },
    { id: 'e2', bloque: 'porcentajes', pregunta: 'Un abrigo de 80 € sube un 10 %. ¿Cuánto cuesta ahora? Explica los pasos.', respuesta: '10 % de 80 = 8 €. Como es un aumento, se suma: 80 + 8 = 88 €.' },
    { id: 'e3', bloque: 'decimales', pregunta: '¿Por qué 0,5 y 0,50 son el mismo número?', respuesta: 'Porque 0,5 son 5 décimas y 0,50 son 50 centésimas, y 50 centésimas equivalen a 5 décimas. Añadir ceros a la derecha de la parte decimal no cambia el valor.' },
    { id: 'e4', bloque: 'geometria', pregunta: '¿Puede un triángulo tener dos ángulos obtusos? Razona la respuesta.', respuesta: 'No. Dos ángulos obtusos sumarían más de 180°, y los tres ángulos de un triángulo suman exactamente 180°.' },
    { id: 'e5', bloque: 'medidas', pregunta: 'Escribe 3 km 250 m en metros y explica cómo lo calculas.', respuesta: '1 km = 1000 m, así que 3 km = 3000 m. Sumando 250 m: 3250 m.' },
    { id: 'e6', bloque: 'numeros', pregunta: '¿Qué diferencia hay entre el m.c.m. y el m.c.d.? Pon un ejemplo de cuándo usar cada uno.', respuesta: 'El m.c.m. es el menor múltiplo común (sirve para saber cuándo coinciden dos sucesos que se repiten). El m.c.d. es el mayor divisor común (sirve para repartir en grupos iguales lo más grandes posible).' }
  ],

  // Flashcards
  flashcards: [
    { id: 'f1', bloque: 'fracciones', frente: 'Fracción irreducible', reverso: 'La que no se puede simplificar más: numerador y denominador no tienen divisores comunes salvo el 1. Ejemplo: 3/7.' },
    { id: 'f2', bloque: 'fracciones', frente: 'Fracciones equivalentes', reverso: 'Fracciones que representan la misma cantidad, como 1/2, 2/4 y 4/8.' },
    { id: 'f3', bloque: 'fracciones', frente: 'Fracción inversa de 3/5', reverso: '5/3. Se intercambian numerador y denominador.' },
    { id: 'f4', bloque: 'decimales', frente: '¿Cuántas milésimas hay en una décima?', reverso: '100 milésimas. 0,1 = 0,100.' },
    { id: 'f5', bloque: 'decimales', frente: 'Dividir un decimal entre 100', reverso: 'Se desplaza la coma dos lugares a la izquierda. 45,6 : 100 = 0,456.' },
    { id: 'f6', bloque: 'porcentajes', frente: '50 %, 25 % y 10 % como fracción', reverso: '50 % = 1/2 · 25 % = 1/4 · 10 % = 1/10.' },
    { id: 'f7', bloque: 'porcentajes', frente: 'Fórmula del porcentaje de una cantidad', reverso: 'Cantidad × porcentaje : 100.' },
    { id: 'f8', bloque: 'geometria', frente: 'Ángulo obtuso', reverso: 'El que mide más de 90° y menos de 180°.' },
    { id: 'f9', bloque: 'geometria', frente: 'Suma de los ángulos de un cuadrilátero', reverso: '360°.' },
    { id: 'f10', bloque: 'geometria', frente: 'Longitud de la circunferencia', reverso: 'L = 2 × π × r (π ≈ 3,14).' },
    { id: 'f11', bloque: 'medidas', frente: '1 hectárea (ha) equivale a…', reverso: '10 000 m², un cuadrado de 100 m de lado.' },
    { id: 'f12', bloque: 'numeros', frente: 'Número primo', reverso: 'El que solo tiene dos divisores: 1 y él mismo. Ejemplos: 2, 3, 5, 7, 11.' }
  ],

  examenes: {
    proximos: [
      { id: 'x1', titulo: 'Control Unidad 5 · Operaciones con fracciones', fecha: '16 dic', dia: '16', mes: 'dic', duracion: 30, preguntas: 10, bloque: 'fracciones', tipo: 'Control de unidad' },
      { id: 'x2', titulo: 'Evaluación del 1.er trimestre', fecha: '19 dic', dia: '19', mes: 'dic', duracion: 45, preguntas: 20, bloque: 'numeros', tipo: 'Evaluación' }
    ],
    simulacros: [
      { id: 's1', titulo: 'Simulacro rápido', descripcion: '10 preguntas variadas de todo lo estudiado.', preguntas: 10, duracion: 15 },
      { id: 's2', titulo: 'Simulacro de fracciones y decimales', descripcion: 'Prepárate para el control de la Unidad 5.', preguntas: 8, duracion: 12, bloques: ['fracciones', 'decimales'] }
    ],
    historial: [
      { titulo: 'Control Unidad 4 · Fracciones equivalentes', fecha: '28 nov', nota: 9.0, tiempo: '22 min' },
      { titulo: 'Simulacro rápido', fecha: '25 nov', nota: 7.0, tiempo: '13 min' },
      { titulo: 'Control Unidad 3 · Divisibilidad', fecha: '14 nov', nota: 6.5, tiempo: '27 min' },
      { titulo: 'Control Unidad 2 · Potencias', fecha: '31 oct', nota: 8.5, tiempo: '24 min' },
      { titulo: 'Control Unidad 1 · Números naturales', fecha: '17 oct', nota: 8.0, tiempo: '25 min' }
    ]
  },

  progreso: {
    notas: [ { e: '17 oct', v: 8.0 }, { e: '31 oct', v: 8.5 }, { e: '14 nov', v: 6.5 }, { e: '25 nov', v: 7.0 }, { e: '28 nov', v: 9.0 } ],
    minutosDia: [ { d: 'L', m: 32 }, { d: 'M', m: 18 }, { d: 'X', m: 41 }, { d: 'J', m: 25 }, { d: 'V', m: 38 }, { d: 'S', m: 12 }, { d: 'D', m: 20 } ],
    actividad: [0,1,2,0,3,1,0, 2,3,1,2,0,1,1, 3,2,2,4,1,0,2, 1,3,2,3,2,1,0, 2,4,3,2,3,1,2],
    logros: [
      { titulo: 'Primeros pasos', texto: 'Completa tu primera lección', icono: 'play', color: 'var(--primary)', ok: true },
      { titulo: 'Racha de 5 días', texto: 'Estudia 5 días seguidos', icono: 'llama', color: 'var(--coral)', ok: true },
      { titulo: 'Maestro de fracciones', texto: 'Termina el bloque de fracciones', icono: 'pizza', color: 'var(--b-fracciones)', ok: false },
      { titulo: 'Sobresaliente', texto: 'Saca un 9 o más en un control', icono: 'trofeo', color: 'var(--sun-strong)', ok: true },
      { titulo: 'Memoria de elefante', texto: 'Domina 50 flashcards', icono: 'tarjetas', color: 'var(--b-medidas)', ok: false },
      { titulo: 'Racha de 30 días', texto: 'Estudia 30 días seguidos', icono: 'estrella', color: 'var(--sun)', ok: false }
    ]
  },

  plan: [
    { titulo: 'Repasa: dividir fracciones', meta: 'Unidad 5 · 8 min', tipo: 'Teoría', hecho: true, ir: '#/tema/u5' },
    { titulo: 'Test de porcentajes', meta: '10 preguntas · 6 min', tipo: 'Test', hecho: false, ir: '#/practicar/test/porcentajes' },
    { titulo: 'Flashcards de geometría', meta: '6 tarjetas · 4 min', tipo: 'Flashcards', hecho: false, ir: '#/practicar/flashcards/geometria' }
  ]
};
