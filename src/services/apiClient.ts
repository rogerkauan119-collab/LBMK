import { BootstrapData, User, UserRole } from '../types';

interface StoredUser extends User {
  password: string;
}

interface CloudDbState extends Omit<BootstrapData, 'users'> {
  users: StoredUser[];
}

const STORAGE_KEY = 'labmaker_cloud_db_v3';

function createInitialCloudDb(): CloudDbState {
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
  return {
    siteContent: {
      about: {
        badge: 'LABORATÓRIO DE INOVAÇÃO & PROTOTIPAGEM',
        title: 'LABMAKER · IFES CAMPUS SERRA',
        subtitle:
          'Transforme ideias em protótipos reais. Um espaço aberto ao ensino, pesquisa, extensão e inovação tecnológica com manufatura digital, eletrônica e cultura maker.',
        hours: 'Segunda a Sexta · 08h00 às 21h00',
        locationRoom: 'Bloco 8 · Térreo — IFES Campus Serra',
        email: 'labmaker.serra@ifes.edu.br',
        phone: '(27) 3348-9200 · Ramal 9245',
        address: 'Rodovia ES-010, Km 6,5 — Manguinhos, Serra - ES, CEP 29173-087',
      },
      services: [
        {
          id: 'srv-3d',
          title: 'PROTOTIPAGEM 3D',
          description:
            'Suporte em modelagem CAD e impressão tridimensional técnica em FDM e Resina SLA.',
          icon: 'cube',
        },
        {
          id: 'srv-pci',
          title: 'CONFECÇÃO DE PCI',
          description: 'Fresagem e usinagem automatizada de circuitos impressos eletrônicos.',
          icon: 'bolt',
        },
        {
          id: 'srv-laser',
          title: 'CORTE & GRAVAÇÃO LASER',
          description: 'Corte vetorial preciso em acrílico, MDF e materiais compostos.',
          icon: 'flame',
        },
      ],
      team: [
        {
          id: 'team-1',
          name: 'PROFA. DRA. ROSIANE RIBEIRO ROCHA',
          role: 'Coordenadora e Orientadora do LabMaker',
          badge: 'COORDENAÇÃO',
          isLead: true,
          image:
            'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80',
        },
        {
          id: 'team-2',
          name: 'PROF. DR. GABRIEL TOZATTO ZAGO',
          role: 'Pesquisador em Automação, Controle e Sistemas',
          badge: '',
          isLead: false,
          image:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
        },
        {
          id: 'team-3',
          name: 'PROF. DR. MARCOS SIMÃO GUIMARÃES',
          role: 'Especialista em Eletrônica e Prototipagem de PCIs',
          badge: '',
          isLead: false,
          image:
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80',
        },
        {
          id: 'team-4',
          name: 'PROF. DR. RICHARD GODINEZ TELLO',
          role: 'Pesquisador em Sistemas Embarcados e Inovação',
          badge: '',
          isLead: false,
          image:
            'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80',
        },
        {
          id: 'team-5',
          name: 'PROF. DR. FLÁVIO GARCIA PEREIRA',
          role: 'Pesquisador em Robótica e Projetos Tecnológicos',
          badge: '',
          isLead: false,
          image:
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80',
        },
      ],
      faq: [
        {
          q: 'Quem pode utilizar o LabMaker do IFES Campus Serra?',
          a: 'Todos os estudantes e servidores do IFES Campus Serra podem agendar bancadas e equipamentos para projetos de ensino, pesquisa e extensão. Escolas públicas, empresas e membros da comunidade externa também podem agendar visitas técnicas e propor projetos cooperados junto à coordenação.',
        },
        {
          q: 'Qual material escolher na Impressão 3D: PLA, PETG, ABS, TPU ou Resina SLA?',
          a: 'O PLA (190°C–220°C) é ideal para protótipos visuais, maquetes e modelos didáticos por ser atóxico e fácil de imprimir. O PETG (230°C–250°C) oferece maior resistência mecânica e à umidade para suportes funcionais. O ABS suporta temperaturas mais altas (até ~95°C) em carcaças técnicas. O TPU é indicado para peças elásticas e absorção de impacto. Já a Resina SLA é recomendada quando o projeto exige acabamento liso e detalhes submilimétricos.',
        },
        {
          q: 'Quais formatos de arquivo são aceitos nas máquinas do laboratório?',
          a: 'Para impressão 3D FDM e SLA aceitamos arquivos .STL, .OBJ e .3MF; para corte e gravação a laser CO2, vetores em .DXF ou .SVG (com textos convertidos em curvas); e para fresagem de placas de circuito impresso (PCI), arquivos Gerber (.gbr/.zip) acompanhados do arquivo de furação Excellon (.drl) e contorno Edge.Cuts.',
        },
        {
          q: 'Quais materiais são proibidos na Cortadora a Laser CO2?',
          a: 'Por segurança química e proteção óptica do equipamento, é estritamente proibido cortar PVC, vinil adesivo ou plásticos clorados no laser CO2, pois liberam gás cloro e ácido clorídrico altamente tóxicos e corrosivos. Utilize apenas materiais homologados como MDF, acrílico (PMMA), papelão e couro natural, sempre com exaustor e chiller ligados.',
        },
        {
          q: 'Quais regras de projeto (DRC) devo usar no KiCad para fresar uma PCI?',
          a: 'Como a fresagem CNC remove o cobre mecanicamente por isolamento de trilhas (isolation routing), configure no KiCad largura mínima de trilha entre 0,4 mm e 0,8 mm, espaçamento mínimo (clearance) de 0,4 mm a 0,6 mm, pads generosos para componentes passantes e contorno bem definido na camada Edge.Cuts.',
        },
        {
          q: 'Preciso pagar pelos filamentos, resinas ou chapas utilizados?',
          a: 'Para projetos institucionais cadastrados no campus, disciplinas práticas e TCCs, o laboratório disponibiliza cota de insumos básicos (PLA, fenolite e MDF). Para volumes extensos ou polímeros especiais de engenharia, o usuário pode fornecer o próprio material homologado.',
        },
        {
          q: 'Como funciona o empréstimo de kits Arduino, ESP32 e instrumentos?',
          a: 'Após criar sua conta e fazer login, acesse "Empréstimo e Recursos" -> "Empréstimos", escolha o item disponível no inventário, informe a data comprometida de devolução e aceite a Política de Empréstimos para retirar na bancada técnica.',
        },
        {
          q: 'Onde fica o LabMaker dentro do IFES Campus Serra?',
          a: 'O laboratório está localizado no térreo do Bloco 8 do IFES Campus Serra (Rodovia ES-010, Km 6,5 — Manguinhos, Serra - ES, CEP 29173-087).',
        },
      ],
    },
    users: [
      {
        id: 1,
        name: 'Visitante Demo',
        role: 'VISITANTE',
        email: 'visitante@ifes.edu.br',
        password: 'visitante123',
        matricula: '',
        course: 'Comunidade Externa',
        phone: '(27) 99900-0001',
        xp: 120,
        level: 1,
        badges: ['Explorador do Lab'],
      },
      {
        id: 2,
        name: 'Lucas Almeida',
        role: 'ALUNO',
        email: 'aluno@ifes.edu.br',
        password: 'aluno123',
        matricula: '20252BSI0372',
        course: 'Sistemas de Informação (BSI)',
        phone: '(27) 99812-4455',
        xp: 1850,
        level: 7,
        badges: ['Mestre do Filamento', 'Arquiteto de PCI', 'Guardião do Laser', 'Bug Hunter'],
      },
      {
        id: 3,
        name: 'Profa. Rosiane Rocha',
        role: 'ADMIN',
        email: 'admin@ifes.edu.br',
        password: 'admin123',
        matricula: 'SIAPE-104920',
        course: 'Coordenação LabMaker / Automação',
        phone: '(27) 3348-9200',
        xp: 5000,
        level: 15,
        badges: ['Orientadora Chefe', 'Pioneira Maker', 'Mestre CNC', 'Arquiteta de Inovação'],
      },
      {
        id: 4,
        name: 'Gabriel Tozatto',
        role: 'ALUNO',
        email: 'gabriel.tozatto@ifes.edu.br',
        password: 'aluno123',
        matricula: '20241ECA0112',
        course: 'Engenharia de Controle e Automação',
        phone: '(27) 99711-2233',
        xp: 2420,
        level: 9,
        badges: ['Mestre CNC', 'Automação Nível 9', 'Soldador Ouro'],
      },
      {
        id: 5,
        name: 'Marcos Simão',
        role: 'ALUNO',
        email: 'marcos.simao@ifes.edu.br',
        password: 'aluno123',
        matricula: '20241ECA0208',
        course: 'Engenharia de Controle e Automação',
        phone: '(27) 99744-5566',
        xp: 2190,
        level: 8,
        badges: ['Arquiteto de PCI', 'Especialista SMD'],
      },
      {
        id: 6,
        name: 'Richard Godinez',
        role: 'ALUNO',
        email: 'richard.godinez@ifes.edu.br',
        password: 'aluno123',
        matricula: '20242BSI0098',
        course: 'Sistemas de Informação (BSI)',
        phone: '(27) 99655-8899',
        xp: 1640,
        level: 6,
        badges: ['Prototipador Ágil', 'IoT Builder'],
      },
      {
        id: 7,
        name: 'Flávio Garcia',
        role: 'ALUNO',
        email: 'flavio.garcia@ifes.edu.br',
        password: 'aluno123',
        matricula: '20251MEC0410',
        course: 'Técnico em Mecatrônica',
        phone: '(27) 99522-3311',
        xp: 1490,
        level: 6,
        badges: ['Corte Preciso', 'CAD Designer'],
      },
    ],
    machines: [
      {
        id: 1,
        name: "FABRICAÇÃO DE PCI'S",
        code: 'CNC-PCB-01',
        category: 'Eletrônica & Prototipagem',
        short_desc: 'Produção, fresagem e montagem de placas de circuito impresso para projetos.',
        specs:
          'Fresadora Protomat / Isolamento de trilhas 0.2mm / Perfuração automática / Estação SMD e Reflow',
        status: 'DISPONIVEL',
        image_url:
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
        icon_type: 'cpu',
      },
      {
        id: 2,
        name: 'IMPRESSÃO 3D (FDM)',
        code: 'PRN-FDM-02',
        category: 'Manufatura Aditiva',
        short_desc: 'Impressão tridimensional de protótipos funcionais em diferentes filamentos.',
        specs:
          'Creality K1 Max & Bambu Lab / Volume 300x300x300mm / PLA, PETG, ABS, TPU / Bico 0.4mm High-Flow',
        status: 'DISPONIVEL',
        image_url:
          'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
        icon_type: 'printer',
      },
      {
        id: 3,
        name: 'USINAGEM CNC',
        code: 'CNC-ROUTER-03',
        category: 'Manufatura Subtrativa',
        short_desc:
          'Usinagem de precisão combinando fresagem e entalhe técnico em madeira, acrílico e polímeros.',
        specs:
          'Área útil 600x900mm / Spindle 2.2kW refrigerado a água / Controle GRBL/Mach3 / Precisão 0.05mm',
        status: 'EM_USO',
        image_url:
          'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=900&q=80',
        icon_type: 'cog',
      },
      {
        id: 4,
        name: 'IMPRESSÃO 3D (SLA RESINA)',
        code: 'PRN-SLA-04',
        category: 'Manufatura Aditiva',
        short_desc:
          'Impressão em resina UV de altíssima resolução para detalhes submilimétricos e encapsulamentos.',
        specs:
          'Tela Mono 8K / Camadas de 0.02mm / Wash & Cure dedicado / Resinas Standard, Tough e Flex',
        status: 'DISPONIVEL',
        image_url:
          'https://images.unsplash.com/photo-1631541909061-71e349d1f203?auto=format&fit=crop&w=900&q=80',
        icon_type: 'droplet',
      },
      {
        id: 5,
        name: 'CORTE & GRAVAÇÃO LASER CO2',
        code: 'LASER-CO2-05',
        category: 'Corte a Laser',
        short_desc:
          'Corte vetorial preciso e gravação em acrílico, MDF, couro e materiais compostos.',
        specs:
          'Tubo Laser CO2 100W Ruida / Área 1000x800mm / Software RDWorks V8 / Exaustão e Chiller CW-5000',
        status: 'DISPONIVEL',
        image_url:
          'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80',
        icon_type: 'flame',
      },
      {
        id: 6,
        name: 'BANCADA ARDUINO & IOT',
        code: 'ELB-IOT-06',
        category: 'Eletrônica Embarcada',
        short_desc:
          'Estação completa com osciloscópio digital, fonte assimétrica, ESP32, Arduino e sensores.',
        specs:
          'Osciloscópio 4 canais 100MHz / Fonte Dupla 30V 5A / Ferro de solda Hikari + Ar Quente SMD',
        status: 'MANUTENCAO',
        image_url:
          'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=900&q=80',
        icon_type: 'zap',
      },
      {
        id: 7,
        name: 'SCANNER 3D ÓPTICO',
        code: 'SCN-3D-07',
        category: 'Digitalização & Engenharia Reversa',
        short_desc:
          'Digitalização tridimensional de peças mecânicas e objetos físicos para malha editável.',
        specs:
          'Precisão até 0.1mm / Exportação STL, OBJ e PLY / Mesa giratória sincronizada para engenharia reversa',
        status: 'DISPONIVEL',
        image_url:
          'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
        icon_type: 'cpu',
      },
    ],
    projects: [
      {
        id: 1,
        title: 'Protótipos de Impressão 3D — Braço Biônico',
        category: 'Impressão 3D',
        author: 'Lucas Almeida & Profa. Rosiane Rocha',
        description:
          'Desenvolvimento de prótese mecânica de baixo custo impressa em PETG e TPU flexível com atuadores lineares controlados por sinais mioelétricos.',
        status: 'CONCLUIDO',
        image_url:
          'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
        approved: 1,
        files: [
          { name: 'documentacao-braco-bionico.pdf', size: '1.4 MB', type: 'PDF', url: '#' },
          { name: 'falanges-articuladas-v3.stl', size: '4.8 MB', type: 'STL', url: '#' },
        ],
      },
      {
        id: 2,
        title: 'Placa PCI de Robô Seguidor de Linha PID',
        category: 'Fabricação de PCI',
        author: 'Marcos Simão & Gabriel Tozatto',
        description:
          'Placa de circuito impresso dupla face fresada no LabMaker com microcontrolador ESP32-S3, matriz de 8 sensores ópticos QRE1113 e driver TB6612FNG.',
        status: 'EM_ANDAMENTO',
        image_url:
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
        approved: 1,
        files: [
          { name: 'esquematico-robo-pid.pdf', size: '980 KB', type: 'PDF', url: '#' },
          { name: 'gerber-dupla-face.zip', size: '2.1 MB', type: 'ZIP', url: '#' },
        ],
      },
      {
        id: 3,
        title: 'Corte a Laser de Embalagem & Case Modular IoT',
        category: 'Corte a Laser',
        author: 'Flávio Garcia & Richard Godinez',
        description:
          'Estrutura encaixável finger-joint em MDF 3mm e acrílico cristal para kits de robótica educacional distribuídos em escolas públicas da Serra.',
        status: 'CONCLUIDO',
        image_url:
          'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80',
        approved: 1,
        files: [
          { name: 'plano-corte-mdf-3mm.dxf', size: '640 KB', type: 'DXF', url: '#' },
          { name: 'manual-montagem-kit.pdf', size: '1.8 MB', type: 'PDF', url: '#' },
        ],
      },
      {
        id: 4,
        title: 'Estação AgroIoT LoRa para Monitoramento de Solo',
        category: 'IoT & Embarcados',
        author: 'Richard Godinez',
        description:
          'Cápsula selada impressa em resina SLA com painel solar integrado e PCB customizada para leitura de umidade e pH a longa distância.',
        status: 'CONCLUIDO',
        image_url:
          'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=800&q=80',
        approved: 1,
        files: [
          { name: 'capsula-sla-estanque.stl', size: '3.2 MB', type: 'STL', url: '#' },
          { name: 'firmware-lorawan-esp32.zip', size: '510 KB', type: 'ZIP', url: '#' },
        ],
      },
      {
        id: 5,
        title: 'Modelos Anatômicos e Mapas Táteis Inclusivos',
        category: 'Impressão 3D',
        author: 'Equipe de Extensão LabMaker',
        description:
          'Peças didáticas em relevo e modelos anatômicos impressos em múltiplos filamentos para apoio ao ensino inclusivo em escolas públicas.',
        status: 'CONCLUIDO',
        image_url:
          'https://images.unsplash.com/photo-1631541909061-71e349d1f203?auto=format&fit=crop&w=800&q=80',
        approved: 1,
        files: [
          { name: 'mapa-tatil-campus-serra.stl', size: '5.6 MB', type: 'STL', url: '#' },
          { name: 'guia-pedagogico-impressao.pdf', size: '1.1 MB', type: 'PDF', url: '#' },
        ],
      },
      {
        id: 6,
        title: 'Mini Bancada CNC Didática para Ensino de G-Code',
        category: 'Usinagem CNC',
        author: 'Gabriel Tozatto & Estudantes de Automação',
        description:
          'Estrutura compacta com guias lineares, suportes impressos em PETG e controladora GRBL utilizada nas aulas práticas de manufatura subtrativa.',
        status: 'CONCLUIDO',
        image_url:
          'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
        approved: 1,
        files: [
          { name: 'conjunto-mecanico-cnc.step', size: '6.4 MB', type: 'STEP', url: '#' },
          { name: 'lista-materiais-bom.pdf', size: '420 KB', type: 'PDF', url: '#' },
        ],
      },
    ],
    tasks: [
      {
        id: 1,
        title: 'Protótipos impressão 3D',
        project_name: 'Robótica & Cases IFES',
        status: 'CONCLUIDA',
        assignee: 'Lucas Almeida',
        priority: 'ALTA',
      },
      {
        id: 2,
        title: 'Placa PCI — robô seguidor',
        project_name: 'Equipe Robótica Serra',
        status: 'EM_ANDAMENTO',
        assignee: 'Marcos Simão',
        priority: 'ALTA',
      },
      {
        id: 3,
        title: 'Corte a laser — embalagem',
        project_name: 'Kit Didático Maker',
        status: 'A_FAZER',
        assignee: 'Flávio Garcia',
        priority: 'MEDIA',
      },
    ],
    bookings: [
      {
        id: 1,
        user_id: 2,
        user_name: 'Lucas Almeida',
        machine_id: 2,
        machine_name: 'IMPRESSÃO 3D (FDM)',
        date: '2026-12-03',
        time_slot: '14:00 - 16:00',
        purpose: 'Impressão de suporte planetário em PETG',
        terms_accepted: 1,
        status: 'APROVADO',
        created_at: now,
      },
      {
        id: 2,
        user_id: 5,
        user_name: 'Marcos Simão',
        machine_id: 1,
        machine_name: "FABRICAÇÃO DE PCI'S",
        date: '2026-12-03',
        time_slot: '09:00 - 11:00',
        purpose: 'Fresagem da placa do robô seguidor v2',
        terms_accepted: 1,
        status: 'APROVADO',
        created_at: now,
      },
      {
        id: 3,
        user_id: 7,
        user_name: 'Flávio Garcia',
        machine_id: 5,
        machine_name: 'CORTE & GRAVAÇÃO LASER CO2',
        date: '2026-12-04',
        time_slot: '10:00 - 12:00',
        purpose: 'Corte de 15 caixas organizadoras em MDF 3mm',
        terms_accepted: 1,
        status: 'PENDENTE',
        created_at: now,
      },
    ],
    checkins: [
      {
        id: 1,
        user_type: 'ALUNO',
        full_name: 'Lucas Almeida',
        matricula: '20252BSI0372',
        course: 'Sistemas de Informação',
        email: 'aluno@ifes.edu.br',
        phone: '(27) 99812-4455',
        document_id: '',
        organization: 'IFES Serra',
        reason: 'Impressão 3D de case para TCC e soldagem de sensores',
        created_at: now,
      },
      {
        id: 2,
        user_type: 'ALUNO',
        full_name: 'Marcos Simão',
        matricula: '20241ECA0208',
        course: 'Eng. Controle e Automação',
        email: 'marcos.simao@ifes.edu.br',
        phone: '(27) 99744-5566',
        document_id: '',
        organization: 'IFES Serra',
        reason: 'Usinagem de placa PCI do robô seguidor',
        created_at: now,
      },
      {
        id: 3,
        user_type: 'VISITANTE',
        full_name: 'Mariana Costa',
        matricula: '',
        course: '',
        email: 'mariana@incubadora.org.br',
        phone: '(27) 99123-9876',
        document_id: '123.456.789-00',
        organization: 'Incubadora Tecnológica Serra',
        reason: 'Visita técnica para parceria de prototipagem',
        created_at: now,
      },
    ],
    inventory: [
      {
        id: 1,
        item_name: 'Kit Arduino Uno R3 + Protoboard 830p',
        category: 'Embarcados',
        unit: 'Kit',
        quantity_total: 15,
        quantity_available: 11,
        min_threshold: 4,
        loanable: 1,
      },
      {
        id: 2,
        item_name: 'Módulo ESP32 Wi-Fi + Bluetooth Dual Core',
        category: 'IoT',
        unit: 'Unidade',
        quantity_total: 20,
        quantity_available: 14,
        min_threshold: 5,
        loanable: 1,
      },
      {
        id: 3,
        item_name: 'Paquímetro Digital Inox 150mm Mitutoyo',
        category: 'Metrologia',
        unit: 'Unidade',
        quantity_total: 8,
        quantity_available: 6,
        min_threshold: 2,
        loanable: 1,
      },
      {
        id: 4,
        item_name: 'Multímetro Digital True RMS Minipa',
        category: 'Eletrônica',
        unit: 'Unidade',
        quantity_total: 10,
        quantity_available: 8,
        min_threshold: 3,
        loanable: 1,
      },
    ],
    loans: [
      {
        id: 1,
        user_id: 2,
        user_name: 'Lucas Almeida',
        item_id: 2,
        item_name: 'Módulo ESP32 Wi-Fi + Bluetooth Dual Core',
        quantity: 2,
        return_date: '2026-12-10',
        purpose: 'Testes de telemetria MQTT em bancada',
        policy_accepted: 1,
        status: 'ATIVO',
        created_at: now,
      },
    ],
    restocks: [
      {
        id: 1,
        user_id: 2,
        user_name: 'Lucas Almeida',
        material_name: 'Filamento PETG Preto 1.75mm',
        category: 'Impressão 3D',
        quantity_needed: '5 rolos de 1kg',
        urgency: 'ALTA',
        justification: 'Estoque abaixo do mínimo para os projetos integradores do semestre.',
        status: 'ABERTO',
        created_at: now,
      },
    ],
    suggestions: [
      {
        id: 1,
        user_id: 2,
        user_name: 'Lucas Almeida',
        title: 'Criar estufa desumidificadora para filamentos TPU e Nylon',
        category: 'Infraestrutura',
        description:
          'Como a umidade na Serra é alta, uma drybox aquecida evitaria bolhas nas impressões técnicas.',
        status: 'APROVADA',
        admin_reply:
          'Excelente ideia! Já adquirimos os sensores DHT22 e resistências para montarmos a estufa no próprio Lab.',
        created_at: now,
      },
    ],
    quests: [],
    tutorials: [
      {
        id: 1,
        title: 'Do Modelo 3D à Peça: Fatiamento FDM (PLA, PETG e ABS)',
        category: 'Impressão 3D',
        duration: '25 min',
        level: 'Iniciante',
        summary:
          'Guia técnico para escolha de polímeros, orientação estrutural contra anisotropia no eixo Z, temperaturas de bico/mesa e prevenção de empenamento (warping).',
        steps: [
          'Importe o arquivo .STL ou .3MF e posicione a maior face plana sobre a mesa para maximizar aderência e reduzir suportes.',
          'Escolha o material adequado: PLA (190–220°C) para modelos conceituais, PETG (230–250°C, mesa 75°C) para peças funcionais ou ABS em câmara fechada.',
          'Defina altura de camada (0,20 mm padrão), preenchimento gyroid (15–25%) e ative suportes em árvore apenas para overhangs acima de 55°.',
          'Exporte o G-Code e acompanhe presencialmente os primeiros minutos da 1ª camada para validar nivelamento e aderência.',
        ],
      },
      {
        id: 2,
        title: 'Projeto no KiCad e Fresagem CNC de PCIs (Isolation Routing)',
        category: 'Fabricação de PCI',
        duration: '40 min',
        level: 'Intermediário',
        summary:
          'Regras de Design (DRC) adaptadas à remoção mecânica de cobre com fresa V-bit, exportação Gerber/Excellon e mapeamento de nivelamento (autoleveling).',
        steps: [
          'Configure o DRC no KiCad com largura mínima de trilha de 0,4–0,8 mm, clearance mínimo de 0,4–0,6 mm e anéis anulares largos nos pads.',
          'Desenhe o perímetro exato da placa na camada Edge.Cuts e evite planos de cobre extensos desnecessários para reduzir desgaste de fresa.',
          'Exporte os Gerbers (F.Cu / B.Cu, Edge.Cuts) e a furação Excellon (.drl), gerando o isolamento (profundidade típica de 0,08–0,12 mm) no CAM.',
          'Fixe a placa cobreada firmemente com fita dupla-face, execute o nivelamento de superfície (probe Z) e confira continuidade com multímetro após fresar.',
        ],
      },
      {
        id: 3,
        title: 'Corte a Laser CO2: Vetorização, Kerf e Segurança Operacional',
        category: 'Corte a Laser',
        duration: '20 min',
        level: 'Iniciante',
        summary:
          'Preparação de arquivos DXF/SVG para MDF e acrílico (PMMA), cálculo de compensação de kerf (0,1–0,3 mm) para encaixes firmes e protocolo obrigatório de exaustão.',
        steps: [
          'Converta textos em curvas, remova linhas duplicadas e separe camadas por cor (corte passante vs. gravação superficial).',
          'Aplique compensação de kerf (espessura vaporizada pelo feixe, entre 0,1 e 0,3 mm) em projetos com encaixes press-fit ou finger-joint.',
          'Confira o material: corte apenas MDF, acrílico ou insumos homologados — NUNCA corte PVC ou vinil devido à emissão de gás cloro corrosivo.',
          'Ligue obrigatoriamente o chiller de refrigeração, o sistema de exaustão e o air assist, ajuste o foco e monitore visualmente todo o corte.',
        ],
      },
      {
        id: 4,
        title: 'Digitalização 3D e Engenharia Reversa com Scanner Óptico',
        category: 'Impressão 3D',
        duration: '30 min',
        level: 'Intermediário',
        summary:
          'Fluxo completo de captura de nuvem de pontos, alinhamento de múltiplas varreduras, fechamento de malha estanque e validação dimensional com paquímetro.',
        steps: [
          'Posicione a peça sobre a mesa giratória com iluminação difusa uniforme; em superfícies espelhadas ou pretas, aplique revestimento fosco removível.',
          'Execute ao menos duas varreduras em ângulos complementares (base e topo) para capturar geometrias ocultas.',
          'Realize o alinhamento das nuvens de pontos, remoção de ruídos e fechamento da malha (watertight) antes de exportar em .STL ou .OBJ.',
          'Confira as cotas críticas na malha CAD com um paquímetro físico antes de enviar para reprodução em impressora 3D ou CNC.',
        ],
      },
    ],
    notifications: [
      {
        id: 1,
        user_role: 'ALUNO',
        title: 'Lembrete de Devolução de Empréstimo',
        message:
          'Seu empréstimo de "2x Módulo ESP32 Wi-Fi" está ativo. Renove ou devolva na bancada.',
        type: 'DEVOLUCAO',
        read: 0,
        created_at: now,
      },
      {
        id: 2,
        user_role: 'ALUNO',
        title: 'Horário Aprovado na Impressora 3D!',
        message: 'Seu agendamento das 14:00 às 16:00 na IMPRESSÃO 3D (FDM) foi confirmado.',
        type: 'AGENDAMENTO',
        read: 0,
        created_at: now,
      },
    ],
    activityLogs: [
      {
        id: 1,
        user_name: 'Lucas Almeida',
        action: 'ACESSO REALIZADO',
        detail: 'Sessão iniciada para Impressão 3D de case TCC',
        category: 'CHECKIN',
        created_at: now,
      },
      {
        id: 2,
        user_name: 'Marcos Simão',
        action: 'AGENDAMENTO APROVADO',
        detail: "Fabricação de PCI's reservada às 09h",
        category: 'AGENDA',
        created_at: now,
      },
    ],
  };
}

function loadCloudDb(): CloudDbState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as CloudDbState;
    }
  } catch {
    // fallback para seed inicial
  }
  const initial = createInitialCloudDb();
  saveCloudDb(initial);
  return initial;
}

function saveCloudDb(state: CloudDbState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignora quota cheia
  }
}

function stripPassword(u: StoredUser): User {
  const { password: _p, ...rest } = u;
  return rest;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function handleCloudRequest(url: string, init?: RequestInit): Response {
  const method = (init?.method || 'GET').toUpperCase();
  const body = init?.body ? JSON.parse(String(init.body)) : {};
  const state = loadCloudDb();
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');

  // 1. GET /api/bootstrap
  if (url === '/api/bootstrap' && method === 'GET') {
    const publicState: BootstrapData = {
      ...state,
      users: state.users.map(stripPassword),
    };
    return jsonResponse(publicState, 200);
  }

  // 2. POST /api/auth/login
  if (url === '/api/auth/login' && method === 'POST') {
    if (body.quickRole) {
      const found = state.users.find((u) => u.role === body.quickRole);
      if (!found) return jsonResponse({ error: 'Perfil não encontrado.' }, 404);
      return jsonResponse({ user: stripPassword(found) }, 200);
    }

    const loginId = String(body.identifier || body.email || '').trim().toLowerCase();
    const loginPass = String(body.password || '');
    const found = state.users.find(
      (u) =>
        u.email.toLowerCase() === loginId ||
        (u.matricula && u.matricula.toLowerCase() === loginId)
    );

    if (!found || found.password !== loginPass) {
      return jsonResponse(
        { error: 'E-mail/matrícula ou senha incorretos. Verifique seus dados ou crie uma conta.' },
        401
      );
    }

    if (found.role === 'VISITANTE') {
      found.role = 'ALUNO';
      saveCloudDb(state);
    }

    return jsonResponse({ user: stripPassword(found) }, 200);
  }

  // 3. POST /api/auth/register
  if (url === '/api/auth/register' && method === 'POST') {
    const cleanName = String(body.full_name || '').trim();
    const cleanEmail = String(body.email || '').trim().toLowerCase();
    const cleanPassword = String(body.password || '').trim();
    const cleanMatricula = String(body.matricula || body.document_id || '').trim();

    if (!cleanName || !cleanEmail || !cleanPassword) {
      return jsonResponse({ error: 'Nome completo, e-mail e senha são obrigatórios.' }, 400);
    }
    if (cleanPassword.length < 4) {
      return jsonResponse({ error: 'A senha deve ter pelo menos 4 caracteres.' }, 400);
    }
    if (state.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return jsonResponse(
        { error: 'Este e-mail já está cadastrado. Use a aba "Entrar" ou recupere sua senha.' },
        409
      );
    }
    if (
      cleanMatricula &&
      state.users.some((u) => u.matricula && u.matricula.toLowerCase() === cleanMatricula.toLowerCase())
    ) {
      return jsonResponse(
        { error: 'Esta matrícula/documento já possui cadastro. Faça login na aba "Entrar".' },
        409
      );
    }

    const nextId = state.users.reduce((m, u) => Math.max(m, u.id), 0) + 1;
    const finalCourse =
      body.course ||
      (body.user_type === 'VISITANTE'
        ? body.organization || 'Comunidade Externa'
        : 'IFES Campus Serra');

    const newUser: StoredUser = {
      id: nextId,
      name: cleanName,
      role: 'ALUNO',
      email: cleanEmail,
      password: cleanPassword,
      matricula: cleanMatricula,
      course: finalCourse,
      phone: String(body.phone || ''),
      xp: 300,
      level: 2,
      badges: ['Conta Verificada', 'Novo Maker'],
    };

    state.users.push(newUser);
    state.checkins.unshift({
      id: state.checkins.length + 1,
      user_type: body.user_type === 'VISITANTE' ? 'VISITANTE' : 'ALUNO',
      full_name: cleanName,
      matricula: cleanMatricula,
      course: finalCourse,
      email: cleanEmail,
      phone: String(body.phone || ''),
      document_id: String(body.document_id || ''),
      organization: String(body.organization || 'IFES Campus Serra'),
      reason: 'Cadastro de nova conta na plataforma',
      created_at: now,
    });

    saveCloudDb(state);
    return jsonResponse({ user: stripPassword(newUser) }, 201);
  }

  // 4. POST /api/auth/reset-password
  if (url === '/api/auth/reset-password' && method === 'POST') {
    const cleanEmail = String(body.email || '').trim().toLowerCase();
    const cleanNewPass = String(body.newPassword || '').trim();
    const found = state.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!found) {
      return jsonResponse({ error: 'Nenhuma conta encontrada com este endereço de e-mail.' }, 404);
    }
    found.password = cleanNewPass;
    saveCloudDb(state);
    return jsonResponse({ ok: true }, 200);
  }

  // 5. POST /api/notifications/read-all
  if (url === '/api/notifications/read-all' && method === 'POST') {
    state.notifications = state.notifications.map((n) => ({ ...n, read: 1 }));
    saveCloudDb(state);
    return jsonResponse({ ok: true }, 200);
  }

  // 6. POST /api/checkins
  if (url === '/api/checkins' && method === 'POST') {
    const checkin = {
      id: state.checkins.length + 1,
      user_type: (body.user_type === 'VISITANTE' ? 'VISITANTE' : 'ALUNO') as 'ALUNO' | 'VISITANTE',
      full_name: String(body.full_name || '').trim(),
      matricula: String(body.matricula || ''),
      course: String(body.course || ''),
      email: String(body.email || '').trim().toLowerCase(),
      phone: String(body.phone || ''),
      document_id: String(body.document_id || ''),
      organization: String(body.organization || 'IFES Campus Serra'),
      reason: String(body.reason || 'Acesso via plataforma'),
      created_at: now,
    };
    state.checkins.unshift(checkin);

    let user = state.users.find((u) => u.email.toLowerCase() === checkin.email);
    if (!user) {
      user = {
        id: state.users.length + 1,
        name: checkin.full_name,
        role: 'ALUNO',
        email: checkin.email,
        password: String(body.password || '123456'),
        matricula: checkin.matricula,
        course: checkin.course || 'IFES Serra',
        phone: checkin.phone,
        xp: 300,
        level: 2,
        badges: ['Conta Cadastrada'],
      };
      state.users.push(user);
    } else if (user.role === 'VISITANTE') {
      user.role = 'ALUNO';
    }
    saveCloudDb(state);
    return jsonResponse({ checkin, user: stripPassword(user) }, 201);
  }

  // 7. Tarefas (/api/tasks)
  if (url === '/api/tasks' && method === 'POST') {
    const task = {
      id: Date.now(),
      title: String(body.title || ''),
      project_name: String(body.project_name || ''),
      status: body.status || 'A_FAZER',
      assignee: String(body.assignee || 'Aluno'),
      priority: String(body.priority || 'MEDIA'),
      updated_at: now,
    };
    state.tasks.push(task);
    saveCloudDb(state);
    return jsonResponse({ task }, 201);
  }
  if (url.startsWith('/api/tasks/') && method === 'PATCH') {
    const id = Number(url.split('/').pop());
    const task = state.tasks.find((t) => t.id === id);
    if (task && body.status) task.status = body.status;
    saveCloudDb(state);
    return jsonResponse({ task }, 200);
  }
  if (url.startsWith('/api/tasks/') && method === 'DELETE') {
    const id = Number(url.split('/').pop());
    state.tasks = state.tasks.filter((t) => t.id !== id);
    saveCloudDb(state);
    return jsonResponse({ ok: true }, 200);
  }

  // 8. Agendamentos (/api/bookings)
  if (url === '/api/bookings' && method === 'POST') {
    const mac = state.machines.find((m) => m.id === Number(body.machine_id));
    const conflict = state.bookings.find(
      (b) =>
        b.machine_id === Number(body.machine_id) &&
        b.date === body.date &&
        b.time_slot === body.time_slot &&
        (b.status === 'APROVADO' || b.status === 'BLOQUEADO')
    );
    if (conflict) {
      return jsonResponse(
        { error: 'Este horário já está reservado ou bloqueado para esta máquina.' },
        409
      );
    }
    const booking = {
      id: Date.now(),
      user_id: body.user_id,
      user_name: String(body.user_name || 'Aluno IFES'),
      machine_id: Number(body.machine_id),
      machine_name: mac ? mac.name : 'Equipamento LabMaker',
      date: String(body.date),
      time_slot: String(body.time_slot),
      purpose: String(body.purpose || ''),
      terms_accepted: 1,
      status: (body.is_block ? 'BLOQUEADO' : 'APROVADO') as
        | 'APROVADO'
        | 'BLOQUEADO',
      created_at: now,
    };
    state.bookings.push(booking);
    saveCloudDb(state);
    return jsonResponse({ booking }, 201);
  }
  if (url.startsWith('/api/bookings/') && method === 'PATCH') {
    const id = Number(url.split('/').pop());
    const booking = state.bookings.find((b) => b.id === id);
    if (booking && body.status) booking.status = body.status;
    saveCloudDb(state);
    return jsonResponse({ booking }, 200);
  }

  // 9. Empréstimos (/api/loans)
  if (url === '/api/loans' && method === 'POST') {
    const item = state.inventory.find((i) => i.id === Number(body.item_id));
    const qty = Number(body.quantity || 1);
    if (!item || item.quantity_available < qty) {
      return jsonResponse({ error: 'Quantidade indisponível em estoque.' }, 400);
    }
    item.quantity_available -= qty;
    const loan = {
      id: Date.now(),
      user_id: body.user_id,
      user_name: String(body.user_name || 'Aluno IFES'),
      item_id: item.id,
      item_name: item.item_name,
      quantity: qty,
      return_date: String(body.return_date),
      purpose: String(body.purpose || 'Projeto acadêmico'),
      policy_accepted: 1,
      status: 'ATIVO' as const,
      created_at: now,
    };
    state.loans.unshift(loan);
    saveCloudDb(state);
    return jsonResponse({ loan }, 201);
  }
  if (url.startsWith('/api/loans/') && method === 'PATCH') {
    const id = Number(url.split('/').pop());
    const loan = state.loans.find((l) => l.id === id);
    if (loan && body.status) {
      if (body.status === 'DEVOLVIDO' && loan.status !== 'DEVOLVIDO') {
        const item = state.inventory.find((i) => i.id === loan.item_id);
        if (item) item.quantity_available += loan.quantity;
      }
      loan.status = body.status;
    }
    saveCloudDb(state);
    return jsonResponse({ loan }, 200);
  }

  // 10. Reposições (/api/restocks)
  if (url === '/api/restocks' && method === 'POST') {
    const restock = {
      id: Date.now(),
      user_id: body.user_id,
      user_name: String(body.user_name || 'Aluno IFES'),
      material_name: String(body.material_name || ''),
      category: String(body.category || 'Insumos'),
      quantity_needed: String(body.quantity_needed || '1 unidade'),
      urgency: (body.urgency || 'MEDIA') as 'BAIXA' | 'MEDIA' | 'ALTA',
      justification: String(body.justification || ''),
      status: 'ABERTO' as const,
      created_at: now,
    };
    state.restocks.unshift(restock);
    saveCloudDb(state);
    return jsonResponse({ restock }, 201);
  }
  if (url.startsWith('/api/restocks/') && method === 'PATCH') {
    const id = Number(url.split('/').pop());
    const restock = state.restocks.find((r) => r.id === id);
    if (restock && body.status) restock.status = body.status;
    saveCloudDb(state);
    return jsonResponse({ restock }, 200);
  }

  // 11. Sugestões (/api/suggestions)
  if (url === '/api/suggestions' && method === 'POST') {
    const suggestion = {
      id: Date.now(),
      user_id: body.user_id,
      user_name: String(body.user_name || 'Aluno IFES'),
      title: String(body.title || ''),
      category: String(body.category || 'Melhoria'),
      description: String(body.description || ''),
      status: 'EM_ANALISE' as const,
      admin_reply: '',
      created_at: now,
    };
    state.suggestions.unshift(suggestion);
    saveCloudDb(state);
    return jsonResponse({ suggestion }, 201);
  }
  if (url.startsWith('/api/suggestions/') && method === 'PATCH') {
    const id = Number(url.split('/').pop());
    const suggestion = state.suggestions.find((s) => s.id === id);
    if (suggestion) {
      if (body.status) suggestion.status = body.status;
      if (body.admin_reply !== undefined) suggestion.admin_reply = body.admin_reply;
    }
    saveCloudDb(state);
    return jsonResponse({ suggestion }, 200);
  }

  // 12. Projetos (/api/projects)
  if (url === '/api/projects' && method === 'POST') {
    const project = {
      id: Date.now(),
      title: String(body.title || ''),
      category: String(body.category || 'Impressão 3D'),
      author: String(body.author || 'Equipe LabMaker'),
      description: String(body.description || ''),
      status: String(body.status || 'EM_ANDAMENTO'),
      image_url:
        body.image_url ||
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
      files: Array.isArray(body.files) ? body.files : [],
      approved: body.approved === false ? 0 : 1,
      created_at: now,
    };
    state.projects.unshift(project);
    saveCloudDb(state);
    return jsonResponse({ project }, 201);
  }
  if (url.startsWith('/api/projects/') && method === 'PATCH') {
    const id = Number(url.split('/').pop());
    const project = state.projects.find((p) => p.id === id);
    if (project) {
      if (body.approved !== undefined) project.approved = body.approved ? 1 : 0;
      if (body.status) project.status = body.status;
    }
    saveCloudDb(state);
    return jsonResponse({ project }, 200);
  }

  // 13. Máquinas CRUD (/api/machines)
  if (url === '/api/machines' && method === 'POST') {
    const machine = {
      id: Date.now(),
      name: String(body.name || '').toUpperCase(),
      code: String(body.code || '').toUpperCase(),
      category: String(body.category || 'Prototipagem'),
      short_desc: String(body.short_desc || ''),
      specs: String(body.specs || ''),
      status: (body.status || 'DISPONIVEL') as 'DISPONIVEL' | 'EM_USO' | 'MANUTENCAO',
      image_url:
        body.image_url ||
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
      icon_type: String(body.icon_type || 'printer'),
    };
    state.machines.push(machine);
    saveCloudDb(state);
    return jsonResponse({ machine }, 201);
  }
  if (url.startsWith('/api/machines/') && method === 'PATCH') {
    const id = Number(url.split('/').pop());
    const machine = state.machines.find((m) => m.id === id);
    if (machine) Object.assign(machine, body);
    saveCloudDb(state);
    return jsonResponse({ machine }, 200);
  }
  if (url.startsWith('/api/machines/') && method === 'DELETE') {
    const id = Number(url.split('/').pop());
    state.machines = state.machines.filter((m) => m.id !== id);
    saveCloudDb(state);
    return jsonResponse({ ok: true }, 200);
  }

  // 14. Estoque (/api/inventory)
  if (url === '/api/inventory' && method === 'POST') {
    const item = {
      id: Date.now(),
      item_name: String(body.item_name || ''),
      category: String(body.category || 'Componentes'),
      unit: String(body.unit || 'Unidade'),
      quantity_total: Number(body.quantity_total || 1),
      quantity_available: Number(body.quantity_available ?? body.quantity_total ?? 1),
      min_threshold: 2,
      loanable: 1,
    };
    state.inventory.push(item);
    saveCloudDb(state);
    return jsonResponse({ item }, 201);
  }
  if (url.startsWith('/api/inventory/') && method === 'PATCH') {
    const id = Number(url.split('/').pop());
    const item = state.inventory.find((i) => i.id === id);
    if (item) Object.assign(item, body);
    saveCloudDb(state);
    return jsonResponse({ item }, 200);
  }

  // 15. CMS (/api/site-content/:key)
  if (url.startsWith('/api/site-content/') && method === 'PUT') {
    const key = url.split('/').pop() as keyof BootstrapData['siteContent'];
    if (key && body.value) {
      (state.siteContent as unknown as Record<string, unknown>)[key] = body.value;
      saveCloudDb(state);
    }
    return jsonResponse({ key, value: body.value }, 200);
  }

  // 16. Usuários Admin (/api/users)
  if (url === '/api/users' && method === 'POST') {
    const validRole: UserRole = ['VISITANTE', 'ALUNO', 'ADMIN'].includes(body.role)
      ? body.role
      : 'ALUNO';
    const created: StoredUser = {
      id: Date.now(),
      name: String(body.name || ''),
      role: validRole,
      email: String(body.email || '').toLowerCase(),
      password: String(body.password || 'ifes123'),
      matricula: String(body.matricula || ''),
      course: String(body.course || 'IFES Campus Serra'),
      phone: '',
      xp: validRole === 'ADMIN' ? 3000 : 300,
      level: validRole === 'ADMIN' ? 10 : 2,
      badges: ['Membro Verificado'],
    };
    state.users.push(created);
    saveCloudDb(state);
    return jsonResponse({ user: stripPassword(created) }, 201);
  }
  if (url.endsWith('/role') && method === 'PATCH') {
    const parts = url.split('/');
    const id = Number(parts[parts.length - 2]);
    const target = state.users.find((u) => u.id === id);
    if (target && body.role) target.role = body.role;
    saveCloudDb(state);
    return jsonResponse({ user: target ? stripPassword(target) : null }, 200);
  }

  return jsonResponse({ ok: true }, 200);
}

const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export async function apiFetch(url: string, init?: RequestInit): Promise<Response> {
  if (isLocalhost) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 1800);
      const res = await fetch(url, { ...init, signal: controller.signal });
      clearTimeout(timeout);
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        return res;
      }
    } catch {
      // Se o backend local não estiver rodando, cai transparentemente para o motor persistente local
    }
  }
  return handleCloudRequest(url, init);
}
