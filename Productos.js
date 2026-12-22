// BASE DE DATOS DE PRODUCTOS GFAST (ACTUALIZADA CON PDF + PRODUCTOS.XLSX)
const PRODUCTS = [
    // ================= NOTEBOOKS (FICHAS TÉCNICAS PDF) =================
    {
        id: 'nb-1',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: true,
        badge: 'Essential',
        name: 'Notebook Gfast N-538R.ESSENTIAL',
        sku: 'NBMR538GS215WI',
        ean: '0756058670954',
        ramatel: null,
        screen: '15.6" FHD IPS (1920x1080)',
        processor: 'AMD® Ryzen™ 5 3500U',
        ram: '8GB SO-DIMM DDR4 (ampliable por reemplazo)',
        storage: '256GB SSD M.2 SATA',
        gpu: 'AMD® Radeon Vega 8',
        battery: '6000 mAh',
        weight: '1.61 kg',
        dimensions: '35.8 x 22.8 x 2.4 cm',
        extras: 'Windows 11 • Apertura 180° • Pad numérico + Retroiluminado • 12 meses garantía',
        images: [
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'N-538R.ESSENTIAL',
            'Código SKU / PN': 'NBMR538GS215WI',
            'EAN': '0756058670954',
            'Pantalla': '15.6" FHD IPS (1920x1080)',
            'Procesador': 'AMD® Ryzen™ 5 3500U',
            'Memoria RAM': '8GB SO-DIMM DDR4 (ampliable mediante reemplazo)',
            'Almacenamiento': '256GB SSD M.2 SATA',
            'Gráficos': 'AMD® Radeon Vega 8',
            'Batería': '6000 mAh',
            'Cámara': 'Frontal 1MP',
            'Conectividad y Puertos': 'Wi-Fi + BT, 1x HDMI, 3x USB 3.0, 1x USB Type-C, Audio 3.5mm, Kensington Lock, MicroSD',
            'Dimensiones y Peso': '35.8 x 22.8 x 2.4 cm • 1.61 kg',
            'Sistema Operativo': 'Windows 11',
            'Garantía': '12 meses',
            'Certificación RAMATEL': 'Pendiente de carga'
        }
    },
    {
        id: 'nb-2',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Súper Liviana',
        name: 'Notebook Gfast N-154',
        sku: 'NHEC4GS114WI',
        ean: '0756058670855',
        ramatel: null,
        screen: '14.1" HD IPS (1366x768)',
        processor: 'Intel® Celeron® N4020',
        ram: '4GB DDR4 Onboard',
        storage: '120GB SSD M.2 SATA',
        gpu: 'Intel® UHD 600 Graphics',
        battery: '4800 mAh',
        weight: '1.30 kg',
        dimensions: '35.8 x 23 x 2.3 cm',
        extras: 'Windows 11 • Tecla Copilot • 1.30 kg • 12 meses garantía',
        images: [
            'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'N-154',
            'Código SKU / PN': 'NHEC4GS114WI',
            'EAN': '0756058670855',
            'Pantalla': '14.1" HD IPS (1366x768)',
            'Procesador': 'Intel® Celeron® N4020',
            'Memoria RAM': '4GB DDR4 Onboard',
            'Almacenamiento': '120GB SSD M.2 SATA',
            'Gráficos': 'Intel® UHD 600 Graphics',
            'Batería': '4800 mAh',
            'Cámara': 'Frontal 1MP',
            'Conectividad y Puertos': 'Wi-Fi, 1x HDMI, USB 3.0 + USB 2.0 (2 puertos), Audio 3.5mm, MicroSD',
            'Dimensiones y Peso': '35.8 x 23 x 2.3 cm • 1.30 kg',
            'Sistema Operativo': 'Windows 11',
            'Garantía': '12 meses',
            'Certificación RAMATEL': 'Pendiente de carga'
        }
    },
    {
        id: 'nb-3',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Ryzen 3',
        name: 'Notebook Gfast N-321R',
        sku: 'NHER338GS215WI',
        ean: '0756058670473',
        ramatel: null,
        screen: '15.6" FHD IPS (1920x1080)',
        processor: 'AMD® Ryzen™ 3 3200U',
        ram: '8GB SO-DIMM DDR4 (ampliable por reemplazo)',
        storage: '256GB SSD M.2 SATA',
        gpu: 'AMD® Radeon Vega 3',
        battery: '5000 mAh',
        weight: '1.4 kg',
        dimensions: '35.8 x 22.8 x 2.4 cm',
        extras: 'Windows 11 • Apertura 180° • Pad numérico y Tecla Copilot • 12 meses garantía',
        images: [
            'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'N-321R',
            'Código SKU / PN': 'NHER338GS215WI',
            'EAN': '0756058670473',
            'Pantalla': '15.6" FHD IPS (1920x1080)',
            'Procesador': 'AMD® Ryzen™ 3 3200U',
            'Memoria RAM': '8GB SO-DIMM DDR4 (ampliable mediante reemplazo)',
            'Almacenamiento': '256GB SSD M.2 SATA',
            'Gráficos': 'AMD® Radeon Vega 3',
            'Batería': '5000 mAh',
            'Cámara': 'Frontal 1MP',
            'Conectividad y Puertos': 'Wi-Fi + BT, 1x HDMI, 3x USB 3.0, 1x USB Type-C, Audio 3.5mm, Kensington Lock, MicroSD',
            'Dimensiones y Peso': '35.8 x 22.8 x 2.4 cm • 1.4 kg',
            'Sistema Operativo': 'Windows 11',
            'Garantía': '12 meses',
            'Certificación RAMATEL': 'Pendiente de carga'
        }
    },
    {
        id: 'nb-4',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Ryzen 7',
        name: 'Notebook Gfast N-755R',
        sku: 'NHER758GS215WI',
        ean: '0756058670886',
        ramatel: null,
        screen: '15.6" FHD IPS (1920x1080)',
        processor: 'AMD® Ryzen™ 7 3700U',
        ram: '8GB SO-DIMM DDR4 (ampliable por reemplazo)',
        storage: '256GB SSD M.2 SATA',
        gpu: 'AMD® Radeon Vega 8',
        battery: '4000 mAh',
        weight: '1.4 kg',
        dimensions: '35.8 x 22.8 x 2.4 cm',
        extras: 'Windows 11 • Apertura 180° • Pad numérico y Tecla Copilot • 12 meses garantía',
        images: [
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'N-755R',
            'Código SKU / PN': 'NHER758GS215WI',
            'EAN': '0756058670886',
            'Pantalla': '15.6" FHD IPS (1920x1080)',
            'Procesador': 'AMD® Ryzen™ 7 3700U',
            'Memoria RAM': '8GB SO-DIMM DDR4 (ampliable mediante reemplazo)',
            'Almacenamiento': '256GB SSD M.2 SATA',
            'Gráficos': 'AMD® Radeon Vega 8',
            'Batería': '4000 mAh',
            'Cámara': 'Frontal 1MP',
            'Conectividad y Puertos': 'Wi-Fi + BT, 1x HDMI, 3x USB 3.0, 1x USB Type-C, Audio 3.5mm, Kensington Lock, MicroSD',
            'Dimensiones y Peso': '35.8 x 22.8 x 2.4 cm • 1.4 kg',
            'Sistema Operativo': 'Windows 11',
            'Garantía': '12 meses',
            'Certificación RAMATEL': 'Pendiente de carga'
        }
    },
    {
        id: 'nb-5',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Edición GO',
        name: 'Notebook Gfast N-323R.GO',
        sku: 'NHER338GS215WI1BL',
        ean: '0756058670978',
        ramatel: null,
        screen: '15.6" FHD IPS (1920x1080)',
        processor: 'AMD® Ryzen™ 3 3200U',
        ram: '8GB SO-DIMM DDR4 (ampliable por reemplazo)',
        storage: '256GB SSD M.2 SATA',
        gpu: 'AMD® Radeon Vega 8',
        battery: '5000 mAh',
        weight: '1.4 kg',
        dimensions: '35.8 x 22.8 x 2.4 cm',
        extras: 'Windows 11 • Apertura 180° • Pad numérico + Retroiluminado • 12 meses garantía',
        images: [
            'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'N-323R.GO',
            'Código SKU / PN': 'NHER338GS215WI1BL',
            'EAN': '0756058670978',
            'Pantalla': '15.6" FHD IPS (1920x1080)',
            'Procesador': 'AMD® Ryzen™ 3 3200U',
            'Memoria RAM': '8GB SO-DIMM DDR4 (ampliable mediante reemplazo)',
            'Almacenamiento': '256GB SSD M.2 SATA',
            'Gráficos': 'AMD® Radeon Vega 8',
            'Batería': '5000 mAh',
            'Cámara': 'Frontal 1MP',
            'Conectividad y Puertos': 'Wi-Fi + BT, 1x HDMI, 3x USB 3.0, 1x USB Type-C, Audio 3.5mm, Kensington Lock, MicroSD',
            'Dimensiones y Peso': '35.8 x 22.8 x 2.4 cm • 1.4 kg',
            'Sistema Operativo': 'Windows 11',
            'Garantía': '12 meses',
            'Certificación RAMATEL': 'Pendiente de carga'
        }
    },
    {
        id: 'nb-6',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Ryzen 5',
        name: 'Notebook Gfast N-537R',
        sku: 'NHER58GS215W11',
        ean: '0756058670879',
        ramatel: null,
        screen: '15.6" FHD IPS (1920x1080)',
        processor: 'AMD® Ryzen™ 5 3500U',
        ram: '8GB SO-DIMM DDR4 (ampliable por reemplazo)',
        storage: '256GB SSD M.2 SATA',
        gpu: 'AMD® Radeon Vega 8',
        battery: '4000 mAh',
        weight: '1.5 kg',
        dimensions: '35.8 x 22.8 x 2.4 cm',
        extras: 'Windows 11 • Apertura 180° • Pad numérico y Tecla Copilot • 12 meses garantía',
        images: [
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'N-537R',
            'Código SKU / PN': 'NHER58GS215W11',
            'EAN': '0756058670879',
            'Pantalla': '15.6" FHD IPS (1920x1080)',
            'Procesador': 'AMD® Ryzen™ 5 3500U',
            'Memoria RAM': '8GB SO-DIMM DDR4 (ampliable mediante reemplazo)',
            'Almacenamiento': '256GB SSD M.2 SATA',
            'Gráficos': 'AMD® Radeon Vega 8',
            'Batería': '4000 mAh',
            'Cámara': 'Frontal 1MP',
            'Conectividad y Puertos': 'Wi-Fi + BT, 1x HDMI, 3x USB 3.0, 1x USB Type-C, Audio 3.5mm, Kensington Lock, MicroSD',
            'Dimensiones y Peso': '35.8 x 22.8 x 2.4 cm • 1.5 kg',
            'Sistema Operativo': 'Windows 11',
            'Garantía': '12 meses',
            'Certificación RAMATEL': 'Pendiente de carga'
        }
    },
    {
        id: 'nb-7',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: '512GB SSD',
        name: 'Notebook Gfast N-758R',
        sku: 'NBMR78GS415W11',
        ean: '0756058670541',
        ramatel: null,
        screen: '15.6" FHD IPS (1920x1080)',
        processor: 'AMD® Ryzen™ 7 3700U',
        ram: '8GB SO-DIMM DDR4 (ampliable por reemplazo)',
        storage: '512GB SSD M.2 SATA',
        gpu: 'AMD® Radeon Vega 8',
        battery: '5100 mAh',
        weight: '1.5 kg',
        dimensions: '35.8 x 22.8 x 2.4 cm',
        extras: 'Windows 11 • Apertura 180° • Pad numérico + Retroiluminado • 12 meses garantía',
        images: [
            'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'N-758R',
            'Código SKU / PN': 'NBMR78GS415W11',
            'EAN': '0756058670541',
            'Pantalla': '15.6" FHD IPS (1920x1080)',
            'Procesador': 'AMD® Ryzen™ 7 3700U',
            'Memoria RAM': '8GB SO-DIMM DDR4 (ampliable mediante reemplazo)',
            'Almacenamiento': '512GB SSD M.2 SATA',
            'Gráficos': 'AMD® Radeon Vega 8',
            'Batería': '5100 mAh',
            'Cámara': 'Frontal 1MP',
            'Conectividad y Puertos': 'Wi-Fi + BT, 1x HDMI, 3x USB 3.0, 1x USB Type-C, Audio 3.5mm, Kensington Lock, MicroSD',
            'Dimensiones y Peso': '35.8 x 22.8 x 2.4 cm • 1.5 kg',
            'Sistema Operativo': 'Windows 11',
            'Garantía': '12 meses',
            'Certificación RAMATEL': 'Pendiente de carga'
        }
    },
    {
        id: 'nb-8',
        category: 'notebooks',
        categoryLabel: 'Notebook',
        featured: false,
        badge: 'Essential • 6000 mAh',
        name: 'Notebook Gfast N-324R.ESSENTIAL',
        sku: 'NBMR338GS215WI',
        ean: '0756058670947',
        ramatel: null,
        screen: '15.6" FHD IPS (1920x1080)',
        processor: 'AMD® Ryzen™ 3 3200U',
        ram: '8GB SO-DIMM DDR4 (ampliable por reemplazo)',
        storage: '256GB SSD M.2 SATA',
        gpu: 'AMD® Radeon Vega 3',
        battery: '6000 mAh',
        weight: '1.4 kg',
        dimensions: '35.8 x 22.8 x 2.4 cm',
        extras: 'Windows 11 • Apertura 180° • Pad numérico + Retroiluminado • 12 meses garantía',
        images: [
            'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'N-324R.ESSENTIAL',
            'Código SKU / PN': 'NBMR338GS215WI',
            'EAN': '0756058670947',
            'Pantalla': '15.6" FHD IPS (1920x1080)',
            'Procesador': 'AMD® Ryzen™ 3 3200U',
            'Memoria RAM': '8GB SO-DIMM DDR4 (ampliable mediante reemplazo)',
            'Almacenamiento': '256GB SSD M.2 SATA',
            'Gráficos': 'AMD® Radeon Vega 3',
            'Batería': '6000 mAh',
            'Cámara': 'Frontal 1MP',
            'Conectividad y Puertos': 'Wi-Fi + BT, 1x HDMI, 3x USB 3.0, 1x USB Type-C, Audio 3.5mm, Kensington Lock, MicroSD',
            'Dimensiones y Peso': '35.8 x 22.8 x 2.4 cm • 1.4 kg',
            'Sistema Operativo': 'Windows 11',
            'Garantía': '12 meses',
            'Certificación RAMATEL': 'Pendiente de carga'
        }
    },

    // ================= MONITORES (PRODUCTOS.XLSX + SKU) =================
    {
        id: 'mn-220',
        category: 'monitores',
        categoryLabel: 'Monitor',
        featured: false,
        badge: '21.5" Full HD',
        name: 'Monitor Gfast T-220',
        sku: 'T-220',
        ramatel: null,
        screen: '21.5" (1920x1080)',
        resolution: '1920x1080',
        images: [
            'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'T-220',
            'Código SKU': 'T-220',
            'Especificación': '21.5" 1920x1080'
        }
    },
    {
        id: 'mn-240',
        category: 'monitores',
        categoryLabel: 'Monitor',
        featured: false,
        badge: '23.6" HDMI-VGA',
        name: 'Monitor Gfast T-240',
        sku: 'T-240',
        ramatel: null,
        screen: '23.6"',
        ports: 'HDMI-VGA',
        images: [
            'https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'T-240',
            'Código SKU': 'T-240',
            'Especificación': '23.6" HDMI-VGA'
        }
    },

    // ================= TABLETS (PRODUCTOS.XLSX + SKU) =================
    {
        id: 'tb-t106',
        category: 'tablet',
        categoryLabel: 'Tablet',
        featured: false,
        badge: '6GB / 128GB',
        name: 'Tablet Gfast T-106',
        sku: 'THEOC6GS110A1',
        ramatel: null,
        screen: '10.1"',
        processor: 'Octa-Core (8 núcleos)',
        ram: '6GB',
        storage: '128GB',
        os: 'Android',
        images: [
            'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1100&q=80',
            'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=1100&q=80'
        ],
        specs: {
            'Modelo': 'T-106',
            'Código SKU': 'THEOC6GS110A1',
            'Especificación': '10.1/8OCTA/6GB/128GB/ANDROID'
        }
    },
    {
        id: 'tb-t104',
        category: 'tablet',
        categoryLabel: 'Tablet',
        featured: true,
        badge: '4GB / 64GB',
        name: 'Tablet Gfast T-104',
        sku: 'THEOC4G6G10A1',
        ramatel: null,
        screen: '10.1"',
        processor: 'Octa-Core (8 núcleos)',
        ram: '4GB',
        storage: '64GB',
        os: 'Android',
        images: [
            'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1100&q=80',
            'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=1100&q=80'
        ],
        specs: {
            'Modelo': 'T-104',
            'Código SKU': 'THEOC4G6G10A1',
            'Especificación': '10.1/8OCTA/4GB/64GB/ANDROID'
        }
    },
    {
        id: 'tb-t104-kc',
        category: 'tablet',
        categoryLabel: 'Tablet',
        featured: false,
        badge: '4GB / 64GB • KC',
        name: 'Tablet Gfast T-104 KC',
        sku: 'THEOC4G6G10A1KC',
        ramatel: null,
        screen: '10.1"',
        processor: 'Octa-Core (8 núcleos)',
        ram: '4GB',
        storage: '64GB',
        os: 'Android (KC)',
        images: [
            'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=1100&q=80',
            'https://images.unsplash.com/photo-1527698266440-12104e498b76?auto=format&fit=crop&w=1100&q=80'
        ],
        specs: {
            'Modelo': 'T-104 KC',
            'Código SKU': 'THEOC4G6G10A1KC',
            'Especificación': '10.1/8OCTA/4GB/64GB/ANDROID/KC'
        }
    },

    // ================= DESKTOPS (PRODUCTOS.XLSX + SKU) =================
    {
        id: 'ds-r460',
        category: 'desktops',
        categoryLabel: 'Desktop',
        featured: false,
        badge: 'R5 • 8GB • 240SSD',
        name: 'Desktop Gfast R-460',
        sku: 'D1841ICE00W101',
        ramatel: null,
        processorBrand: 'AMD RYZEN™ 5',
        processor: 'R5',
        ram: '8GB',
        storage: '240GB SSD',
        os: 'Windows',
        images: [
            'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'R-460',
            'Código SKU': 'D1841ICE00W101',
            'Especificación': 'R5/8GB/240SSD/WIN'
        }
    },
    {
        id: 'ds-r320',
        category: 'desktops',
        categoryLabel: 'Desktop',
        featured: false,
        badge: 'R3 • 8GB • 240SSD',
        name: 'Desktop Gfast R-320',
        sku: 'DGBR38GS200W11',
        ramatel: null,
        processorBrand: 'AMD RYZEN™ 3',
        processor: 'R3',
        ram: '8GB',
        storage: '240GB SSD',
        os: 'Windows',
        images: [
            'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'R-320',
            'Código SKU': 'DGBR38GS200W11',
            'Especificación': 'R3/8GB/240SSD/WIN'
        }
    },
    {
        id: 'ds-r757f',
        category: 'desktops',
        categoryLabel: 'Desktop',
        featured: false,
        badge: 'R7 • 8GB • FREE',
        name: 'Desktop Gfast R-757F',
        sku: 'DASR78GS200F1',
        ramatel: null,
        processorBrand: 'AMD RYZEN™ 7',
        processor: 'R7',
        ram: '8GB',
        storage: '240GB SSD',
        os: 'FreeDOS',
        images: [
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'R-757F',
            'Código SKU': 'DASR78GS200F1',
            'Especificación': 'R7/8GB/240SSD/FREE'
        }
    },
    {
        id: 'ds-r530',
        category: 'desktops',
        categoryLabel: 'Desktop',
        featured: false,
        badge: 'R5 • 8GB • W11',
        name: 'Desktop Gfast R-530',
        sku: 'DSR538GS2W11',
        ramatel: null,
        processorBrand: 'AMD RYZEN™ 5',
        processor: 'R5',
        ram: '8GB',
        storage: '240GB SSD',
        os: 'Windows 11',
        images: [
            'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'R-530',
            'Código SKU': 'DSR538GS2W11',
            'Especificación': 'R5/8GB/240SSD/W11'
        }
    },
    {
        id: 'ds-r120w',
        category: 'desktops',
        categoryLabel: 'Desktop',
        featured: false,
        badge: 'A3 • 8GB • WIN',
        name: 'Desktop Gfast R-120W',
        sku: 'DSR138GS2W1',
        ramatel: null,
        processorBrand: 'AMD A3',
        processor: 'A3',
        ram: '8GB',
        storage: '240GB SSD',
        os: 'Windows',
        images: [
            'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'R-120W',
            'Código SKU': 'DSR138GS2W1',
            'Especificación': 'A3/8GB/240SSD/WIN'
        }
    },
    {
        id: 'ds-r758f',
        category: 'desktops',
        categoryLabel: 'Desktop',
        featured: false,
        badge: 'R7 • 16GB • FREE',
        name: 'Desktop Gfast R-758F',
        sku: 'DASR7516GS2F1',
        ramatel: null,
        processorBrand: 'AMD RYZEN™ 7',
        processor: 'R7',
        ram: '16GB',
        storage: '240GB SSD',
        os: 'FreeDOS',
        images: [
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1000&q=80'
        ],
        specs: {
            'Modelo': 'R-758F',
            'Código SKU': 'DASR7516GS2F1',
            'Especificación': 'R7/16GB/240SSD/FREE'
        }
    }
];