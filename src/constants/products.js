export const MOCK_PRODUCTS = [
  {
    id: 'p1',
    name: 'StreamPro Adaptive ANC Wireless Headphones',
    category: 'Tecnologia',
    description: 'Um fone bluetooth que acompanha diferentes momentos do dia e combina com diversos estilos. Além de complementar o visual de forma discreta e moderna, ele transmite uma sensação de praticidade e se encaixa naturalmente em diferentes rotinas. É um acessório que ajuda a compor a presença, valoriza o seu jeito de aproveitar cada momento e acompanha quem busca mais liberdade no dia a dia. Uma escolha versátil para quem gosta de estar conectado ao que realmente importa, sem abrir mão de um toque de personalidade.',
    price: 349.99,
    originalPrice: 399.00,
    rating: 9.6,
    reviewsCount: 124,
    image: '/assets/headphones.png',
    colors: [
      { name: 'Obsidian Black', hex: '#1a1c1c' },
      { name: 'Platinum Silver', hex: '#e3e2e2' },
      { name: 'Cobalt Blue', hex: '#24389c' }
    ],
    specifications: [
      { label: 'Bluetooth', value: 'v5.3 LE Audio' },
      { label: 'Bateria', value: 'Até 40 horas (ANC desligado)' },
      { label: 'Cancelamento de Ruído', value: 'ANC Adaptativo Híbrido' },
      { label: 'Codecs de Áudio', value: 'AAC, SBC, LDAC' },
      { label: 'Peso', value: '250g' }
    ]
  },
  {
    id: 'p2',
    name: 'Vanguard Elite Series 4',
    category: 'Tecnologia',
    description: 'Rastreamento biométrico avançado com tela de cristal de safira resistente.',
    price: 449.00,
    originalPrice: 519.00,
    rating: 9.6,
    reviewsCount: 88,
    image: '/assets/smartwatch.png',
    colors: [
      { name: 'Space Gray', hex: '#2f3131' },
      { name: 'Silver Steel', hex: '#ababab' }
    ],
    specifications: [
      { label: 'Tela', value: 'Retina LTPO OLED de 1.9"' },
      { label: 'Sensores', value: 'Biómetro, SpO2, GPS integrado' },
      { label: 'Bateria', value: 'Até 18 horas' },
      { label: 'Resistência à água', value: '50m (WR50)' },
      { label: 'Material', value: 'Aço Inoxidável' }
    ]
  },
  {
    id: 'p3',
    name: 'EchoSense Walnut Hifi',
    category: 'Tecnologia',
    description: 'Acabamento em madeira acústica com clareza de driver duplo e Bluetooth 5.3.',
    price: 189.50,
    originalPrice: 229.00,
    rating: 9.4,
    reviewsCount: 42,
    image: '/assets/speaker.png',
    colors: [
      { name: 'Walnut Wood', hex: '#775230' },
      { name: 'Charcoal Black', hex: '#1a1c1c' }
    ],
    specifications: [
      { label: 'Potência de Saída', value: '40W RMS' },
      { label: 'Conectividade', value: 'Bluetooth 5.3 & Auxiliar' },
      { label: 'Bateria', value: 'Até 12 horas' },
      { label: 'Drivers', value: 'Dual-driver de alta fidelidade' },
      { label: 'Material', value: 'Madeira Nogueira Acústica' }
    ]
  },
  {
    id: 'p4',
    name: 'Nebula Tab Ultra Slim',
    category: 'Tecnologia',
    description: 'Tela OLED de 144Hz com suporte para caneta stylus de nível profissional.',
    price: 899.00,
    originalPrice: 999.00,
    rating: 9.8,
    reviewsCount: 156,
    image: '/assets/tablet.png',
    colors: [
      { name: 'Cosmic Gray', hex: '#2f3131' },
      { name: 'Stardust Silver', hex: '#e3e2e2' }
    ],
    specifications: [
      { label: 'Tela', value: '12.4" OLED 144Hz' },
      { label: 'Processador', value: 'Octa-core de última geração' },
      { label: 'RAM & Armazenamento', value: '8GB RAM + 256GB SSD' },
      { label: 'Bateria', value: '10.000 mAh' },
      { label: 'Caneta Stylus', value: 'Inclusa (sensível à pressão)' }
    ]
  },
  {
    id: 'p5',
    name: 'Lumina RGB Mech Key',
    category: 'Periféricos',
    description: 'Switches ópticos customizados com PCB hot-swappable e suporte a macros.',
    price: 159.00,
    originalPrice: 199.00,
    rating: 9.2,
    reviewsCount: 63,
    image: '/assets/keyboard.png',
    colors: [
      { name: 'Obsidian Black', hex: '#1a1c1c' },
      { name: 'Artic White', hex: '#ffffff' }
    ],
    specifications: [
      { label: 'Switches', value: 'Mecânicos Ópticos Customizados' },
      { label: 'Layout', value: 'US ANSI 75%' },
      { label: 'Iluminação', value: 'RGB Individual por tecla' },
      { label: 'Conexão', value: 'Cabo USB-C destacável' },
      { label: 'Recursos', value: 'PCB Hot-swappable' }
    ]
  },
  {
    id: 'p6',
    name: 'OpticPro X1 Mirrorless',
    category: 'Gamer',
    description: 'Sensor full-frame de 45MP com gravação de vídeo 8K e rastreamento por IA.',
    price: 1999.00,
    originalPrice: 2499.00,
    rating: 10,
    reviewsCount: 310,
    image: '/assets/camera.png',
    colors: [
      { name: 'Matte Black', hex: '#1a1c1c' }
    ],
    specifications: [
      { label: 'Resolução', value: '45 Megapixels Full-frame' },
      { label: 'Gravação de Vídeo', value: '8K a 30fps / 4K a 120fps' },
      { label: 'Estabilização', value: 'IBIS de 5 eixos no corpo' },
      { label: 'Foco Automático', value: 'Rastreamento por IA (Olhos/Veículos)' },
      { label: 'Slots de Cartão', value: 'Duplo (CFexpress + SD)' }
    ]
  },
  {
    id: 'p7',
    name: 'AcousticMax Over-Ear',
    category: 'Periféricos',
    description: 'Reprodução de som de nível de estúdio com almofadas de espuma de memória super confortáveis.',
    price: 349.99,
    originalPrice: 399.00,
    rating: 9.6,
    reviewsCount: 112,
    image: '/assets/headphones.png',
    colors: [
      { name: 'Carbon Black', hex: '#1a1c1c' },
      { name: 'Desert Sand', hex: '#d4c3b3' }
    ],
    specifications: [
      { label: 'Drivers', value: 'Dinâmicos de 40mm' },
      { label: 'Frequência de Resposta', value: '4Hz - 40kHz (Hi-Res)' },
      { label: 'Impedância', value: '32 Ohms' },
      { label: 'Conexão', value: 'Bluetooth 5.2 / Cabo 3.5mm' },
      { label: 'Almofadas', value: 'Espuma de memória acústica' }
    ]
  },
  {
    id: 'p8',
    name: 'Apex Sport Watch Pro',
    category: 'Acessórios',
    description: 'Caixa robusta de titânio com resistência à água de 100m e GPS de dupla banda.',
    price: 599.00,
    originalPrice: 699.00,
    rating: 9.6,
    reviewsCount: 145,
    image: '/assets/smartwatch.png',
    colors: [
      { name: 'Titanium Grey', hex: '#5e5e5f' },
      { name: 'Orange Alert', hex: '#ff6b35' }
    ],
    specifications: [
      { label: 'Construção', value: 'Caixa de Titânio Aeroespacial' },
      { label: 'Resistência à água', value: '10 ATM (100 metros)' },
      { label: 'GPS', value: 'Dupla banda com mapas offline' },
      { label: 'Sensores', value: 'Frequência cardíaca, ECG, Termômetro' },
      { label: 'Bateria', value: 'Até 36 horas em modo GPS ativo' }
    ]
  },
  {
    id: 'p9',
    name: 'SoundWave Compact Speaker',
    category: 'Periféricos',
    description: 'Alto-falante de bolso com graves surpreendentemente profundos e impermeabilização IPX7.',
    price: 79.99,
    originalPrice: 99.00,
    rating: 9.0,
    reviewsCount: 57,
    image: '/assets/speaker.png',
    colors: [
      { name: 'Deep Black', hex: '#000000' },
      { name: 'Ocean Blue', hex: '#24389c' },
      { name: 'Fire Red', hex: '#b90040' }
    ],
    specifications: [
      { label: 'Potência', value: '15W RMS' },
      { label: 'Resistência à água', value: 'IPX7 (À prova d\'água até 1m)' },
      { label: 'Bateria', value: 'Até 10 horas de reprodução' },
      { label: 'Peso', value: '350g' },
      { label: 'Conectividade', value: 'Bluetooth 5.0' }
    ]
  },
  {
    id: 'p10',
    name: 'ErgoType Split Keyboard',
    category: 'Periféricos',
    description: 'Design ergonômico dividido com switches mecânicos e kit de inclinação personalizado.',
    price: 249.00,
    originalPrice: 299.00,
    rating: 9.5,
    reviewsCount: 82,
    image: '/assets/keyboard.png',
    colors: [
      { name: 'Charcoal Grey', hex: '#464747' },
      { name: 'Pure White', hex: '#ffffff' }
    ],
    specifications: [
      { label: 'Design', value: 'Ergonômico dividido em duas partes' },
      { label: 'Switches', value: 'Cherry MX Silent Brown' },
      { label: 'Inclinação', value: 'Tenting ajustável de 5 a 15 graus' },
      { label: 'Conectividade', value: 'Sem fio 2.4GHz + Cabo USB-C' },
      { label: 'Suporte de Pulso', value: 'Espuma de memória integrada' }
    ]
  },
  {
    id: 'p11',
    name: 'AeroBuds True Wireless',
    category: 'Acessórios',
    description: 'Fones de ouvido super leves com ações de toque personalizáveis e estojo de carregamento sem fio.',
    price: 129.00,
    originalPrice: 159.00,
    rating: 9.1,
    reviewsCount: 94,
    image: '/assets/headphones.png',
    colors: [
      { name: 'Glossy White', hex: '#ffffff' },
      { name: 'Matte Black', hex: '#1a1c1c' }
    ],
    specifications: [
      { label: 'Peso', value: '4.2g por fone' },
      { label: 'Bateria', value: 'Até 6 horas (24 horas com estojo)' },
      { label: 'Carregamento', value: 'Estojo com suporte a Qi Sem Fio' },
      { label: 'Controles', value: 'Toques capacitivos customizados' },
      { label: 'Proteção', value: 'IPX4 resistente a suor' }
    ]
  },
  {
    id: 'p12',
    name: 'Pulse band Slim',
    category: 'Gamer',
    description: 'Pulseira fina de saúde com frequência cardíaca contínua e análise de sono.',
    price: 99.00,
    originalPrice: 129.00,
    rating: 9.7,
    reviewsCount: 204,
    image: '/assets/smartwatch.png',
    colors: [
      { name: 'Midnight Black', hex: '#1a1c1c' },
      { name: 'Lavender Mist', hex: '#dee0ff' }
    ],
    specifications: [
      { label: 'Tela', value: 'OLED colorida de 0.96"' },
      { label: 'Sensores', value: 'Cardíaco, Acelerômetro de 3 eixos' },
      { label: 'Bateria', value: 'Até 7 dias de uso contínuo' },
      { label: 'Peso', value: '22g (Super leve)' },
      { label: 'Notificações', value: 'Chamadas, SMS e aplicativos' }
    ]
  }
];
