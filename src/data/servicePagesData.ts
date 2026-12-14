import { ServicePageDetail } from '../types';

export const SERVICE_PAGES: ServicePageDetail[] = [
  {
    id: 'transfer-aeroporto',
    slug: 'transfer-aeroporto',
    seoTitle: 'Transfer Aeroporto POA e CXJ para Gramado e Canela | Feiten',
    seoDescription:
      'Transfer privativo dos aeroportos de Porto Alegre (POA) e Caxias (CXJ) para Gramado e Canela. Rastreamento de voo, sem taxa por atraso e cadeirinha grátis.',
    h1: 'Transfer Privativo de Aeroportos para Gramado e Canela',
    eyebrow: 'Aeroporto Salgado Filho (POA) & Hugo Cantergiani (CXJ)',
    lead: 'Desembarque sem filas, sem esperar outros passageiros e sem estresse com bagagens. Nosso motorista aguarda você no saguão com placa nominal e leva sua família direto ao hotel na Serra Gaúcha.',
    searchIntents: [
      'Transfer privativo Aeroporto Porto Alegre (POA) para Gramado e Canela',
      'Transfer Aeroporto Caxias do Sul (CXJ) para Região das Hortênsias',
      'Transfer executivo com cadeirinha de bebê e assento booster grátis',
      'Recepção aeroportuária 24h com monitoramento de voo em tempo real',
    ],
    overviewParagraphs: [
      'O serviço de Transfer Aeroporto da Transportes Feiten consiste no transporte executivo 100% privativo porta a porta entre os aeroportos de Porto Alegre (Salgado Filho — POA) e Caxias do Sul (Hugo Cantergiani — CXJ) e o seu endereço de hospedagem na Serra Gaúcha. Ao contrário de traslados coletivos em ônibus ou vans compartilhadas, você nunca divide o carro com estranhos nem perde tempo aguardando outros voos ou paradas em diversos hotéis.',
      'Assim que você informa o código do seu voo na reserva, acompanhamos decolagem e pouso em tempo real. Caso ocorra atraso ou antecipação da companhia aérea, nossa equipe adapta o horário de recepção automaticamente, sem cobrar qualquer taxa adicional de espera.',
      'A subida da serra é conduzida por motoristas locais experientes pelas rodovias pavimentadas mais adequadas ao horário (como ERS-115, Rota Romântica pela RS-235 ou ERS-020), em veículos executivos climatizados com Seguro Total APP de passageiros e equipamentos infantis higienizados a vapor.',
    ],
    transferModalities: [
      {
        title: 'Transfer de Chegada (Desembarque VIP)',
        description:
          'Recepção nominal no saguão do aeroporto POA ou CXJ após a retirada das bagagens, com auxílio imediato até o veículo exclusivo.',
      },
      {
        title: 'Transfer de Partida (Retorno ao Aeroporto)',
        description:
          'Embarque pontual na recepção do seu hotel, pousada ou imóvel em Gramado, Canela ou região, com margem calculada para check-in e despacho.',
      },
      {
        title: 'Pacote Ida e Volta Programada',
        description:
          'Logística unificada de chegada e retorno em uma única cotação fixa, garantindo o mesmo padrão executivo nos dois trechos da viagem.',
      },
      {
        title: 'Voos de Madrugada (Agendamento 24h)',
        description:
          'Atendimento comercial diário das 05:00 às 23:00 e operação aeroportuária 24h mediante reserva prévia para chegadas e partidas fora do horário padrão.',
      },
    ],
    confirmedRegionsSummary:
      'Conectamos os aeroportos de Porto Alegre (POA) e Caxias do Sul (CXJ) diretamente para Canela (sede), Gramado, Nova Petrópolis, Bento Gonçalves, Garibaldi, Carlos Barbosa, Farroupilha, Antônio Prado e Cambará do Sul.',
    quoteStepsSummary:
      'Para solicitar sua cotação fixa sob medida, informe origem (aeroporto POA ou CXJ), cidade/hotel de destino, data, horário previsto do voo, número de passageiros, quantidade de malas e se precisará de bebê-conforto, cadeirinha ou booster pelo simulador do site ou WhatsApp (54) 99940-6972.',
    howItWorks: [
      {
        step: '01',
        title: 'Solicitação de Cotação Fixa',
        detail:
          'Envie trajeto, número do voo, data, quantidade de pessoas, malas e necessidade de cadeirinha infantil pelo WhatsApp ou simulador.',
      },
      {
        step: '02',
        title: 'Confirmação e Dados do Condutor',
        detail:
          'Após o agendamento, enviamos o contato direto do motorista executivo via WhatsApp antes mesmo do seu embarque aéreo.',
      },
      {
        step: '03',
        title: 'Recepção com Placa no Desembarque',
        detail:
          'Monitoramos seu voo em tempo real e aguardamos no saguão do aeroporto POA ou CXJ logo após a saída das esteiras de bagagem.',
      },
      {
        step: '04',
        title: 'Viagem Direta Até a Hospedagem',
        detail:
          'Deslocamento 100% privativo direto até a porta do seu hotel, pousada, resort ou apartamento na Serra Gaúcha.',
      },
    ],
    includedFeatures: [
      'Monitoramento online do voo em tempo real sem taxa por atraso',
      'Recepção nominal no saguão de desembarque (POA e CXJ)',
      'Bebê-conforto, cadeirinha ou booster higienizados a vapor grátis',
      'Veículo 100% privativo (nunca compartilhado com estranhos)',
      'Água mineral cortesia e carregadores USB a bordo',
      'Seguro Total APP de passageiros e motoristas guias locais',
    ],
    idealFor: [
      'Famílias com crianças, bebês, carrinhos e múltiplas malas',
      'Casais buscando conforto, privacidade e pontualidade desde o pouso',
      'Executivos e palestrantes com agenda comprometida na Serra Gaúcha',
      'Grupos de até 6 passageiros que preferem valor fechado sem surpresas',
    ],
    relatedCitySlugs: [
      'porto-alegre',
      'caxias-do-sul',
      'gramado',
      'canela',
      'nova-petropolis',
      'bento-goncalves',
      'garibaldi',
      'carlos-barbosa',
      'farroupilha',
      'antonio-prado',
      'cambara-do-sul',
    ],
    faqs: [
      {
        question: 'Se meu voo atrasar em Porto Alegre ou Caxias do Sul, pago taxa de espera?',
        answer:
          'Não. Acompanhamos o status do voo online em tempo real e reorganizamos a chegada do motorista sem qualquer custo adicional por atrasos da companhia aérea.',
      },
      {
        question: 'Qual a diferença entre transfer privativo e transfer compartilhado?',
        answer:
          'No transfer privativo da Transportes Feiten o veículo é 100% exclusivo para você e seus acompanhantes: saída imediata após retirar as malas, sem espera por outros passageiros e sem paradas em outros hotéis. A empresa não realiza transfers compartilhados.',
      },
      {
        question: 'Vocês atendem voos de madrugada?',
        answer:
          'Sim. O atendimento comercial humano funciona das 05:00 às 23:00 diariamente, e a operação aeroportuária funciona 24 horas mediante agendamento prévio.',
      },
      {
        question: 'Como funciona a solicitação de cadeirinha infantil?',
        answer:
          'Basta informar a idade da criança na cotação (bebê-conforto de 0 a 1 ano, cadeirinha de 1 a 4 anos ou booster de 4 a 10 anos). O equipamento higienizado a vapor vai instalado sem custo extra.',
      },
    ],
    defaultOrigin: 'Aeroporto de Porto Alegre (POA)',
    defaultDestination: 'Gramado (Hotel / Pousada)',
  },
  {
    id: 'tour-vinhedos',
    slug: 'tour-vale-dos-vinhedos',
    seoTitle: 'Tour Vale dos Vinhedos Privativo saindo de Gramado | Feiten',
    seoDescription:
      'Passeio privativo para Bento Gonçalves, Garibaldi e Monte Belo do Sul saindo de Gramado e Canela. Deguste vinhos e espumantes sem se preocupar com dirigir.',
    h1: 'Tour Vale dos Vinhedos Privativo saindo de Gramado e Canela',
    eyebrow: 'Bento Gonçalves • Garibaldi • Monte Belo do Sul',
    lead: 'Deguste os melhores vinhos e espumantes do Brasil com tranquilidade absoluta. Motorista executivo exclusivo o dia inteiro, sem pressa e sem preocupação com a lei seca.',
    searchIntents: [
      'Tour privativo Vale dos Vinhedos saindo de Gramado',
      'Motorista particular para vinícolas em Bento Gonçalves',
      'Como visitar vinícolas no Vale dos Vinhedos sem dirigir',
      'Transfer Gramado para Bento Gonçalves e Maria Fumaça',
    ],
    overviewParagraphs: [
      'O Vale dos Vinhedos concentra as vinícolas mais premiadas da América do Sul, mas dirigir pelas sinuosas estradas entre Bento Gonçalves, Garibaldi e Monte Belo do Sul após degustações não é seguro nem prazeroso.',
      'Com o Tour Privativo da Transportes Feiten, você define o ritmo do dia: pode combinar grandes casas históricas com cantinas familiares boutique e almoço típico italiano em cantinas coloniais ou nos Caminhos de Pedra.',
      'Nosso motorista aguarda em cada parada, auxilia na organização das caixas de vinho adquiridas e cuida de todo o trajeto de ida e volta até o seu hotel em Gramado ou Canela.',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Personalização do Roteiro',
        detail:
          'Alinhamos os horários das degustações e almoço conforme o perfil do grupo (vinhos tintos, espumantes ou turismo cultural).',
      },
      {
        step: '02',
        title: 'Saída Confortável do Hotel',
        detail:
          'Buscamos você diretamente na sua hospedagem em Gramado ou Canela pela manhã, no horário combinado.',
      },
      {
        step: '03',
        title: 'Visitas sem Correria',
        detail:
          'Aproveite cada vinícola e ponto turístico pelo tempo que desejar, sem depender de horários rígidos de ônibus coletivos.',
      },
      {
        step: '04',
        title: 'Retorno Seguro à Hospedagem',
        detail:
          'Volte descansando no banco executivo com suas compras acondicionadas com segurança no porta-malas.',
      },
    ],
    includedFeatures: [
      '7h a 9h de passeio privativo com motorista exclusivo',
      'Roteiro 100% personalizável entre vinícolas e atrações',
      'Sugestões locais de cantinas e restaurantes regionais',
      'Espaço seguro no porta-malas para compras de vinhos e queijos',
      'Embarque e desembarque direto no hotel em Gramado ou Canela',
    ],
    idealFor: [
      'Casais e amantes de enoturismo e gastronomia italiana',
      'Grupos de amigos que desejam degustar sem dirigir',
      'Visitantes interessados em Caminhos de Pedra e Maria Fumaça',
    ],
    relatedCitySlugs: ['bento-goncalves', 'garibaldi', 'carlos-barbosa', 'farroupilha', 'antonio-prado', 'gramado'],
    faqs: [
      {
        question: 'Os ingressos das vinícolas e o almoço estão inclusos no passeio?',
        answer:
          'O serviço cobre o transporte privativo executivo com motorista exclusivo durante todo o dia. Os ingressos de degustação e refeições são contratados diretamente por você, dando liberdade total de escolha.',
      },
      {
        question: 'É possível combinar o Vale dos Vinhedos com o passeio de Maria Fumaça?',
        answer:
          'Sim! Coordenamos os horários para que nosso motorista deixe vocês na estação de embarque em Bento Gonçalves, Garibaldi ou Carlos Barbosa e faça o receptivo na chegada do trem.',
      },
      {
        question: 'Quantas vinícolas dá para visitar em um dia?',
        answer:
          'Em média recomendamos de 3 a 4 paradas principais (entre vinícolas e almoço) para aproveitar cada degustação com calma e sem correria.',
      },
    ],
    defaultOrigin: 'Gramado (Hotel / Pousada)',
    defaultDestination: 'Vale dos Vinhedos (Bento Gonçalves)',
  },
  {
    id: 'city-tour',
    slug: 'city-tour-gramado-canela',
    seoTitle: 'City Tour Privativo Gramado e Canela | Transportes Feiten',
    seoDescription:
      'City tour exclusivo em Gramado e Canela com motorista guia local. Visite Lago Negro, Cascata do Caracol, Catedral de Pedra e parques no seu próprio ritmo.',
    h1: 'City Tour Gramado e Canela Exclusivo e Personalizado',
    eyebrow: 'Roteiro Privativo sob Medida • Sem Grupos Desconhecidos',
    lead: 'Conheça os principais cartões-postais de Gramado e Canela sem depender de aplicativos ou filas de excursões. Você escolhe as atrações e o tempo de permanência.',
    searchIntents: [
      'City tour privativo Gramado e Canela personalizado',
      'Motorista particular por período ou diária em Gramado',
      'Passeio personalizado para família com crianças em Gramado e Canela',
      'Roteiro Lago Negro, Cascata do Caracol e Bondinhos Aéreos',
    ],
    overviewParagraphs: [
      'Em períodos de alta temporada — como inverno, Natal Luz e feriados — estacionar perto das principais atrações de Gramado e Canela pode consumir horas preciosas da sua viagem.',
      'Com nosso City Tour Privativo, o motorista deixa sua família bem na entrada de cada parque ou atração (como Lago Negro, Mini Mundo, Skyglass, Parque do Caracol ou Bondinhos Aéreos) e aguarda o horário combinado para seguir para a próxima parada.',
      'Você decide o que quer visitar, onde almoçar e quando voltar ao hotel — ideal para quem viaja com crianças pequenas, idosos ou busca conforto executivo.',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Escolha Meio Período ou Dia Inteiro',
        detail: 'Defina a duração conforme a quantidade de parques e lojas que deseja incluir no dia.',
      },
      {
        step: '02',
        title: 'Roteiro Inteligente por Proximidade',
        detail: 'Nosso condutor sugere a ordem ideal das atrações para evitar trânsito e ganhar tempo.',
      },
      {
        step: '03',
        title: 'Desembarque na Porta das Atrações',
        detail: 'Zero estresse com estacionamento pago ou longas caminhadas no frio e na chuva.',
      },
      {
        step: '04',
        title: 'Flexibilidade Total',
        detail: 'Quer ficar mais tempo em uma chocolateria ou tirar mais fotos na Catedral de Pedra? O roteiro se adapta a você.',
      },
    ],
    includedFeatures: [
      'Motorista local com dicas reais de gastronomia e horários',
      'Opções flexíveis de meio período ou dia completo',
      'Cadeirinhas infantis e espaço para carrinhos de bebê no carro',
      'Climatização impecável contra frio intenso ou calor',
      'Paradas estratégicas para fotos em mirantes e pórticos',
    ],
    idealFor: [
      'Famílias com crianças e idosos que evitam caminhadas longas',
      'Viajantes com poucos dias que querem otimizar o roteiro',
      'Quem não quer dirigir no trânsito da alta temporada ou chuva',
    ],
    relatedCitySlugs: ['gramado', 'canela', 'nova-petropolis'],
    faqs: [
      {
        question: 'Posso montar meu próprio roteiro de atrações no City Tour?',
        answer:
          'Sim, 100%! Você nos envia os lugares que deseja conhecer (ex.: Lago Negro, Snowland, Acquamotion, Skyglass, Alpen Park, Vinícola Jolimont) e montamos a logística mais eficiente.',
      },
      {
        question: 'Vocês também fazem apenas trechos ponto a ponto dentro de Gramado e Canela?',
        answer:
          'Sim. Além do City Tour por período, realizamos agendamentos para jantares noturnos, shows do Natal Luz e deslocamentos entre hotéis e restaurantes.',
      },
    ],
    defaultOrigin: 'Gramado (Hotel / Pousada)',
    defaultDestination: 'Canela e Gramado (City Tour)',
  },
  {
    id: 'tour-canions',
    slug: 'tour-canions-cambara-do-sul',
    seoTitle: 'Tour Cânions Cambará do Sul Privativo | Transportes Feiten',
    seoDescription:
      'Passeio privativo saindo de Gramado e Canela para os Cânions Itaimbezinho e Fortaleza em Cambará do Sul. Condução segura pelos Campos de Cima da Serra.',
    h1: 'Tour Privativo aos Cânions de Cambará do Sul',
    eyebrow: 'Cânion Itaimbezinho & Cânion Fortaleza • Serra Geral',
    lead: 'Explore os maiores cânions da América Latina com conforto, segurança técnica nas estradas serranas e acompanhamento das condições climáticas.',
    searchIntents: [
      'Passeio privativo Cânion Itaimbezinho saindo de Gramado',
      'Transfer Gramado e Canela para Cambará do Sul',
      'Tour Cânion Fortaleza com motorista particular',
    ],
    overviewParagraphs: [
      'Localizada nos Campos de Cima da Serra, Cambará do Sul abriga os impressionantes cânions Itaimbezinho e Fortaleza, com paredões verticais grandiosos e mirantes de tirar o fôlego.',
      'O trajeto a partir de Gramado e Canela envolve trechos de estrada sinuosa, variação rápida de altitude e neblina frequente. Viajar com um condutor experiente que conhece bem a região garante tranquilidade total para você focar apenas na paisagem.',
      'No modelo privativo, você aproveita os mirantes, trilhas leves e pausas gastronômicas no seu ritmo, retornando ao conforto do seu hotel no fim da tarde.',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Checagem Climática Prévia',
        detail: 'Acompanhamos a previsão de visibilidade nos parques para ajudar você a escolher o melhor dia para o passeio.',
      },
      {
        step: '02',
        title: 'Saída Matinal de Gramado ou Canela',
        detail: 'Partida cedo para aproveitar a melhor luz da manhã nos mirantes antes da formação de nuvens.',
      },
      {
        step: '03',
        title: 'Visita aos Mirantes e Trilhas',
        detail: 'Tempo livre para percorrer as trilhas do Vértice e Cotovelo no Itaimbezinho ou a Pedra do Segredo no Fortaleza.',
      },
      {
        step: '04',
        title: 'Retorno Confortável',
        detail: 'Após o passeio e parada para almoço regional, retorno seguro até sua hospedagem.',
      },
    ],
    includedFeatures: [
      'Veículo confortável e revisado para trechos de serra e acesso',
      'Condutor acostumado às condições de neblina dos Campos de Cima da Serra',
      'Flexibilidade para escolher Itaimbezinho, Fortaleza ou combinação',
      'Orientações práticas sobre trilhas, horários dos parques e vestimenta',
    ],
    idealFor: [
      'Amantes de ecoturismo, fotografia de paisagem e natureza',
      'Casais e famílias que não querem enfrentar estradas desconhecidas',
      'Hóspedes de Gramado e Canela buscando um passeio bate-volta memorável',
    ],
    relatedCitySlugs: ['cambara-do-sul', 'canela', 'gramado'],
    faqs: [
      {
        question: 'Quanto tempo dura a viagem de Gramado até Cambará do Sul?',
        answer:
          'O deslocamento dura em média 2 horas por trecho (cerca de 112 km). O passeio completo costuma durar de 9 a 10 horas considerando o tempo de trilhas e almoço.',
      },
      {
        question: 'É possível visitar o Itaimbezinho e o Fortaleza no mesmo dia?',
        answer:
          'É possível dependendo do ritmo e da época do ano, mas para aproveitar sem pressa muitas famílias escolhem um dos cânions principais ou combinam roteiro estendido.',
      },
    ],
    defaultOrigin: 'Gramado / Canela (Hotel)',
    defaultDestination: 'Cambará do Sul (Cânions)',
  },
  {
    id: 'transporte-eventos',
    slug: 'transporte-eventos-casamentos',
    seoTitle: 'Transporte Executivo para Eventos e Casamentos | Feiten',
    seoDescription:
      'Logística executiva privativa para casamentos, congressos na Expogramado, Serra Park e eventos corporativos na Serra Gaúcha. Pontualidade e nota fiscal.',
    h1: 'Transporte Executivo para Eventos, Congressos e Casamentos',
    eyebrow: 'Atendimento Corporativo • Destination Weddings • Feiras & Convenções',
    lead: 'Logística discreta, pontualidade absoluta e atendimento em traje executivo para noivos, convidados VIP, palestrantes e equipes corporativas em toda a Serra Gaúcha.',
    searchIntents: [
      'Transporte executivo para eventos em Gramado Expogramado',
      'Motorista particular para casamento em Canela e Gramado',
      'Transfer corporativo Porto Alegre para convenção em Gramado',
    ],
    overviewParagraphs: [
      'Eventos corporativos e casamentos na Serra Gaúcha exigem precisão cronológica. Um atraso na recepção do aeroporto ou no traslado até o local da cerimônia compromete toda a programação.',
      'A Transportes Feiten oferece gestão dedicada de horários para congressos no Serra Park e Expogramado, jantares de diretoria, além de transporte exclusivo para noivos, padrinhos e familiares em destination weddings em Gramado, Canela e vinícolas de Bento Gonçalves.',
      'Emitimos nota fiscal e organizamos cronogramas de embarque sob medida para agências de eventos, cerimonialistas e departamentos de viagens corporativas.',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Alinhamento com Cerimonial ou Empresa',
        detail: 'Recebemos a grade de voos, hotéis e horários do evento para montar o cronograma exato.',
      },
      {
        step: '02',
        title: 'Recepção Padronizada',
        detail: 'Motoristas com traje social, discrição executiva e veículos impecavelmente limpos.',
      },
      {
        step: '03',
        title: 'Coordenação em Tempo Real',
        detail: 'Comunicação direta com produtores, secretárias ou cerimonialistas durante todo o evento.',
      },
      {
        step: '04',
        title: 'Faturamento Transparente',
        detail: 'Emissão de nota fiscal e condições facilitadas via PIX, transferência ou cartão corporativo.',
      },
    ],
    includedFeatures: [
      'Atendimento por trecho, diária ou pacote completo de evento',
      'Motoristas em apresentação formal executiva',
      'Emissão de Nota Fiscal para empresas e agências',
      'Cobertura de todos os centros de eventos (Serra Park, Expogramado, hotéis resort)',
    ],
    idealFor: [
      'Noivos, padrinhos e familiares em destination weddings',
      'Executivos e palestrantes de feiras e congressos em Gramado',
      'Agências de turismo receptivo e produtoras de eventos',
    ],
    relatedCitySlugs: ['gramado', 'canela', 'porto-alegre', 'caxias-do-sul', 'bento-goncalves'],
    faqs: [
      {
        question: 'Vocês emitem Nota Fiscal para empresas?',
        answer:
          'Sim, emitimos Nota Fiscal de prestação de serviços para empresas, agências e viajantes corporativos que necessitam de prestação de contas.',
      },
      {
        question: 'É possível contratar motorista à disposição durante toda a festa de casamento?',
        answer:
          'Sim. Trabalhamos com diárias e períodos fechados à disposição para levar os convidados ao local da cerimônia e garantir retorno seguro na madrugada.',
      },
    ],
    defaultOrigin: 'Aeroporto de Porto Alegre (POA)',
    defaultDestination: 'Gramado (Evento / Hotel)',
  },
];

export function getServicePageBySlug(slug: string): ServicePageDetail | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}
