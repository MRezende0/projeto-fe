import { Trophy, GraduationCap, Users, Palette, Briefcase, Camera, MapPin, Mail, Phone } from 'lucide-react'

export const site = {
  name: 'Instituto Projeto Fé',
  short: 'Projeto Fé',
  tagline: 'Transformando vidas através da fé',
  city: 'Marília · SP',
  verse: {
    text: 'Ide por todo o mundo, pregai o evangelho a toda criatura.',
    ref: 'Marcos 16:15',
  },
  socials: {
    instagram: 'https://www.instagram.com/projetofe.marilia',
    linktree: 'https://linktr.ee/ProjetoFe.Marilia',
  },
  contact: {
    email: 'institutoprojetofe@gmail.com',
    phone: '(14) 99672-1100',
    address: 'Marília · São Paulo · Brasil',
  },
  pix: {
    key: 'CNPJ 64.383.750/0001-72',
    raw: '64383750000172',
    qrCode: '/doacao/pix-qrcode.png',
  },
}

export const nav = [
  { label: 'Início', to: '/' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Projetos', to: '/projetos' },
  { label: 'Doe', to: '/doe' },
  { label: 'Contato', to: '/contato' },
]

export const stats = [
  { value: '+200', label: 'Crianças atendidas' },
  { value: '+50', label: 'Famílias apoiadas' },
  { value: '+30', label: 'Voluntários ativos' },
  { value: '5', label: 'Frentes de atuação' },
]

export const heroImage =
  'https://images.unsplash.com/photo-1602080858428-57174f9431cf?auto=format&fit=crop&w=1400&q=80'

export const heroBadges = [
  { icon: Trophy, label: 'Esporte' },
  { icon: GraduationCap, label: 'Educação' },
  { icon: Users, label: 'Social' },
  { icon: Palette, label: 'Cultural' },
  { icon: Briefcase, label: 'Empreendedorismo' },
]

export const pillars = [
  {
    icon: Trophy,
    title: 'Esporte',
    text: 'Treinos e competições que desenvolvem disciplina e caráter.',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: GraduationCap,
    title: 'Educação',
    text: 'Reforço escolar e oficinas que abrem novos horizontes.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Users,
    title: 'Social',
    text: 'Apoio e escuta que fortalecem cada família.',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Palette,
    title: 'Cultural',
    text: 'Oficinas de arte e expressão que revelam talentos e ampliam horizontes.',
    image: 'https://images.unsplash.com/photo-1499892477393-f675706cbe6e?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Briefcase,
    title: 'Empreendedorismo',
    text: 'Capacitação prática que desperta autonomia e novas possibilidades de futuro.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
  },
]

export const whyCollage = [
  {
    src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80',
    label: 'Sorrisos',
  },
  {
    src: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
    label: 'Futebol',
  },
  {
    src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=900&q=80',
    label: 'Família',
  },
  {
    src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80',
    label: 'Esperança',
  },
  {
    src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=900&q=80',
    label: 'Comunidade',
  },
]

export const donationTiers = [
  {
    value: 36,
    title: 'Um dia transformado',
    text: 'Garante um dia completo de uma criança no projeto: treino, lanche e acompanhamento.',
  },
  {
    value: 720,
    title: 'Um mês inteiro',
    text: 'Mantém uma criança no projeto por um mês completo, com treinos, educação e cuidado.',
    highlight: true,
  },
  {
    value: 500,
    title: 'Amigo do Fé',
    text: 'Sua empresa apoia o instituto todo mês como parceira do programa Amigo do Fé.',
  },
]

export const impactBreakdown = [
  { label: 'Esporte e treinos', percent: 45 },
  { label: 'Educação e oficinas', percent: 25 },
  { label: 'Apoio às famílias', percent: 20 },
  { label: 'Estrutura e logística', percent: 10 },
]

export const projectsHighlight = [
  {
    title: 'Escolinha de Futebol',
    tag: 'Esporte',
    text: 'Treinos semanais para meninos e meninas de 6 a 14 anos, com técnica, disciplina e fé.',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Reforço Escolar',
    tag: 'Educação',
    text: 'Apoio pedagógico no contraturno para fortalecer aprendizado e abrir oportunidades.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Adote uma Família',
    tag: 'Social',
    text: 'Cestas, visitas e acolhimento mensal a famílias em situação de vulnerabilidade.',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=80',
  },
]

export const gallery = [
  'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1542652694-40abf526446e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
]

export const galleryFull = [
  'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1542652694-40abf526446e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1490127252417-7c393f993ee4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1473621038790-b778b4750efe?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&w=900&q=80',
]

export const testimonials = [
  {
    name: 'Mariana, 12 anos',
    role: 'Atleta do projeto',
    text: 'Aqui aprendi que sou amada. O futebol me ensinou disciplina, mas a fé me ensinou propósito.',
    photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Dona Cláudia',
    role: 'Mãe de aluno',
    text: 'O Projeto Fé devolveu o sorriso do meu filho. Hoje ele tem amigos, treina e fala de Deus em casa.',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Pastor Lucas',
    role: 'Voluntário',
    text: 'Ver vidas sendo restauradas pela fé e pelo esporte é o maior milagre que testemunho toda semana.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
]

export const stories = [
  {
    slug: 'mariana',
    name: 'Mariana',
    age: 12,
    tag: 'Esporte',
    photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=600&q=80',
    quote: 'Aqui aprendi que sou amada.',
    story: [
      'Mariana chegou ao Projeto Fé aos 9 anos, trazida pela avó depois que os pais precisaram trabalhar em outra cidade. Era tímida, mal olhava nos olhos. Ficava sentada na beirada do campo, observando as outras crianças correrem.',
      'Foram três semanas até ela pedir para entrar no treino. O técnico Eduardo esperou, sem pressão, sem pressa. Quando ela finalmente calçou as chuteiras pela primeira vez, todo o grupo aplaudiu.',
      'Hoje, Mariana é meia-atacante titular e capitã do time feminino sub-13. Mas o que ela mais destaca não é o futebol. "Aqui aprendi que sou amada", ela diz, simplesmente, com a leveza de quem já não precisa provar nada.',
      'A avó Dona Rosa chora toda vez que conta. "Ela voltou pra casa diferente. Com voz, com sonhos. Me diz que quer ser professora de educação física pra ensinar outras crianças como o projeto ensinou ela."',
    ],
  },
  {
    slug: 'gabriel',
    name: 'Gabriel',
    age: 10,
    tag: 'Educação',
    photo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80',
    quote: 'Eu não sabia que aprender podia ser assim.',
    story: [
      'Gabriel reprovava de ano em ano. Não era falta de inteligência: era falta de tempo, de espaço, de alguém que acreditasse que ele conseguia. Em casa, quatro irmãos dividiam um quarto e a televisão ligada nunca parava.',
      'Quando entrou no reforço escolar do Projeto Fé, o professor Renato percebeu logo: Gabriel entendia rápido, só precisava de silêncio e atenção.',
      '"Eu não sabia que aprender podia ser assim", Gabriel disse no primeiro mês. Hoje ele é o que mais ajuda os colegas nas tarefas de matemática.',
      'No último boletim, tirou 8,5 em português e foi aprovado com folga. A mãe dele guardou a nota no porta-retrato.',
    ],
  },
  {
    slug: 'ana-julia',
    name: 'Ana Júlia',
    age: 14,
    tag: 'Fé',
    photo: 'https://images.unsplash.com/photo-1502781252888-9143ba7f074e?auto=format&fit=crop&w=600&q=80',
    quote: 'Pela primeira vez, senti que tinha um futuro.',
    story: [
      'Ana Júlia entrou no projeto aos 11 anos, no período mais difícil da família. O pai havia sido demitido, e ela chegou carregando um peso que não era dela para carregar.',
      'Foi numa tarde de louvor que algo mudou. Ela estava no fundo da sala, braços cruzados. Quando a música começou, ela fechou os olhos. Depois disse para a voluntária Cris: "Pela primeira vez, senti que tinha um futuro."',
      'Três anos depois, Ana Júlia lidera o grupo de adolescentes nas tardes de sexta. Ela mesma conta a história dela para quem chega novo, sempre com a mesma frase: "Você está no lugar certo."',
      'Hoje sonha em cursar serviço social. Diz que quer trabalhar com crianças como ela foi um dia.',
    ],
  },
  {
    slug: 'pedro',
    name: 'Pedro',
    age: 11,
    tag: 'Social',
    photo: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80',
    quote: 'Aqui eu tenho amigos de verdade.',
    story: [
      'Pedro mudou três vezes de bairro antes dos 10 anos. Cada mudança era uma escola nova, amigos perdidos, começo do zero. Ele aprendeu a não se apegar.',
      'No Projeto Fé, isso foi diferente. As crianças já sabem que alguém pode chegar no meio da semana, no meio do ano. Então quando Pedro apareceu em uma quinta-feira de março, os meninos do futebol abriram espaço no time sem perguntar.',
      '"Aqui eu tenho amigos de verdade", ele disse à voluntária Beatriz depois de dois meses. "Do tipo que lembra meu nome quando eu falto."',
      'A família de Pedro recebeu acompanhamento social do projeto por seis meses. Hoje estão estabilizados. E Pedro não faltou nenhum treino desde então.',
    ],
  },
]

export const ways = [
  {
    title: 'Doe',
    text: 'Sua contribuição mensal mantém treinos, uniformes, lanches e ações sociais.',
    cta: 'Quero doar',
    to: '/doe',
  },
  {
    title: 'Seja voluntário',
    text: 'Compartilhe seu tempo e seus dons. Precisamos de treinadores, professores e oração.',
    cta: 'Quero ajudar',
    to: '/contato',
  },
  {
    title: 'Divulgue',
    text: 'Siga nas redes, compartilhe nossas ações e seja porta-voz da nossa missão.',
    cta: 'Ver Instagram',
    to: site.socials.instagram,
    external: true,
  },
]

export const partners = [
  {
    name: 'Fundo Social de Marília',
    logo: '/parceiros/fundo-social-marilia.png',
    url: 'https://www.instagram.com/fundosocialmarilia/',
  },
  {
    name: 'Tauste',
    logo: '/parceiros/tauste.png',
    url: 'https://tauste.com.br/',
  },
  {
    name: 'Igreja Metodista Livre de Marília',
    logo: '/parceiros/imel-marilia.png',
    url: 'https://www.instagram.com/imelmarilia/',
  },
]

export const icons = { Instagram: Camera, MapPin, Mail, Phone }
