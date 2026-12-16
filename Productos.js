// BASE DE DATOS DE PRODUCTOS GFAST (CON CÓDIGO SKU Y RAMATEL)
const PRODUCTS = [
    {
        id: 'nb-1',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: true,
        badge: 'Destacada',
        name: 'Notebook Gfast N-155 Ryzen 5',
        sku: 'NHER58GS215W11',
        ramatel: {
        code: 'H-28419',
        module: 'Módulo Wi-Fi Dual Band / BT 5.0 (RTL8821CE)',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '15.6" Full HD IPS (1920x1080) Antirreflejo',
        processor: 'AMD Ryzen™ 5 5500U (hasta 4.0 GHz)',
        ram: '8GB DDR4 Expandible',
        storage: '256GB SSD M.2 NVMe',
        gpu: 'AMD Radeon™ Graphics',
        extras: 'Windows 11 Home • Chasis liviano • Teclado numérico • Wi-Fi Dual Band',
        images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NHER58GS215W11',
        'Certificación RAMATEL': 'H-28419 (Homologación Oficial ENACOM)',
        'Pantalla': '15.6" FHD (1920x1080) Panel IPS',
        'Procesador': 'AMD Ryzen™ 5 5500U (6 núcleos / 12 hilos)',
        'Memoria RAM': '8GB DDR4 3200MHz (Slot libre para expansión)',
        'Almacenamiento': '256GB SSD PCIe NVMe Alta Velocidad',
        'Gráficos': 'Gráficos integrados AMD Radeon™',
        'Conectividad y Puertos': 'USB-C, 2x USB 3.2, HDMI, Lector MicroSD, Wi-Fi AC, Bluetooth 5.0',
        'Sistema Operativo': 'Windows 11 Home preinstalado'
        }
    },
    {
        id: 'nb-2',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Ultra Portátil',
        name: 'Notebook Gfast Cloudbook 14"',
        sku: 'NHEC4GS114W1',
        ramatel: {
        code: 'H-26904',
        module: 'Módulo Wireless 802.11 ac / BT 4.2',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '14.1" HD (1366x768) Delgado',
        processor: 'Intel® Celeron® N4020 Dual Core',
        ram: '4GB DDR4',
        storage: '128GB SSD M.2',
        gpu: 'Intel® UHD Graphics 600',
        extras: 'Windows 11 Home • Ideal estudio y movilidad • Peso 1.35 kg',
        images: [
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NHEC4GS114W1',
        'Certificación RAMATEL': 'H-26904 (Homologación Oficial ENACOM)',
        'Pantalla': '14.1" HD Slim Bezel',
        'Procesador': 'Intel® Celeron® N4020 (hasta 2.80 GHz)',
        'Memoria RAM': '4GB DDR4',
        'Almacenamiento': '128GB SSD M.2',
        'Gráficos': 'Intel® UHD Graphics 600',
        'Conectividad': 'Mini HDMI, USB 3.0, USB 2.0, Wi-Fi, Bluetooth, Webcam HD',
        'Sistema Operativo': 'Windows 11 Home'
        }
    },
    {
        id: 'nb-3',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Ryzen 3',
        name: 'Notebook Gfast N-155 Ryzen 3',
        sku: 'NHER338GS215W1',
        ramatel: {
        code: 'H-27852',
        module: 'Módulo Wi-Fi Dual Band / BT 5.0',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '15.6" Full HD (1920x1080)',
        processor: 'AMD Ryzen™ 3 3250U',
        ram: '8GB DDR4',
        storage: '256GB SSD NVMe',
        gpu: 'AMD Radeon™ Vega 3 Graphics',
        extras: 'Windows 11 • Teclado completo • Batería de larga duración',
        images: [
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NHER338GS215W1',
        'Certificación RAMATEL': 'H-27852 (Homologación Oficial ENACOM)',
        'Pantalla': '15.6" Full HD (1920x1080)',
        'Procesador': 'AMD Ryzen™ 3 3250U (hasta 3.5 GHz)',
        'Memoria RAM': '8GB DDR4',
        'Almacenamiento': '256GB SSD M.2 NVMe',
        'Gráficos': 'AMD Radeon™ Graphics',
        'Conectividad': 'HDMI, USB-C, USB 3.1, Wi-Fi Dual Band, BT',
        'Sistema Operativo': 'Windows 11'
        }
    },
    {
        id: 'nb-4',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Alto Rendimiento',
        name: 'Notebook Gfast N-155 Ryzen 7',
        sku: 'NHER758GS215W1',
        ramatel: {
        code: 'H-28425',
        module: 'Módulo Wi-Fi 6 / Bluetooth 5.2',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '15.6" Full HD IPS (1920x1080)',
        processor: 'AMD Ryzen™ 7 5700U (8 núcleos)',
        ram: '8GB DDR4 Expandible hasta 32GB',
        storage: '256GB SSD NVMe',
        gpu: 'AMD Radeon™ RX Vega 8',
        extras: 'Windows 11 • Multitarea intensiva • Chasis de terminación metálica',
        images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NHER758GS215W1',
        'Certificación RAMATEL': 'H-28425 (Homologación Oficial ENACOM)',
        'Pantalla': '15.6" FHD IPS Antirreflejo',
        'Procesador': 'AMD Ryzen™ 7 5700U (8 núcleos / 16 hilos)',
        'Memoria RAM': '8GB DDR4 3200MHz',
        'Almacenamiento': '256GB SSD NVMe PCIe',
        'Gráficos': 'AMD Radeon™ Graphics 8 Core',
        'Conectividad': 'USB-C, 2x USB 3.2, HDMI, RJ45, Wi-Fi AC',
        'Sistema Operativo': 'Windows 11'
        }
    },
    {
        id: 'nb-5',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Edición Blue',
        name: 'Notebook Gfast N-155 Ryzen 3 Blue',
        sku: 'NHER338GS215W11BL',
        ramatel: {
        code: 'H-27852',
        module: 'Módulo Wi-Fi Dual Band / BT 5.0',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '15.6" Full HD (1920x1080)',
        processor: 'AMD Ryzen™ 3 3250U',
        ram: '8GB DDR4',
        storage: '256GB SSD NVMe',
        gpu: 'AMD Radeon™ Graphics',
        extras: 'Windows 11 • Acabado exclusivo Azul Grafito • Teclado numérico',
        images: [
        'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NHER338GS215W11BL',
        'Certificación RAMATEL': 'H-27852 (Homologación Oficial ENACOM)',
        'Pantalla': '15.6" Full HD (1920x1080)',
        'Procesador': 'AMD Ryzen™ 3 3250U',
        'Memoria RAM': '8GB DDR4',
        'Almacenamiento': '256GB SSD NVMe',
        'Gráficos': 'AMD Radeon™ Graphics',
        'Diseño': 'Color Edición Especial Azul Profundo',
        'Sistema Operativo': 'Windows 11'
        }
    },
    {
        id: 'nb-6',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Serie Pro',
        name: 'Notebook Gfast ProBook Ryzen 3',
        sku: 'NBMR38GS215W11',
        ramatel: {
        code: 'H-29104',
        module: 'Módulo Wi-Fi AC / Bluetooth 5.1',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '15.6" Full HD IPS (1920x1080)',
        processor: 'AMD Ryzen™ 3 5300U',
        ram: '8GB DDR4',
        storage: '256GB SSD NVMe',
        gpu: 'AMD Radeon™ Graphics',
        extras: 'Windows 11 • Bisagra 180° • Cámara con obturador de privacidad',
        images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NBMR38GS215W11',
        'Certificación RAMATEL': 'H-29104 (Homologación Oficial ENACOM)',
        'Pantalla': '15.6" FHD IPS',
        'Procesador': 'AMD Ryzen™ 3 5300U (4 núcleos / 8 hilos)',
        'Memoria RAM': '8GB DDR4 3200MHz',
        'Almacenamiento': '256GB SSD NVMe',
        'Gráficos': 'AMD Radeon™ Graphics',
        'Extras': 'Apertura plana 180° + Teclado retroiluminado',
        'Sistema Operativo': 'Windows 11'
        }
    },
    {
        id: 'nb-7',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Tope de Gama',
        name: 'Notebook Gfast ProBook Ryzen 7 480GB',
        sku: 'NBMR78GS415W11',
        ramatel: {
        code: 'H-29112',
        module: 'Módulo Wi-Fi 6 / Bluetooth 5.2',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '15.6" Full HD IPS (1920x1080)',
        processor: 'AMD Ryzen™ 7 5700U',
        ram: '8GB DDR4 Dual Channel',
        storage: '480GB / 512GB SSD NVMe',
        gpu: 'AMD Radeon™ RX Vega 8',
        extras: 'Windows 11 • Mayor capacidad SSD • Chasis aluminio cepillado',
        images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NBMR78GS415W11',
        'Certificación RAMATEL': 'H-29112 (Homologación Oficial ENACOM)',
        'Pantalla': '15.6" Full HD IPS',
        'Procesador': 'AMD Ryzen™ 7 5700U (hasta 4.3 GHz)',
        'Memoria RAM': '8GB DDR4 (Expandible)',
        'Almacenamiento': '480GB SSD M.2 NVMe',
        'Gráficos': 'AMD Radeon™ RX Vega 8',
        'Conectividad': 'USB-C Full Function, HDMI, USB 3.2, Wi-Fi Dual Band',
        'Sistema Operativo': 'Windows 11'
        }
    },
    {
        id: 'nb-8',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Serie Pro',
        name: 'Notebook Gfast ProBook Ryzen 5',
        sku: 'NBMR538GS215W1',
        ramatel: {
        code: 'H-29108',
        module: 'Módulo Wi-Fi AC / Bluetooth 5.1',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '15.6" Full HD (1920x1080)',
        processor: 'AMD Ryzen™ 5 5500U',
        ram: '8GB DDR4',
        storage: '256GB SSD NVMe',
        gpu: 'AMD Radeon™ Graphics',
        extras: 'Windows 11 • Ideal oficina híbrida y productividad',
        images: [
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NBMR538GS215W1',
        'Certificación RAMATEL': 'H-29108 (Homologación Oficial ENACOM)',
        'Pantalla': '15.6" Full HD Antirreflejo',
        'Procesador': 'AMD Ryzen™ 5 5500U',
        'Memoria RAM': '8GB DDR4',
        'Almacenamiento': '256GB SSD NVMe',
        'Gráficos': 'AMD Radeon™ Graphics',
        'Conectividad': 'HDMI, USB-C, 2x USB-A, Lector SD, Wi-Fi AC',
        'Sistema Operativo': 'Windows 11'
        }
    },
    {
        id: 'nb-9',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Serie Pro',
        name: 'Notebook Gfast ProBook Ryzen 3 W11',
        sku: 'NBMR338GS215W1',
        ramatel: {
        code: 'H-29104',
        module: 'Módulo Wi-Fi AC / Bluetooth 5.1',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '15.6" Full HD (1920x1080)',
        processor: 'AMD Ryzen™ 3 3250U',
        ram: '8GB DDR4',
        storage: '256GB SSD NVMe',
        gpu: 'AMD Radeon™ Graphics',
        extras: 'Windows 11 • Diseño ergonómico con teclado numérico',
        images: [
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'NBMR338GS215W1',
        'Certificación RAMATEL': 'H-29104 (Homologación Oficial ENACOM)',
        'Pantalla': '15.6" Full HD',
        'Procesador': 'AMD Ryzen™ 3 3250U',
        'Memoria RAM': '8GB DDR4',
        'Almacenamiento': '256GB SSD NVMe',
        'Gráficos': 'AMD Radeon™ Graphics',
        'Sistema Operativo': 'Windows 11'
        }
    },
    {
        id: 'tb-1',
        category: 'tablet',
        categoryLabel: 'Tablet',
        featured: true,
        badge: 'Android 13',
        name: 'Tablet Gfast G-Tab 10.1" HD Quad/Octa Core',
        sku: 'TB-G101464A13',
        ramatel: {
        code: 'H-27610',
        module: 'Módulo Wi-Fi Dual Band / BT 5.0',
        status: 'Vigente • Homologado ENACOM',
        holder: 'Ceven S.A.'
        },
        screen: '10.1" IPS HD (1280x800) Multitáctil',
        processor: 'Octa-Core 2.0 GHz de bajo consumo',
        ram: '4GB RAM',
        storage: '64GB Internos (Expandible vía MicroSD hasta 256GB)',
        gpu: 'IMG PowerVR GE8322',
        os: 'Android™ 13 Certificado GMS',
        extras: 'Batería 6000 mAh • Doble Cámara (5MP + 8MP) • Puerto USB Tipo-C',
        images: [
        'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1100&q=80',
        'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=1100&q=80',
        'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=1100&q=80',
        'https://images.unsplash.com/photo-1527698266440-12104e498b76?auto=format&fit=crop&w=1100&q=80'
        ],
        specs: {
        'Código SKU': 'TB-G101464A13',
        'Certificación RAMATEL': 'H-27610 (Homologación Oficial ENACOM)',
        'Pantalla': '10.1" IPS LCD HD (1280x800) Capacitiva 10 puntos',
        'Procesador': 'Octa-Core ARM Cortex-A55 hasta 2.0 GHz',
        'Memoria RAM': '4GB LPDDR4',
        'Almacenamiento': '64GB eMMC + Lector MicroSD hasta 256GB',
        'Cámaras': 'Frontal 5.0 MP para videollamadas / Trasera 8.0 MP con flash',
        'Batería y Carga': '6000 mAh Polímero de Litio • Carga rápida USB-C',
        'Conectividad': 'Wi-Fi Dual Band 2.4/5 GHz, Bluetooth 5.0, Jack 3.5mm',
        'Sistema Operativo': 'Android™ 13 con Google Play Store oficial'
        }
    },
    {
        id: 'mn-220',
        category: 'monitores',
        categoryLabel: 'Monitor',
        featured: false,
        badge: '21.5" Frameless',
        name: 'Monitor Gfast T-220 21.5" Full HD',
        sku: 'T-220',
        screen: '21.5" VA / IPS Panel Antirreflejo',
        resolution: 'Full HD 1920x1080 (Relación 16:9)',
        refresh: '75Hz • Tiempo de respuesta 5ms',
        ports: '1x HDMI 1.4, 1x VGA, Salida Audio, Soporte VESA 75x75mm',
        images: [
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'T-220',
        'Tamaño de Pantalla': '21.5 pulgadas Diseño Sin Bordes (3 lados)',
        'Resolución y Relación': '1920 x 1080 Full HD • Relación de aspecto 16:9',
        'Tasa de Refresco': '75Hz con tecnología Low Blue Light & Flicker-Free',
        'Conectividad (Puertos)': 'HDMI + VGA + Salida Auriculares',
        'Montaje': 'Base inclinable + Compatible VESA 75x75 mm'
        }
    },
    {
        id: 'mn-240',
        category: 'monitores',
        categoryLabel: 'Monitor',
        featured: false,
        badge: '23.8" Frameless',
        name: 'Monitor Gfast T-240 23.8" Full HD',
        sku: 'T-240',
        screen: '23.8" IPS Amplio Ángulo de Visión 178°',
        resolution: 'Full HD 1920x1080 (Relación 16:9)',
        refresh: '75Hz / 100Hz • Tiempo de respuesta 4ms',
        ports: '1x HDMI, 1x VGA, DC-In, Soporte VESA 75x75mm',
        images: [
        'https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'T-240',
        'Tamaño de Pantalla': '23.8 pulgadas Frameless Ultradelgado',
        'Resolución y Relación': '1920 x 1080 Full HD • Relación de aspecto 16:9',
        'Tasa de Refresco': 'Hasta 100Hz • Colores vivos 16.7M',
        'Conectividad (Puertos)': 'HDMI + VGA + Audio Out',
        'Montaje': 'Soporte metálico estilizado + VESA 75x75 mm'
        }
    },
    {
        id: 'ds-1',
        category: 'desktops',
        categoryLabel: 'Desktop Slim',
        featured: false,
        badge: 'Compacta',
        name: 'Desktop Gfast Slim Core i3',
        sku: 'DS-SLIM-I38240',
        processorBrand: 'INTEL® CORE™ i3',
        processor: 'Intel® Core™ i3',
        ram: '8GB DDR4',
        storage: '240GB SSD Alta Velocidad',
        os: 'Windows 11 Home / Pro Ready',
        images: [
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'DS-SLIM-I38240',
        'Formato': 'Gabinete Slim Ultra Compacto (Vertical / Horizontal)',
        'Memoria': '8GB DDR4 Expandible',
        'Almacenamiento': '240GB SSD SATA / NVMe',
        'Sistema Operativo': 'Windows 11',
        'Conectividad': 'HDMI, VGA, 6x USB, Ethernet Gigabit, Audio Frontal'
        }
    },
    {
        id: 'ds-2',
        category: 'desktops',
        categoryLabel: 'Desktop Slim',
        featured: false,
        badge: 'Empresarial',
        name: 'Desktop Gfast Slim Core i5',
        sku: 'DS-SLIM-I58480',
        processorBrand: 'INTEL® CORE™ i5',
        processor: 'Intel® Core™ i5',
        ram: '8GB DDR4',
        storage: '480GB SSD',
        os: 'Windows 11',
        images: [
        'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'DS-SLIM-I58480',
        'Formato': 'Gabinete Slim Ahorro de Espacio',
        'Memoria': '8GB DDR4 Dual Channel',
        'Almacenamiento': '480GB SSD',
        'Sistema Operativo': 'Windows 11',
        'Conectividad': 'HDMI, DisplayPort/VGA, USB 3.2, Gigabit LAN'
        }
    },
    {
        id: 'ds-3',
        category: 'desktops',
        categoryLabel: 'Desktop Slim',
        featured: false,
        badge: 'Ryzen Pro',
        name: 'Desktop Gfast Slim Ryzen 5',
        sku: 'DS-SLIM-R58480',
        processorBrand: 'AMD RYZEN™ 5',
        processor: 'AMD Ryzen™ 5',
        ram: '8GB DDR4',
        storage: '480GB SSD NVMe',
        os: 'Windows 11',
        images: [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'DS-SLIM-R58480',
        'Formato': 'Gabinete Slim Silencioso',
        'Memoria': '8GB DDR4',
        'Almacenamiento': '480GB SSD NVMe',
        'Sistema Operativo': 'Windows 11',
        'Gráficos': 'Radeon™ Vega Integrados Multi-Monitor'
        }
    },
    {
        id: 'gm-1',
        category: 'gamer',
        categoryLabel: 'Desktop Gamer',
        featured: false,
        badge: 'Serie Rookie',
        name: 'PC Gamer Gfast Rookie Ryzen 5',
        sku: 'GM-ROOK-R516480',
        processor: 'AMD Ryzen™ 5 5600G',
        ram: '16GB DDR4 3200MHz',
        storage: '480GB SSD NVMe',
        gpu: 'Radeon™ Vega 7 Gaming Ready',
        os: 'Windows 11',
        images: [
        'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'GM-ROOK-R516480',
        'Serie': 'Gfast Gamer ROOKIE',
        'Procesador': 'AMD Ryzen™ 5 5600G',
        'Memoria RAM': '16GB DDR4 Gaming',
        'Almacenamiento': '480GB SSD NVMe',
        'Gabinete': 'Torre Vidrio Templado + Coolers RGB',
        'Sistema Operativo': 'Windows 11'
        }
    },
    {
        id: 'gm-2',
        category: 'gamer',
        categoryLabel: 'Desktop Gamer',
        featured: false,
        badge: 'Serie Sergeant',
        name: 'PC Gamer Gfast Sergeant RTX 3050',
        sku: 'GM-SERG-I516512',
        processor: 'Intel® Core™ i5-12400F',
        ram: '16GB DDR4 Dual Channel',
        storage: '512GB SSD NVMe',
        gpu: 'NVIDIA® GeForce RTX™ 3050 8GB',
        os: 'Windows 11',
        images: [
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'GM-SERG-I516512',
        'Serie': 'Gfast Gamer SERGEANT',
        'Procesador': 'Intel® Core™ i5-12400F',
        'Tarjeta Gráfica': 'NVIDIA® GeForce RTX™ 3050 Ray Tracing',
        'Memoria RAM': '16GB DDR4 3200MHz',
        'Almacenamiento': '512GB SSD M.2 NVMe',
        'Fuente': '600W Certificada 80 Plus'
        }
    },
    {
        id: 'gm-3',
        category: 'gamer',
        categoryLabel: 'Desktop Gamer',
        featured: false,
        badge: 'Serie Raptor',
        name: 'PC Gamer Gfast Raptor RTX 4060',
        sku: 'GM-RAPT-R7321TB',
        processor: 'AMD Ryzen™ 7 5700X',
        ram: '32GB DDR4 RGB',
        storage: '1TB SSD NVMe Gen4',
        gpu: 'NVIDIA® GeForce RTX™ 4060 8GB',
        os: 'Windows 11',
        images: [
        'https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
        'Código SKU': 'GM-RAPT-R7321TB',
        'Serie': 'Gfast Gamer RAPTOR',
        'Procesador': 'AMD Ryzen™ 7 5700X (8 núcleos)',
        'Tarjeta Gráfica': 'NVIDIA® GeForce RTX™ 4060 DLSS 3',
        'Memoria RAM': '32GB DDR4 RGB',
        'Almacenamiento': '1TB SSD NVMe Ultra Rápido',
        'Refrigeración': 'Watercooling / Airflow Alto Rendimiento'
        }
    }
];