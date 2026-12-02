const generos = ['Todas', 'Terror', 'Aventura', 'Fantasía', 'Misterio', 'Romance', 'Ciencia ficción'];
const ordenes = [         
  { clave: 'populares', texto: 'Populares' },
  { clave: 'recientes', texto: 'Recientes' },
  { clave: 'valoradas', texto: 'Mejor valoradas' },
];
const historias = [ 
  { id: 1, titulo: 'La casa del lago', genero: 'Terror', autor: '@lucia', lecturas: 900, fecha: 5, nota: 4.1, colores: ['#3b2550', '#8a2b4a'] },
  { id: 2, titulo: 'El último tren', genero: 'Misterio', autor: '@marcos.dev', lecturas: 1200, fecha: 4, nota: 4.5, colores: ['#17484d', '#2f6f6f'] },
  { id: 3, titulo: 'Reino de ceniza', genero: 'Fantasía', autor: '@aitana', lecturas: 1500, fecha: 3, nota: 4.7, colores: ['#6b2a10', '#c0601e'] },
  { id: 4, titulo: 'Cartas a Marte', genero: 'Ciencia ficción', autor: '@nico', lecturas: 700, fecha: 6, nota: 4.3, colores: ['#12306b', '#2a52a0'] },
  { id: 5, titulo: 'Ecos del bosque', genero: 'Fantasía', autor: '@rocio', lecturas: 300, fecha: 2, nota: 3.9 },
];
const historial = [                                    
  { titulo: 'La casa del lago', cuando: 'Hace 2 h' },
  { titulo: 'Cartas a Marte', cuando: 'Ayer' },
  { titulo: 'El último tren', cuando: 'Hace 3 días' },
  { titulo: 'Sombras en el faro', cuando: 'Hace 1 semana' },
  { titulo: 'Reino de ceniza', cuando: 'Hace 2 semanas' },
];

let generoActivo = 'Todas';                             
let ordenActivo = 'populares';

const contGeneros = document.getElementById('generos'); 
const contOrden = document.getElementById('orden');
const contRejilla = document.getElementById('rejilla');
const contHistorial = document.getElementById('historial');
const menu = document.getElementById('menu');
const btnMenu = document.getElementById('btn-menu');

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);          
  if (clase) el.className = clase;                 
  if (texto) el.textContent = texto;                 
  return el;                                         
}

function pintarGeneros() {
  contGeneros.innerHTML = '';                           
  generos.forEach(g => {                                
    const b = crear('button', 'chip' + (g === generoActivo ? ' activo' : ''), g); 
    b.addEventListener('click', () => {                 
      generoActivo = g;                                 
      pintarGeneros();                                  
      pintarHistorias();                                
    });
    contGeneros.appendChild(b);                       
  });
}

function pintarOrden() {
  contOrden.innerHTML = '';
  ordenes.forEach(o => {
    const b = crear('button', o.clave === ordenActivo ? 'activo' : '', o.texto);
    b.addEventListener('click', () => {
      ordenActivo = o.clave;
      pintarOrden();
      pintarHistorias();
    });
    contOrden.appendChild(b);
  });
}

function pintarHistorias() {
  contRejilla.innerHTML = '';

  const lista = historias.filter(h => generoActivo === 'Todas' || h.genero === generoActivo); // filtra por género

  lista.sort((a, b) => {                                // ordena la lista según el orden activo
    if (ordenActivo === 'recientes') return b.fecha - a.fecha;   // más nueva primero
    if (ordenActivo === 'valoradas') return b.nota - a.nota;     // mejor nota primero
    return b.lecturas - a.lecturas;                              // más leídas primero
  });

  lista.forEach(h => {
    const tarjeta = crear('article', 'tarjeta');        // contenedor de la tarjeta
    const portada = crear('div', 'portada');            // recuadro de la portada

    if (h.colores) {                                    // tiene portada: degradado + título encima
      portada.style.background = `linear-gradient(160deg, ${h.colores[0]}, ${h.colores[1]})`;
      portada.appendChild(crear('span', 'titulo-portada', h.titulo));
    } else {                                            // no tiene: recuadro rayado
      portada.classList.add('sin-portada');
      portada.appendChild(crear('span', 'texto-vacio', 'Sin portada'));
    }

    tarjeta.appendChild(portada);                       // portada dentro de la tarjeta
    tarjeta.appendChild(crear('h3', '', h.titulo));     // título debajo
    tarjeta.appendChild(crear('span', 'genero', h.genero));
    tarjeta.appendChild(crear('span', 'autor', 'por ' + h.autor));
    contRejilla.appendChild(tarjeta);                   // tarjeta dentro de la rejilla
  });
}

function pintarHistorial() {
  historial.forEach(item => {
    const li = crear('li');
    li.appendChild(crear('span', '', item.titulo));
    li.appendChild(crear('small', '', item.cuando));
    contHistorial.appendChild(li);
  });
}

btnMenu.addEventListener('click', (e) => {
  e.stopPropagation();                         
  menu.hidden = !menu.hidden;
  btnMenu.setAttribute('aria-expanded', String(!menu.hidden)); 
});

document.addEventListener('click', (e) => {             
  if (!menu.contains(e.target)) {     
    menu.hidden = true;                   
    btnMenu.setAttribute('aria-expanded', 'false');
  }
});

pintarGeneros();                        
pintarOrden();
pintarHistorias();
pintarHistorial();