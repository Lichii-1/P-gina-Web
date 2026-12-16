// Tiendas autorizadas físicas y retailers
const RETAILERS = [
    {
        name: 'FRÁVEGA',
        style: 'font-black tracking-tighter text-2xl text-[#0B2D6B]',
        url: 'https://www.fravega.com/',
        region: 'Nacional',
        branches: '+110 sucursales en todo el país y envío federal',
        center: [-34.6037, -58.3816],
        zoom: 11,
        pins: [
        { name: 'Frávega Florida (Microcentro)', city: 'CABA', province: 'CABA', coords: [-34.6035, -58.3748] },
        { name: 'Frávega Cabildo (Belgrano)', city: 'CABA', province: 'CABA', coords: [-34.5612, -58.4564] },
        { name: 'Frávega Rivadavia (Caballito)', city: 'CABA', province: 'CABA', coords: [-34.6186, -58.4368] },
        { name: 'Frávega Avellaneda Centro', city: 'Avellaneda', province: 'Buenos Aires', coords: [-34.6625, -58.3647] },
        { name: 'Frávega Unicenter (Martínez)', city: 'Martínez', province: 'Buenos Aires', coords: [-34.5085, -58.5236] },
        { name: 'Frávega Lomas de Zamora', city: 'Lomas de Zamora', province: 'Buenos Aires', coords: [-34.7609, -58.4022] }
        ],
        highlight: 'Notebooks, Tablet, Monitores y Desktops'
    },
    {
        name: 'CETROGAR',
        style: 'font-black tracking-tight text-2xl text-[#4B5563]',
        url: 'https://www.cetrogar.com.ar/',
        region: 'Interior & Litoral',
        branches: 'Córdoba, Santa Fe, NEA, NOA y Cuyo',
        center: [-31.4201, -64.1888],
        zoom: 11,
        pins: [
        { name: 'Cetrogar Córdoba Centro', city: 'Córdoba', province: 'Córdoba', coords: [-31.4167, -64.1833] },
        { name: 'Cetrogar Cerro de las Rosas', city: 'Córdoba', province: 'Córdoba', coords: [-31.3685, -64.2345] },
        { name: 'Cetrogar Ruta 20', city: 'Córdoba', province: 'Córdoba', coords: [-31.4321, -64.2289] },
        { name: 'Cetrogar Villa Carlos Paz', city: 'Villa Carlos Paz', province: 'Córdoba', coords: [-31.4241, -64.4978] },
        { name: 'Cetrogar Alta Gracia', city: 'Alta Gracia', province: 'Córdoba', coords: [-31.6529, -64.4283] }
        ],
        highlight: 'Notebooks Ryzen, Monitores y Gamer'
    },
    {
        name: 'ON CITY',
        style: 'font-black tracking-wide text-2xl text-[#0B2D6B]',
        url: 'https://www.oncity.com/',
        region: 'Nacional',
        branches: 'Red nacional + retiro en tienda sin cargo',
        center: [-32.9442, -60.6505],
        zoom: 12,
        pins: [
        { name: 'On City Peatonal Córdoba (Rosario)', city: 'Rosario', province: 'Santa Fe', coords: [-32.9468, -60.6393] },
        { name: 'On City Alto Rosario', city: 'Rosario', province: 'Santa Fe', coords: [-32.9272, -60.6681] },
        { name: 'On City Zona Sur Rosario', city: 'Rosario', province: 'Santa Fe', coords: [-32.9815, -60.6450] },
        { name: 'On City San Lorenzo', city: 'San Lorenzo', province: 'Santa Fe', coords: [-32.7480, -60.7330] }
        ],
        highlight: 'Toda la línea Gfast + cuotas'
    },
    {
        name: 'PARDO',
        style: 'font-black tracking-tight text-2xl text-[#4B5563]',
        url: 'https://www.pardo.com.ar/',
        region: 'Buenos Aires & CABA',
        branches: '+60 sucursales en GBA y Provincia de Buenos Aires',
        center: [-34.6516, -58.5600],
        zoom: 11,
        pins: [
        { name: 'Pardo Ramos Mejía', city: 'Ramos Mejía', province: 'Buenos Aires', coords: [-34.6410, -58.5648] },
        { name: 'Pardo Morón Centro', city: 'Morón', province: 'Buenos Aires', coords: [-34.6534, -58.6198] },
        { name: 'Pardo San Justo', city: 'San Justo', province: 'Buenos Aires', coords: [-34.6775, -58.5608] },
        { name: 'Pardo Merlo', city: 'Merlo', province: 'Buenos Aires', coords: [-34.6656, -58.7282] },
        { name: 'Pardo Flores (CABA)', city: 'CABA', province: 'CABA', coords: [-34.6289, -58.4628] }
        ],
        highlight: 'Notebooks, Tablet G-Tab y Desktops'
    },
    {
        name: 'COTO',
        style: 'font-black tracking-widest text-2xl text-[#0B2D6B]',
        url: 'https://www.cotodigital3.com.ar/',
        region: 'CABA & GBA',
        branches: 'Hipermercados CABA, GBA, Rosario y Neuquén',
        center: [-34.6050, -58.4333],
        zoom: 11,
        pins: [
        { name: 'Coto Abasto (CABA)', city: 'CABA', province: 'CABA', coords: [-34.6033, -58.4109] },
        { name: 'Coto Caballito', city: 'CABA', province: 'CABA', coords: [-34.6177, -58.4352] },
        { name: 'Coto Palermo', city: 'CABA', province: 'CABA', coords: [-34.5818, -58.4235] },
        { name: 'Coto Temperley', city: 'Temperley', province: 'Buenos Aires', coords: [-34.7731, -58.3976] },
        { name: 'Coto Ciudadela', city: 'Ciudadela', province: 'Buenos Aires', coords: [-34.6366, -58.5389] }
        ],
        highlight: 'Notebooks y Monitores en salón'
    },
    {
        name: 'TECNOCOMPRO',
        style: 'font-black tracking-tight text-xl text-[#4B5563]',
        url: 'https://www.tecnocompro.com/',
        region: 'Online Nacional',
        branches: 'E-commerce especializado con entrega rápida',
        center: [-34.6037, -58.3816],
        zoom: 11,
        pins: [
        { name: 'Tecnocompro Pickup CABA Centro', city: 'CABA', province: 'CABA', coords: [-34.6020, -58.3850] },
        { name: 'Tecnocompro Hub Logístico Sur', city: 'CABA', province: 'CABA', coords: [-34.6450, -58.3950] },
        { name: 'Tecnocompro Punto Norte', city: 'CABA', province: 'CABA', coords: [-34.5520, -58.4680] }
        ],
        highlight: 'Línea Gamer, ProBook y Desktops'
    },
    {
        name: 'CASA DEL AUDIO',
        style: 'font-black tracking-tight text-lg text-[#0B2D6B]',
        url: 'https://www.casadelaudio.com/',
        region: 'Buenos Aires & CABA',
        branches: 'AMBA, Zona Oeste, Zona Sur y Costa Atlántica',
        center: [-34.6480, -58.5900],
        zoom: 11,
        pins: [
        { name: 'Casa del Audio Morón', city: 'Morón', province: 'Buenos Aires', coords: [-34.6512, -58.6215] },
        { name: 'Casa del Audio San Miguel', city: 'San Miguel', province: 'Buenos Aires', coords: [-34.5427, -58.7119] },
        { name: 'Casa del Audio Quilmes', city: 'Quilmes', province: 'Buenos Aires', coords: [-34.7242, -58.2526] },
        { name: 'Casa del Audio La Plata', city: 'La Plata', province: 'Buenos Aires', coords: [-34.9214, -57.9545] }
        ],
        highlight: 'Notebooks, Tablet y Monitores'
    }
];

const MARQUEE_BRANDS = [
    ...RETAILERS
];