import { Machine, ServiceItem } from '../types';

export interface EquipmentSpecItem {
  label: string;
  value: string;
}

export interface EquipmentMaterialItem {
  name: string;
  note: string;
}

export interface EquipmentDetail {
  tagline: string;
  cardSummary: string;
  cardHighlights: string[];
  overviewParagraphs: string[];
  technicalSpecs: EquipmentSpecItem[];
  materials: EquipmentMaterialItem[];
  prohibitedMaterials?: string[];
  acceptedFormats: string[];
  recommendedSoftware: string[];
  applications: string[];
  preparationSteps: string[];
  safetyGuidelines: string[];
  relatedServiceIds: string[];
}

export interface ServiceWorkflowStep {
  title: string;
  detail: string;
}

export interface EnrichedService {
  id: string;
  title: string;
  icon: 'cube' | 'bolt' | 'flame' | 'cog' | 'scan' | 'cpu';
  categoryTag: string;
  modality: string;
  cardDescription: string;
  cardHighlights: string[];
  overviewParagraphs: string[];
  deliverables: string[];
  workflowSteps: ServiceWorkflowStep[];
  requirements: string[];
  targetAudience: string;
  relatedMachineCodes: string[];
  bookingType: 'equipamento' | 'laboratorio';
}

export interface LabOverviewPillar {
  title: string;
  subtitle: string;
  description: string;
}

export const LAB_OVERVIEW_PILLARS: LabOverviewPillar[] = [
  {
    title: 'Da Ideia ao Protótipo Funcional',
    subtitle: 'Ecossistema Multiprocesso',
    description:
      'O parque tecnológico do Bloco 8 (Térreo) integra manufatura aditiva (FDM e SLA), corte a laser CO₂, usinagem CNC, fresagem de circuitos impressos, digitalização 3D e bancadas de eletrônica embarcada em um único fluxo contínuo.',
  },
  {
    title: 'Preparação Técnica & Formatos Padronizados',
    subtitle: 'Qualidade & Repetibilidade',
    description:
      'Cada tecnologia trabalha com tolerâncias, espessuras e extensões próprias — como .STL e .3MF na impressão 3D, .DXF e .SVG no corte a laser e Gerber/Excellon (.GBR/.DRL) na prototipagem de placas de circuito impresso.',
  },
  {
    title: 'Operação Assistida & Cultura de Segurança',
    subtitle: 'Ensino, Pesquisa e Extensão',
    description:
      'Todos os equipamentos operam com acompanhamento de docentes e monitores, protocolos específicos de EPIs (óculos, luvas nitrílicas, exaustão e aspiração de particulados) e política institucional de uso consciente de insumos.',
  },
];

export const EQUIPMENT_DETAILS_BY_CODE: Record<string, EquipmentDetail> = {
  'CNC-PCB-01': {
    tagline:
      'Fresagem mecânica de placas de circuito impresso por isolamento de trilhas (isolation routing) e bancada de soldagem SMD/Reflow.',
    cardSummary:
      'Produza placas de circuito impresso face simples ou dupla em fenolite e FR-4 no mesmo dia, sem uso de percloreto de ferro ou reagentes corrosivos.',
    cardHighlights: ['Trilhas ≥ 0,4 mm', 'Gerber .GBR / .DRL', 'Estação SMD'],
    overviewParagraphs: [
      'A estação de Fabricação de PCIs utiliza fresagem CNC de alta rotação (linha Protomat) para remover seletivamente uma fina camada de cobre ao redor das trilhas, pads e planos de terra — técnica conhecida como roteamento por isolamento (isolation routing).',
      'Por dispensar banhos químicos corrosivos, o processo permite validar protótipos analógicos, digitais, fontes chaveadas e shields para microcontroladores em poucas horas, integrando furação automática de ilhas PTH, recorte do contorno da placa e montagem com estação de ar quente e reflow.',
    ],
    technicalSpecs: [
      { label: 'Princípio de Usinagem', value: 'Isolation routing mecânico (V-bit / microfresa)' },
      { label: 'Largura Mínima de Trilha', value: '≥ 0,40 mm (recomendado 0,60 mm)' },
      { label: 'Espaçamento (Clearance)', value: '≥ 0,35 mm a 0,50 mm entre trilhas e pads' },
      { label: 'Furação & Contorno', value: 'Brocas 0,8–1,2 mm + fresa Edge.Cuts' },
      { label: 'Mapeamento de Superfície', value: 'Nivelamento automático / medição em Z' },
      { label: 'Montagem & Acabamento', value: 'Estação SMD, ar quente, fluxo e reflow' },
    ],
    materials: [
      {
        name: 'Fenolite cobreado (FR-1 / FR-2)',
        note: 'Indicado para circuitos didáticos, provas de conceito rápidas e protótipos de baixo custo.',
      },
      {
        name: 'Fibra de vidro FR-4 (face simples ou dupla)',
        note: 'Maior rigidez mecânica, estabilidade térmica e isolamento elétrico para projetos finais e TCCs.',
      },
      {
        name: 'Insumos de soldagem PTH e SMD',
        note: 'Estanho lead-free ou padrão, pasta de solda, fluxo pastoso e malha dessoldadora.',
      },
    ],
    prohibitedMaterials: [
      'Placas metálicas ferrosas ou laminados com cobre espesso fora de especificação sem avaliação técnica prévia.',
    ],
    acceptedFormats: ['Gerber (.GBR)', 'Excellon (.DRL)', 'KiCad (.kicad_pcb)', 'Edge.Cuts'],
    recommendedSoftware: ['KiCad (DRC configurado)', 'FlatCAM / LPKF CircuitPro', 'EasyEDA'],
    applications: [
      'Placas de controle PID e sensores ópticos para robótica de competição',
      'Shields customizados para ESP32, Arduino e módulos LoRaWAN',
      'Circuitos de condicionamento de sinais, drivers de potência e instrumentação',
    ],
    preparationSteps: [
      'Configure as regras de projeto (DRC) no KiCad com trilhas ≥ 0,40 mm, clearance ≥ 0,40 mm e pads robustos para furação.',
      'Remova ilhas de cobre flutuantes (isolated copper islands) para evitar que cavacos soltos causem curtos ou travem a fresa.',
      'Exporte os arquivos Gerber das camadas de cobre, o arquivo de furação Excellon (.drl) em milímetros e o contorno fechado na camada Edge.Cuts.',
    ],
    safetyGuidelines: [
      'O pó gerado na fresagem do FR-4 contém fibra de vidro e resina epóxi altamente irritantes aos pulmões: opere somente com o sistema de aspiração a vácuo ligado.',
      'Nunca sopre o pó da placa com a boca ou ar comprimido após a usinagem; utilize o aspirador dedicado ou pincel úmido.',
      'Use óculos de proteção em toda a operação e aguarde a parada total do spindle antes de trocar ferramentas ou tocar na placa.',
    ],
    relatedServiceIds: ['srv-pci', 'srv-eletronica'],
  },
  'PRN-FDM-02': {
    tagline:
      'Manufatura aditiva por extrusão termoplástica em impressoras fechadas de alta velocidade (Creality K1 Max & Bambu Lab).',
    cardSummary:
      'Construa peças funcionais, caixas de eletrônica, garras robóticas e modelos didáticos camada a camada com ampla variedade de termoplásticos.',
    cardHighlights: ['300×300×300 mm', 'PLA · PETG · ABS · TPU', 'Bico 0,4 mm'],
    overviewParagraphs: [
      'Na impressão 3D FDM (Modelagem por Deposição Fundida), um filamento termoplástico é tracionado até um bico aquecido e depositado com precisão sobre a mesa de construção, formando objetos tridimensionais sólidos a partir de fatias digitais.',
      'O LabMaker dispõe de estações de alta vazão com volume de até 300 × 300 × 300 mm e gabinete fechado, permitindo desde protótipos visuais rápidos em PLA até peças mecânicas resistentes ao calor em ABS, suportes estruturais em PETG e componentes flexíveis em TPU.',
    ],
    technicalSpecs: [
      { label: 'Volume Útil Máximo', value: 'Até 300 × 300 × 300 mm' },
      { label: 'Diâmetro de Bico Padrão', value: '0,4 mm High-Flow (1,75 mm de filamento)' },
      { label: 'Altura de Camada', value: '0,10 mm (alta definição) a 0,32 mm (protótipo rápido)' },
      { label: 'Folga de Encaixe Recomendada', value: '0,4 mm a 0,6 mm entre peças móveis' },
      { label: 'Espessura Mínima de Parede', value: '1,2 mm (equivalente a 3 perímetros)' },
      { label: 'Preenchimento (Infill)', value: '15% a 40% (padrão giroide ou cúbico)' },
    ],
    materials: [
      {
        name: 'PLA (190–220 °C · Mesa 50–60 °C)',
        note: 'Fácil impressão, excelente acabamento superficial e mínimo empenamento. Ideal para maquetes e protótipos visuais (amolece acima de ~55 °C).',
      },
      {
        name: 'PETG (220–250 °C · Mesa 70–80 °C)',
        note: 'Ótima adesão entre camadas, maior tenacidade e resistência química/umidade para suportes funcionais e uso externo moderado.',
      },
      {
        name: 'ABS (230–260 °C · Mesa 90–110 °C)',
        note: 'Alta resistência ao impacto e térmica (até ~85–95 °C). Exige câmara fechada e ventilação devido ao empenamento e liberação de estireno.',
      },
      {
        name: 'TPU (210–230 °C · Mesa 30–60 °C)',
        note: 'Elastômero flexível para amortecedores, vedações e garras robóticas; impresso em baixa velocidade (20–40 mm/s) com extrusão direta.',
      },
    ],
    acceptedFormats: ['.STL', '.3MF', '.OBJ', '.STEP (fatiamento moderno)'],
    recommendedSoftware: ['OrcaSlicer', 'Bambu Studio', 'Creality Print', 'PrusaSlicer'],
    applications: [
      'Carenagens e estruturas leves para robôs móveis, drones e veículos autônomos',
      'Gabinetes sob medida para sensores IoT, fontes e placas eletrônicas',
      'Tecnologias assistivas, próteses didáticas e modelos táteis acessíveis',
    ],
    preparationSteps: [
      'Exporte o modelo sólido em .STL ou .3MF com malha fechada (manifold) e unidades em milímetros.',
      'Oriente a peça para reduzir ângulos salientes acima de 45° e otimizar a resistência mecânica no sentido das camadas.',
      'Verifique tempo estimado, massa de filamento e acompanhe a impressão das primeiras camadas para confirmar a adesão à mesa.',
    ],
    safetyGuidelines: [
      'Mantenha as portas da câmara fechadas ao imprimir ABS e utilize a ventilação/filtragem do ambiente para evitar exposição a vapores de estireno.',
      'Nunca toque no conjunto hotend/bico (acima de 200 °C) ou na mesa aquecida durante o ciclo; aguarde o resfriamento antes de remover a peça.',
      'Utilize espátula apropriada mantendo os dedos fora da trajetória da lâmina ao destacar peças aderidas.',
    ],
    relatedServiceIds: ['srv-3d'],
  },
  'CNC-ROUTER-03': {
    tagline:
      'Usinagem CNC subtrativa 2.5D e 3D de grande formato com spindle refrigerado a água de 2,2 kW.',
    cardSummary:
      'Execute cortes estruturais, rebaixos, entalhes e furações de alta precisão em madeira, MDF, acrílico e polímeros de engenharia.',
    cardHighlights: ['600 × 900 mm', 'Spindle 2,2 kW', 'Precisão 0,05 mm'],
    overviewParagraphs: [
      'A Router CNC realiza manufatura subtrativa controlada por computador: fresas rotativas de metal duro removem material de chapas ou blocos maciços seguindo trajetórias 2.5D e 3D geradas em software CAM.',
      'Com área útil de 600 × 900 mm e spindle de 2,2 kW refrigerado a água, a estação é indicada para peças que demandam maior robustez estrutural do que a impressão 3D ou espessuras superiores às comportadas pelo corte a laser.',
    ],
    technicalSpecs: [
      { label: 'Área Útil de Trabalho', value: '600 × 900 mm' },
      { label: 'Motorização do Eixo (Spindle)', value: '2,2 kW refrigerado a água' },
      { label: 'Repetibilidade / Precisão', value: 'Até 0,05 mm' },
      { label: 'Controlador & Comando', value: 'GRBL / Mach3 via G-Code padrão' },
      { label: 'Estratégias Suportadas', value: 'Desbaste, contorno, bolsões (pockets) e relevo 3D' },
      { label: 'Fixação na Mesa', value: 'Grampos mecânicos, parafusos de sacrifício ou dupla face industrial' },
    ],
    materials: [
      {
        name: 'Madeiras maciças, compensado naval e MDF de alta densidade',
        note: 'Estruturas de mobiliário técnico, gabaritos de montagem, bases de bancada e moldes.',
      },
      {
        name: 'Polímeros de engenharia (PEAD, Nylon, Acetal/POM e Acrílico)',
        note: 'Engrenagens robustas, mancais deslizantes, painéis espessos e isoladores mecânicos.',
      },
      {
        name: 'Metais não ferrosos macios (alumínio/latão em passes leves)',
        note: 'Operação condicionada à avaliação prévia da coordenação técnica e fresa adequada.',
      },
    ],
    prohibitedMaterials: [
      'Aços temperados, ferro fundido, vidro, cerâmica ou materiais sem fixação rígida na mesa de sacrifício.',
    ],
    acceptedFormats: ['.DXF', '.STEP', '.IGES', '.STL', 'G-Code (.nc / .tap)'],
    recommendedSoftware: ['Fusion 360 (CAM)', 'Aspire / VCarve', 'FreeCAD Path'],
    applications: [
      'Chassis estruturais de alta rigidez e bases para braços robóticos',
      'Gabaritos de furação e dispositivos de fixação para oficinas e pesquisa',
      'Moldes para termoformagem, compósitos ou fundição em silicone',
    ],
    preparationSteps: [
      'Defina o diâmetro exato da fresa, velocidade de avanço (feed rate) e passo vertical conservador conforme a dureza do material.',
      'Prenda firmemente a chapa à mesa de sacrifício garantindo que grampos e parafusos fiquem fora do caminho da ferramenta.',
      'Realize o zeramento dos eixos X, Y e Z (zero-peça) e faça uma simulação seca (dry run) acima da peça antes de acionar o corte real.',
    ],
    safetyGuidelines: [
      'Use obrigatoriamente óculos de proteção contra projeção de cavacos, protetor auricular e calçado fechado.',
      'Prenda cabelos longos, remova anéis/pulseiras e evite roupas com mangas largas que possam enroscar no mandril em rotação.',
      'Nunca aproxime as mãos da área de corte nem tente limpar cavacos com o spindle ligado; aguarde a parada completa do eixo.',
    ],
    relatedServiceIds: ['srv-cnc'],
  },
  'PRN-SLA-04': {
    tagline:
      'Estereolitografia MSLA 8K para peças com acabamento liso, microgeometrias e resolução submilimétrica.',
    cardSummary:
      'Ideal para engrenagens finas, canais microfluídicos, encapsulamentos estanques e modelos didáticos com camada a partir de 0,02 mm.',
    cardHighlights: ['Tela Mono 8K', 'Camadas 0,02 mm', 'Wash & Cure UV'],
    overviewParagraphs: [
      'A impressão 3D por estereolitografia (SLA / MSLA) utiliza uma tela LCD monocromática de resolução 8K e fonte de luz UV para curar seletivamente camadas finíssimas de resina fotossensível líquida.',
      'Diferente do processo FDM, as peças em resina apresentam superfície praticamente lisa sem marcas evidentes de camada e fidelidade geométrica superior. Todo o ciclo inclui lavagem em solvente na estação dedicada e pós-cura UV para estabilização química e mecânica.',
    ],
    technicalSpecs: [
      { label: 'Tecnologia Óptica', value: 'MSLA com tela monocromática 8K (405 nm)' },
      { label: 'Resolução Vertical', value: '0,02 mm a 0,05 mm por camada' },
      { label: 'Orientação Recomendada', value: 'Inclinação de 30° a 45° para aliviar sucção no filme FEP' },
      { label: 'Peças Ocas', value: 'Furos de drenagem obrigatórios (≥ 3 mm) para escoar resina' },
      { label: 'Pós-processamento', value: 'Estação Wash & Cure dedicada (solvente + cura UV)' },
      { label: 'Acabamento', value: 'Superfície lisa de alta precisão para encaixes finos' },
    ],
    materials: [
      {
        name: 'Resina Standard',
        note: 'Altíssima nitidez estética para modelos anatômicos, maquetes detalhadas e validação visual.',
      },
      {
        name: 'Resina Tough / Tipo ABS (Engenharia)',
        note: 'Maior resistência a trincas e tenacidade para conectores delicados, engrenagens e carenagens pequenas.',
      },
      {
        name: 'Resina Flexível / Técnica',
        note: 'Aplicações específicas com elasticidade controlada conforme disponibilidade do estoque.',
      },
    ],
    acceptedFormats: ['.STL', '.OBJ', '.3MF', 'Arquivos fatiados (CTB / GOO)'],
    recommendedSoftware: ['Chitubox', 'Lychee Slicer', 'Meshmixer (furos de drenagem)'],
    applications: [
      'Microengrenagens, roscas finas e peças para dispositivos microfluídicos',
      'Encapsulamentos compactos e conectores de alta precisão dimensional',
      'Moldes mestres lisos para replicação em borracha de silicone',
    ],
    preparationSteps: [
      'Incline a peça entre 30° e 45° no fatiador e adicione suportes médios/pesados nas regiões inferiores sujeitas a força de descolamento.',
      'Se o modelo for oco para economizar resina, insira pelo menos dois furos de drenagem nas extremidades para evitar aprisionamento de líquido.',
      'Após a impressão, realize a lavagem em álcool isopropílico (IPA), remova os suportes e execute o ciclo completo na câmara de pós-cura UV.',
    ],
    safetyGuidelines: [
      'Resina líquida não curada é tóxica e altamente alergênica: use SEMPRE luvas de nitrila (luvas de látex são permeáveis à resina) e óculos de proteção.',
      'O álcool isopropílico (IPA ≥ 90–99%) usado na lavagem é inflamável e volátil: mantenha os recipientes tampados e opere em área ventilada longe de chamas ou faíscas.',
      'NUNCA descarte resina líquida ou IPA contaminado na pia ou rede de esgoto; exponha o resíduo à luz UV para solidificação completa antes do descarte adequado.',
    ],
    relatedServiceIds: ['srv-3d'],
  },
  'LASER-CO2-05': {
    tagline:
      'Corte vetorial e gravação térmica de alta velocidade com tubo CO₂ 100W Ruida, exaustão e chiller industrial.',
    cardSummary:
      'Processe chapas de acrílico, MDF, papelão e couro com cortes limpos, gravações em escala de cinza e encaixes precisos em área de 1000×800 mm.',
    cardHighlights: ['1000 × 800 mm', 'Laser CO₂ 100W', 'Kerf 0,1–0,3 mm'],
    overviewParagraphs: [
      'A cortadora a laser CO₂ de 100W concentra um feixe infravermelho sobre materiais não metálicos para vaporizar ou gravar geometrias vetoriais 2D sem contato físico nem desgaste mecânico de ferramenta.',
      'Equipada com controlador Ruida, resfriamento ativo via chiller CW-5000, assistência de ar comprimido (air assist) e exaustão dedicada, a máquina entrega bordas vitrificadas em acrílico e cortes rápidos e repetíveis em MDF para caixas finger-joint, chassis e painéis.',
    ],
    technicalSpecs: [
      { label: 'Potência do Tubo Laser', value: 'CO₂ 100W com controlador Ruida' },
      { label: 'Área Útil da Mesa', value: '1000 × 800 mm' },
      { label: 'Largura do Feixe (Kerf)', value: '0,10 mm a 0,30 mm conforme lente e espessura' },
      { label: 'Unidade & Escala do Arquivo', value: 'Milímetros em escala real 1:1 (cores por camada)' },
      { label: 'Sistema Auxiliar Obrigatório', value: 'Chiller CW-5000 + Exaustor + Air Assist' },
      { label: 'Software de Operação', value: 'RDWorks V8' },
    ],
    materials: [
      {
        name: 'Acrílico PMMA (Cast ou Extrudado, 2 a 10 mm)',
        note: 'Cortes com acabamento brilhante/vitrificado (especialmente no acrílico cast) para painéis, visores e suportes.',
      },
      {
        name: 'MDF cru ou laminado (3 a 6 mm recomendados)',
        note: 'Excelente para caixas modulares com encaixes dedo, maquetes arquitetônicas e kits didáticos.',
      },
      {
        name: 'Papelão Paraná, papel cartão técnico, EVA e couro vegetal',
        note: 'Gravações finas, moldes de embalagem, juntas flexíveis e sinalização personalizada.',
      },
    ],
    prohibitedMaterials: [
      'PROIBIDO: PVC, vinil adesivo, courino sintético com cloro e plásticos clorados — liberam gás cloro (Cl₂) e ácido clorídrico (HCl), altamente tóxicos ao operador e corrosivos aos espelhos, lente e trilhos da máquina.',
      'PROIBIDO: Policarbonato espesso (amarela e inflama), PTFE/Teflon, fibra de vidro/carbono com epóxi e espumas desconhecidas.',
    ],
    acceptedFormats: ['.DXF', '.SVG', '.AI / .PDF vetorial (textos convertidos em curvas)'],
    recommendedSoftware: ['Inkscape', 'CorelDRAW / Illustrator', 'AutoCAD / LibreCAD', 'RDWorks V8'],
    applications: [
      'Gabinetes modulares para eletrônica e painéis frontais com furação para displays e botões',
      'Kits educacionais de robótica e experimentos de física em MDF e acrílico',
      'Gravação de logotipos, escalas técnicas, placas patrimoniais e troféus acadêmicos',
    ],
    preparationSteps: [
      'Converta todos os textos em curvas/caminhos e elimine linhas duplicadas sobrepostas que fariam o laser passar duas vezes no mesmo ponto.',
      'Separe os traços por cores distintas para diferenciar corte externo, corte interno, vinco e gravação (raster).',
      'Em encaixes de pressão (finger-joint), aplique compensação de kerf (tipicamente 0,10–0,20 mm) e faça um pequeno corpo de prova antes da chapa inteira.',
    ],
    safetyGuidelines: [
      'NUNCA deixe a cortadora a laser funcionando sem supervisão visual contínua: há risco permanente de ignição em MDF, papelão e acrílico.',
      'Confirme antes de iniciar o trabalho que o chiller CW-5000 (temperatura da água), o exaustor de fumaça e o air assist estão ligados.',
      'Em caso de princípio de chama, pressione imediatamente o botão de emergência (E-Stop), mantenha a tampa fechada para abafar o oxigênio e acione o extintor de CO₂.',
    ],
    relatedServiceIds: ['srv-laser'],
  },
  'ELB-IOT-06': {
    tagline:
      'Bancada instrumentada para desenvolvimento, depuração e testes de hardware com osciloscópio, fonte assimétrica e estação SMD.',
    cardSummary:
      'Diagnostique sinais digitais e analógicos, alimente protótipos com corrente controlada e solde componentes PTH ou SMD com segurança.',
    cardHighlights: ['Osciloscópio 100 MHz', 'Fonte Dupla 30 V / 5 A', 'Solda & Ar Quente'],
    overviewParagraphs: [
      'A Bancada Arduino & IoT concentra os instrumentos de medição, alimentação e retrabalho eletrônico necessários para tirar placas e sistemas embarcados do papel com confiabilidade.',
      'Equipada com osciloscópio digital de 4 canais e 100 MHz, fonte de bancada assimétrica dupla de 30 V / 5 A com proteção contra curto-circuito, multímetros, ferros de solda e soprador térmico SMD, além de kits ESP32, Arduino e sensores para testes rápidos.',
    ],
    technicalSpecs: [
      { label: 'Instrumentação de Sinais', value: 'Osciloscópio digital 4 canais · 100 MHz' },
      { label: 'Alimentação Regulada', value: 'Fonte dupla assimétrica 0–30 V / até 5 A por canal' },
      { label: 'Estação de Soldagem', value: 'Ferro de solda Hikari + Soprador de ar quente SMD' },
      { label: 'Plataformas de Teste', value: 'ESP32, Arduino Uno/Mega/Nano, sensores e atuadores' },
      { label: 'Medição Portátil', value: 'Multímetros digitais True RMS e analisador lógico' },
      { label: 'Organização de Bancada', value: 'Manta antiestática ESD, suporte articulado e exaustor de fumos' },
    ],
    materials: [
      {
        name: 'Solda eletrônica, fluxo, malha dessoldadora e fita Kapton',
        note: 'Disponíveis na bancada para montagem e retrabalho de componentes PTH e SMD.',
      },
      {
        name: 'Protoboards, jumpers, resistores, capacitores e reguladores',
        note: 'Insumos básicos para montagem de circuitos de prova e condicionamento de sinais.',
      },
      {
        name: 'Módulos Wi-Fi/BLE, LoRa, relés e drivers de motor',
        note: 'Utilizados em integração de sistemas IoT, telemetria e robótica (também disponíveis via empréstimo).',
      },
    ],
    acceptedFormats: ['Esquemáticos (.PDF)', 'Firmwares Arduino IDE / PlatformIO', 'ESP-IDF / MicroPython'],
    recommendedSoftware: ['Arduino IDE', 'VS Code + PlatformIO', 'KiCad Schematic', 'Serial Plotter'],
    applications: [
      'Depuração de barramentos I2C, SPI, UART, PWM e resposta de sensores no osciloscópio',
      'Testes de consumo elétrico e proteção de drivers de motores e atuadores',
      'Retrabalho de placas SMD, troca de reguladores e montagem final de protótipos IoT',
    ],
    preparationSteps: [
      'Antes de energizar uma placa recém-soldada, verifique com o multímetro em modo continuidade se não há curto entre VCC e GND.',
      'Ajuste a tensão e limite a corrente máxima da fonte assimétrica (ex.: 200–300 mA para lógica de 3,3 V/5 V) antes de conectar o protótipo.',
      'Verifique a referência de terra (GND) das pontas de prova do osciloscópio antes de medir circuitos alimentados por fontes distintas.',
    ],
    safetyGuidelines: [
      'Ligue o exaustor de fumos de solda durante toda a soldagem e lave as mãos após manusear solda e fluxo.',
      'Sempre apoie o ferro de solda e o soprador térmico nos suportes metálicos originais e use óculos de proteção ao cortar terminais.',
      'Proteja placas sensíveis trabalhando sobre a manta ESD e respeite os limites de tensão de entrada dos pinos de 3,3 V (ESP32).',
    ],
    relatedServiceIds: ['srv-eletronica', 'srv-pci'],
  },
  'SCN-3D-07': {
    tagline:
      'Digitalização tridimensional óptica com mesa giratória sincronizada para metrologia e engenharia reversa.',
    cardSummary:
      'Capture a geometria real de objetos físicos e peças danificadas gerando malhas .STL, .OBJ e .PLY prontas para edição CAD ou impressão 3D.',
    cardHighlights: ['Precisão até 0,1 mm', 'Mesa Giratória', '.STL · .OBJ · .PLY'],
    overviewParagraphs: [
      'O Scanner 3D Óptico projeta padrões de luz estruturada sobre a superfície de objetos físicos enquanto câmeras de alta resolução registram as deformações do padrão para reconstruir uma nuvem de pontos tridimensional densa.',
      'Com precisão de até 0,1 mm e mesa giratória sincronizada, o equipamento viabiliza processos de engenharia reversa, reposição de peças mecânicas sem desenho original, digitalização de formas orgânicas e inspeção dimensional comparativa.',
    ],
    technicalSpecs: [
      { label: 'Princípio de Captura', value: 'Luz estruturada óptica com mesa giratória sincronizada' },
      { label: 'Precisão Volumétrica', value: 'Até 0,1 mm (conforme porte e textura do objeto)' },
      { label: 'Modos de Escaneamento', value: 'Mesa automática (peças pequenas/médias) ou captura manual' },
      { label: 'Alinhamento de Varreduras', value: 'Por geometria, textura ou marcadores fiduciais' },
      { label: 'Saída de Malha', value: 'Nuvem de pontos e malha poligonal fechada (watertight)' },
      { label: 'Destino do Fluxo', value: 'Impressão 3D direta ou conversão em CAD paramétrico' },
    ],
    materials: [
      {
        name: 'Objetos opacos de cor clara ou fosca (plástico, madeira, gesso, cerâmica)',
        note: 'Apresentam melhor leitura direta sem necessidade de tratamento superficial.',
      },
      {
        name: 'Superfícies escuras, espelhadas ou transparentes',
        note: 'Podem ser digitalizadas mediante aplicação prévia de spray fosqueador removível específico.',
      },
    ],
    acceptedFormats: ['Exportação .STL', 'Exportação .OBJ', 'Exportação .PLY', 'Conversão para .STEP / .IGES'],
    recommendedSoftware: ['Software nativo do Scanner', 'MeshLab / CloudCompare', 'Blender / Fusion 360'],
    applications: [
      'Engenharia reversa de engrenagens, suportes ou carenagens quebradas para reposição em 3D',
      'Digitalização de peças anatômicas ou ergonômicas para adaptação de tecnologias assistivas',
      'Modelagem de gabaritos e berços sob medida em corte a laser ou CNC a partir do objeto real',
    ],
    preparationSteps: [
      'Limpe a peça e posicione-a firmemente no centro da mesa giratória; peças simétricas ou lisas podem exigir marcadores de referência.',
      'Evite iluminação solar direta ou variações bruscas de luz sobre a estação durante a captura.',
      'Realize múltiplas tomadas em ângulos diferentes para cobrir cavidades e base inferior antes de mesclar e fechar a malha no software.',
    ],
    safetyGuidelines: [
      'Não direcione o projetor óptico ou emissor diretamente para os olhos a curta distância.',
      'Se utilizar spray fosqueador em peças reflexivas, aplique em local ventilado e limpe completamente o objeto antes de retorná-lo ao uso.',
      'Manuseie a mesa giratória e a cabeça óptica com cuidado evitando impactos ou desalinhamento da calibração.',
    ],
    relatedServiceIds: ['srv-scanner', 'srv-3d'],
  },
};

export function getEquipmentDetail(machine: Machine): EquipmentDetail {
  const known = EQUIPMENT_DETAILS_BY_CODE[machine.code];
  if (known) return known;

  const specTokens = machine.specs
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    tagline: machine.short_desc,
    cardSummary: machine.short_desc,
    cardHighlights: specTokens.slice(0, 3),
    overviewParagraphs: [
      machine.short_desc,
      `Equipamento integrante da categoria ${machine.category} do LabMaker · IFES Campus Serra, disponível para projetos acadêmicos, pesquisa aplicada e ações de extensão mediante acompanhamento técnico.`,
    ],
    technicalSpecs: specTokens.map((item, idx) => ({
      label: `Especificação ${idx + 1}`,
      value: item,
    })),
    materials: [
      {
        name: 'Materiais homologados pela coordenação técnica',
        note: 'Consulte a equipe do laboratório para validar espessura, dimensões e compatibilidade antes do uso.',
      },
    ],
    acceptedFormats: ['Consultar padrão da estação'],
    recommendedSoftware: ['Softwares livres e acadêmicos indicados pelo laboratório'],
    applications: [
      'Projetos integradores de ensino técnico e graduação',
      'Pesquisa aplicada, iniciação científica e TCCs',
    ],
    preparationSteps: [
      'Valide previamente os arquivos digitais e o material com a equipe técnica do laboratório.',
      'Verifique a disponibilidade da estação na agenda oficial antes de iniciar o procedimento.',
    ],
    safetyGuidelines: [
      'Utilize os EPIs obrigatórios indicados na bancada (óculos de proteção e calçado fechado).',
      'Opere o equipamento somente após orientação inicial da equipe responsável pelo LabMaker.',
    ],
    relatedServiceIds: ['srv-3d'],
  };
}

const ENRICHED_SERVICE_CATALOG: Record<string, Omit<EnrichedService, 'id'>> = {
  'srv-3d': {
    title: 'PROTOTIPAGEM 3D (FDM & RESINA SLA)',
    icon: 'cube',
    categoryTag: 'Manufatura Aditiva',
    modality: 'Consultoria de fatiamento + fabricação assistida',
    cardDescription:
      'Orientação completa desde a validação da malha CAD até a impressão em filamentos técnicos (PLA, PETG, ABS, TPU) ou resina SLA 8K com pós-cura UV.',
    cardHighlights: ['FDM & SLA 8K', 'Revisão de Malha', 'Pós-processamento'],
    overviewParagraphs: [
      'O serviço de Prototipagem 3D apoia estudantes, pesquisadores e parceiros na escolha da tecnologia aditiva mais adequada ao objetivo do projeto: FDM para resistência mecânica, volume maior e custo reduzido, ou SLA 8K para superfícies lisas e detalhes submilimétricos.',
      'A equipe auxilia na revisão da integridade do arquivo digital, definição de orientação de impressão, densidade de preenchimento, folgas para encaixes móveis e na etapa de acabamento e cura UV.',
    ],
    deliverables: [
      'Validação técnica de espessura de parede, ângulos críticos e tolerâncias de encaixe',
      'Parametrização de fatiamento (altura de camada, suportes e preenchimento)',
      'Execução em impressora FDM ou MSLA 8K com lavagem IPA e cura UV quando aplicável',
    ],
    workflowSteps: [
      {
        title: 'Análise do Modelo 3D',
        detail: 'Conferência de malha fechada, escala em milímetros e seleção entre filamento (FDM) ou resina (SLA).',
      },
      {
        title: 'Seleção de Polímero & Parâmetros',
        detail: 'Escolha entre PLA, PETG, ABS, TPU ou resina conforme esforço mecânico e temperatura de trabalho.',
      },
      {
        title: 'Fatiamento & Estimativa',
        detail: 'Geração do código de impressão com previsão de tempo, massa/volume de insumo e suportes.',
      },
      {
        title: 'Impressão & Acabamento',
        detail: 'Acompanhamento inicial na estação, remoção de suportes e pós-cura UV (em resina).',
      },
    ],
    requirements: ['.STL, .3MF ou .OBJ em escala real (mm)', 'Indicação de material e aplicação da peça'],
    targetAudience: 'Alunos, docentes, projetos integradores, TCCs, iniciação científica e projetos cooperados.',
    relatedMachineCodes: ['PRN-FDM-02', 'PRN-SLA-04'],
    bookingType: 'equipamento',
  },
  'srv-pci': {
    title: 'CONFECÇÃO & MONTAGEM DE PCI',
    icon: 'bolt',
    categoryTag: 'Eletrônica & Hardware',
    modality: 'Fresagem por isolamento + suporte SMD/PTH',
    cardDescription:
      'Transforme esquemáticos KiCad ou arquivos Gerber em placas de circuito impresso funcionais por fresagem mecânica, com furação e estação de soldagem.',
    cardHighlights: ['KiCad / Gerber', 'Face Simples ou Dupla', 'Reflow & SMD'],
    overviewParagraphs: [
      'Voltado a projetos de eletrônica analógica, potência, automação e sistemas embarcados, o serviço viabiliza a fabricação rápida de PCIs em fenolite ou fibra de vidro FR-4 sem uso de corrosão química.',
      'Além da usinagem das trilhas e furação automática, o laboratório disponibiliza estação de retrabalho com ar quente, fluxo, multímetros e osciloscópio para validação elétrica imediata da placa montada.',
    ],
    deliverables: [
      'Revisão de regras de projeto (DRC) para compatibilidade com fresagem CNC',
      'Fresagem de isolamento de trilhas, furação PTH e recorte de contorno (Edge.Cuts)',
      'Acesso à bancada de soldagem PTH/SMD e testes iniciais de continuidade',
    ],
    workflowSteps: [
      {
        title: 'Conferência do Layout (DRC)',
        detail: 'Verificação de largura de trilha (≥ 0,4 mm), espaçamento (≥ 0,35 mm) e ausência de ilhas soltas.',
      },
      {
        title: 'Preparação CAM',
        detail: 'Conversão dos arquivos Gerber (.GBR) e Excellon (.DRL) para percursos de fresa e broca.',
      },
      {
        title: 'Fresagem & Furação',
        detail: 'Nivelamento automático do laminado, usinagem das trilhas e recorte final com aspiração dedicada.',
      },
      {
        title: 'Montagem & Teste Elétrico',
        detail: 'Soldagem de componentes e inspeção de curto-circuito em bancada antes da energização.',
      },
    ],
    requirements: [
      'Arquivos Gerber (.GBR) + furação Excellon (.DRL) + Edge.Cuts (ou projeto .kicad_pcb)',
      'Componentes eletrônicos já separados pelo proponente',
    ],
    targetAudience: 'Cursos de Automação, Mecatrônica, Informática, grupos de robótica, IoT e TCCs.',
    relatedMachineCodes: ['CNC-PCB-01', 'ELB-IOT-06'],
    bookingType: 'equipamento',
  },
  'srv-laser': {
    title: 'CORTE & GRAVAÇÃO A LASER CO₂',
    icon: 'flame',
    categoryTag: 'Corte Vetorial 2D',
    modality: 'Validação de vetor + operação supervisionada',
    cardDescription:
      'Execução precisa de cortes e gravações vetoriais ou raster em acrílico, MDF, papelão e couro para gabinetes, chassis, painéis e kits didáticos.',
    cardHighlights: ['Área 1000×800 mm', 'Ajuste de Kerf', 'Chapas Homologadas'],
    overviewParagraphs: [
      'O serviço de Corte & Gravação a Laser CO₂ atende demandas que exigem agilidade, cortes finos com borda limpa e alta repetibilidade em chapas planas, como caixas com encaixe finger-joint, suportes ópticos e material didático.',
      'Antes de ir para a mesa de 1000 × 800 mm, a equipe confere a organização das camadas por cor, a conversão de fontes em curvas, a compensação de kerf e a conformidade química do material com as normas de segurança.',
    ],
    deliverables: [
      'Checagem de arquivo vetorial (.DXF/.SVG) para eliminação de linhas duplicadas',
      'Calibração de potência e velocidade por cor (corte, vinco e gravação)',
      'Execução em máquina CO₂ 100W com chiller, exaustão e air assist ativos',
    ],
    workflowSteps: [
      {
        title: 'Inspeção do Vetor 2D',
        detail: 'Conferência da escala 1:1 em milímetros, textos convertidos em curvas e separação de camadas.',
      },
      {
        title: 'Homologação do Material',
        detail: 'Validação de que a chapa é permitida (MDF, acrílico PMMA, papelão, couro — nunca PVC/vinil).',
      },
      {
        title: 'Teste de Foco & Kerf',
        detail: 'Ajuste de distância focal e verificação de encaixe em amostra pequena quando necessário.',
      },
      {
        title: 'Corte Supervisionado',
        detail: 'Operação contínua com acompanhamento visual obrigatório até a retirada das peças.',
      },
    ],
    requirements: ['Desenho em .DXF, .SVG ou .PDF vetorial', 'Material homologado sem revestimentos clorados'],
    targetAudience: 'Ensino, pesquisa, extensão, eventos institucionais e prototipagem de gabinetes.',
    relatedMachineCodes: ['LASER-CO2-05'],
    bookingType: 'equipamento',
  },
  'srv-cnc': {
    title: 'USINAGEM CNC & GABARITOS TÉCNICOS',
    icon: 'cog',
    categoryTag: 'Manufatura Subtrativa',
    modality: 'Preparação CAM + usinagem em Router CNC',
    cardDescription:
      'Fresagem estrutural 2.5D/3D em madeira, compensado, MDF espesso e polímeros de engenharia para chassis robustos, moldes e dispositivos de bancada.',
    cardHighlights: ['Router 600×900 mm', 'Fresagem 2.5D/3D', 'Polímeros & Madeira'],
    overviewParagraphs: [
      'Quando o projeto requer peças estruturais de grande formato, alta rigidez mecânica ou rebaixos em profundidade controlada, a usinagem em Router CNC oferece uma alternativa precisa ao corte a laser e à impressão 3D.',
      'O serviço orienta a escolha da estratégia de usinagem (desbaste, contorno e bolsões), seleção de fresas e fixação segura da chapa sobre a mesa de sacrifício.',
    ],
    deliverables: [
      'Revisão de geometrias 2D/3D e verificação de raios internos compatíveis com a fresa',
      'Definição de parâmetros de corte, rampas e pontes de fixação (tabs)',
      'Execução assistida na Router CNC com zeramento e checagem de limites de curso',
    ],
    workflowSteps: [
      {
        title: 'Revisão do Projeto CAD',
        detail: 'Análise das espessuras, cavidades e tolerâncias em .DXF ou .STEP.',
      },
      {
        title: 'Programação CAM',
        detail: 'Geração de trajetórias com escolha de fresa, rotação e avanço compatíveis com o material.',
      },
      {
        title: 'Fixação & Zero-Peça',
        detail: 'Travamento mecânico do bloco/chapa na mesa e definição da origem XYZ.',
      },
      {
        title: 'Usinagem & Acabamento',
        detail: 'Execução acompanhada com uso de EPIs e remoção segura de rebarbas.',
      },
    ],
    requirements: ['Arquivo .DXF, .STEP ou .STL', 'Matéria-prima com dimensões maiores que a área de fixação'],
    targetAudience: 'Projetos mecânicos, robótica estrutural, mobiliário didático e dispositivos experimentais.',
    relatedMachineCodes: ['CNC-ROUTER-03'],
    bookingType: 'equipamento',
  },
  'srv-scanner': {
    title: 'DIGITALIZAÇÃO 3D & ENGENHARIA REVERSA',
    icon: 'scan',
    categoryTag: 'Metrologia & CAD',
    modality: 'Captura óptica + tratamento de malha',
    cardDescription:
      'Escaneamento tridimensional de objetos físicos para reconstrução de peças de reposição, adaptação ergonômica e inspeção geométrica.',
    cardHighlights: ['Precisão 0,1 mm', 'Nuvem de Pontos', 'Pronto para 3D'],
    overviewParagraphs: [
      'O serviço de Digitalização 3D permite converter objetos reais em arquivos digitais editáveis sem necessidade de medição manual ponto a ponto, acelerando processos de engenharia reversa e documentação técnica.',
      'Após a captura óptica em múltiplos ângulos, as varreduras são alinhadas e consolidadas em malha fechada (.STL, .OBJ ou .PLY), servindo como base direta para impressão 3D ou remodelagem paramétrica em CAD.',
    ],
    deliverables: [
      'Captura tridimensional em mesa giratória ou modo manual conforme o porte da peça',
      'Alinhamento de varreduras, limpeza de ruídos e fechamento de malha (watertight)',
      'Entrega dos arquivos .STL/.OBJ/.PLY para edição CAD ou manufatura',
    ],
    workflowSteps: [
      {
        title: 'Avaliação da Superfície',
        detail: 'Verificação de porte, geometria e eventual necessidade de marcadores ou fosqueamento.',
      },
      {
        title: 'Captura Multivista',
        detail: 'Digitalização sincronizada em diferentes inclinações para registrar todos os detalhes.',
      },
      {
        title: 'Alinhamento & Fusão',
        detail: 'União das nuvens de pontos em uma malha poligonal contínua e escalonada.',
      },
      {
        title: 'Exportação Técnica',
        detail: 'Geração do modelo pronto para inspeção, engenharia reversa ou impressão 3D.',
      },
    ],
    requirements: ['Objeto físico limpo e transportável até a bancada', 'Pendrive ou conta para entrega da malha'],
    targetAudience: 'Pesquisa, manutenção de protótipos, tecnologias assistivas e engenharia reversa.',
    relatedMachineCodes: ['SCN-3D-07', 'PRN-FDM-02'],
    bookingType: 'equipamento',
  },
  'srv-eletronica': {
    title: 'SUPORTE EM ELETRÔNICA, EMBARCADOS & IOT',
    icon: 'cpu',
    categoryTag: 'Bancada & Instrumentação',
    modality: 'Uso de bancada + orientação técnica',
    cardDescription:
      'Apoio prático na prototipagem com ESP32, Arduino e sensores, diagnóstico com osciloscópio, fontes reguladas e soldagem de placas.',
    cardHighlights: ['Osciloscópio 100 MHz', 'Fonte 30 V / 5 A', 'Kits ESP32 / Arduino'],
    overviewParagraphs: [
      'As bancadas de Eletrônica e IoT oferecem o ambiente completo para validar circuitos antes e depois da fabricação da placa final, reunindo instrumentos de medição, alimentação protegida e ferramentas de montagem.',
      'Estudantes podem testar firmwares, analisar sinais PWM e protocolos de comunicação no osciloscópio, soldar conectores e utilizar kits embarcados sob empréstimo supervisionado.',
    ],
    deliverables: [
      'Acesso orientado a osciloscópio de 4 canais, fonte assimétrica e multímetros',
      'Bancada de soldagem PTH/SMD com exaustor de fumos e manta ESD',
      'Orientação para solicitação de empréstimo de kits Arduino, ESP32 e sensores',
    ],
    workflowSteps: [
      {
        title: 'Revisão do Esquemático',
        detail: 'Checagem rápida de níveis lógicos (3,3 V vs 5 V), polaridade e consumo estimado.',
      },
      {
        title: 'Montagem & Soldagem',
        detail: 'Preparação em protoboard ou soldagem definitiva com proteção ESD e exaustão.',
      },
      {
        title: 'Energização Segura',
        detail: 'Teste de continuidade prévio e alimentação com limite de corrente na fonte de bancada.',
      },
      {
        title: 'Medição & Validação',
        detail: 'Análise de formas de onda, sinais de comunicação e integração com firmware.',
      },
    ],
    requirements: ['Esquemático ou diagrama de ligações do circuito', 'Cumprimento das normas de segurança elétrica'],
    targetAudience: 'Estudantes de iniciação científica, disciplinas práticas, clubes de robótica e projetos IoT.',
    relatedMachineCodes: ['ELB-IOT-06', 'CNC-PCB-01'],
    bookingType: 'laboratorio',
  },
};

const ADDITIONAL_SERVICE_ORDER = ['srv-cnc', 'srv-scanner', 'srv-eletronica'];

export function buildEnrichedServices(baseServices: ServiceItem[]): EnrichedService[] {
  const result: EnrichedService[] = [];
  const seenIds = new Set<string>();

  for (const srv of baseServices) {
    seenIds.add(srv.id);
    const enriched = ENRICHED_SERVICE_CATALOG[srv.id];
    if (enriched) {
      result.push({
        id: srv.id,
        ...enriched,
        title: srv.title || enriched.title,
      });
    } else {
      result.push({
        id: srv.id,
        title: srv.title,
        icon: srv.icon,
        categoryTag: 'Serviço Técnico LabMaker',
        modality: 'Atendimento assistido no Bloco 8',
        cardDescription: srv.description,
        cardHighlights: ['Orientação Técnica', 'IFES Campus Serra', 'Prototipagem'],
        overviewParagraphs: [
          srv.description,
          'Atendimento prestado pela equipe técnica e docente do LabMaker para apoiar disciplinas, iniciação científica, TCCs e projetos de extensão no IFES Campus Serra.',
        ],
        deliverables: [
          'Avaliação técnica de viabilidade e orientação de processo',
          'Acompanhamento nas estações do laboratório',
        ],
        workflowSteps: [
          {
            title: 'Apresentação da Demanda',
            detail: 'Alinhamento de objetivos, prazo e arquivos disponíveis.',
          },
          {
            title: 'Validação Técnica',
            detail: 'Conferência de materiais, formatos e normas de segurança.',
          },
          {
            title: 'Execução Assistida',
            detail: 'Operação acompanhada nos equipamentos do laboratório.',
          },
        ],
        requirements: ['Arquivos técnicos do projeto e vínculo institucional ou termo de visita/parceria'],
        targetAudience: 'Comunidade acadêmica do IFES Campus Serra e parceiros institucionais.',
        relatedMachineCodes: ['PRN-FDM-02'],
        bookingType: 'laboratorio',
      });
    }
  }

  for (const extraId of ADDITIONAL_SERVICE_ORDER) {
    if (!seenIds.has(extraId) && ENRICHED_SERVICE_CATALOG[extraId]) {
      result.push({
        id: extraId,
        ...ENRICHED_SERVICE_CATALOG[extraId],
      });
    }
  }

  return result;
}
