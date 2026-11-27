import { ClassCard } from '@/components/class-card'
import { ProjectCard } from '@/components/project-card'

export default function Home() {
  const yearA = [
    {
      id: 1,
      name: 'Grupo 1',
      description: 'Jogo do Saber',
      image: '/marcos.png',
      students: ['Mirelly', 'Kaandra', 'Marcos', 'Livia', 'Cauene'],
      url: 'https://brainy-board-bash.lovable.app/',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'Grupo 2',
      description: 'A Grande Jornada do Conhecimento',
      image: '/paulo.png',
      students: ['Paulo Henrique', 'Leonardo', 'Hanna', 'Ludimila', 'Tamires'],
      url: 'https://questitude-ai.lovable.app/',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      id: 3,
      name: 'Grupo 3',
      description: 'Doce Encanto',
      image: '/guilherme.png',
      students: ['Guilherme', 'João Tiago', 'Renata', 'Angélica', 'Aline'],
      url: 'https://doce-encanto-website-7jw4.bolt.host/',
      color: 'from-sky-500 to-sky-600'
    },
    {
      id: 4,
      name: 'Grupo 4',
      description: 'Jogo da velha',
      image: '/bryan.png',
      students: ['Erivan', 'Edervan', 'Bryan', 'Rodrigo', 'Mateus'],
      url: 'https://jogodavelhacetimalaquias.bolt.host/',
      color: 'from-blue-400 to-blue-500'
    },
    {
      id: 5,
      name: 'Grupo 5',
      description: 'AccessHub - Acessibilidade escolar',
      image: '/ygor.png',
      students: ['Hiorran', 'Ygor', 'Manoel', 'Mikaela'],
      url: 'https://acessibilidade-escolar.vercel.app/',
      color: 'from-indigo-500 to-indigo-600'
    },
  ]

  const yearB = [
    {
      id: 6,
      name: 'Grupo 1',
      description: 'Mercado Privado',
      image: '/inacio.png',
      students: ['Inácio', 'Douglas', 'Caio Victor', 'Marcos Ruan', 'Daniel'],
      url: 'https://mercadoprivado.vercel.app/',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      id: 7,
      name: 'Grupo 2',
      description: 'Quiz do Milhão',
      image: '/vitorhugo.png',
      students: ['Débora', 'Vitor Hugo', 'Geisielly', 'Isabella', 'Isabelly'],
      url: 'https://quizdomilhao.vercel.app/',
      color: 'from-teal-500 to-teal-600'
    },
    {
      id: 8,
      name: 'Grupo 3',
      description: 'BLUEFORCE NUTRITION',
      image: '/anaclara.png',
      students: ['Anna Luiza', 'Ana Clara', 'Jaianmerson', 'Pietro', 'Ivanilson'],
      url: 'https://blueforce.bolt.host/',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 9,
      name: 'Grupo 4',
      description: 'Site Malaquias Ribeiro Damasceno',
      image: '/max.png',
      students: ['Max Ciel', 'Adrian', 'Ualisson', 'Italo'],
      url: 'https://ceti-malaquias.netlify.app/',
      color: 'from-emerald-400 to-emerald-500'
    },
    {
      id: 10,
      name: 'Grupo 5',
      description: 'Jogo da Cobrinha Neon',
      image: '/heloisa.png',
      students: ['Heloisa', 'Maria Cristina', 'Maria Helena', 'Kailane', 'Louhane'],
      url: 'https://jogo-da-neon.vercel.app/',
      color: 'from-green-600 to-green-700'
    },
  ]

  const year2 = [
    {
      id: 11,
      name: 'PLAYMAX',
      description: 'Plataforma de jogos e diversão digital',
      image: '/playmax.png',
      url: 'https://playmax.dgdlabs.com.br',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 12,
      name: 'Interbets',
      description: 'App de torneios, ranking e jogos',
      image: '/interbets.png',
      url: 'https://interbets.dgdlabs.com.br',
      color: 'from-emerald-600 to-green-700'
    },
    {
      id: 13,
      name: 'Catálogo Internacional',
      description: 'Portal de importação direta',
      image: '/catalogo.webp',
      url: 'https://catalago.dgdlabs.com.br',
      color: 'from-orange-500 to-red-600'
    },
    {
      id: 14,
      name: 'Original Distribuidora',
      description: 'Sistema de gestão para distribuição de bebidas',
      image: '/distribuidora.webp',
      url: 'https://distribuidora.dgdlabs.com.br',
      color: 'from-amber-500 to-orange-600'
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Projetos 1º anos CETI Malaquias
          </h1>
          <p className="text-lg text-slate-600">
            Conheça os grupos e seus projetos
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">1º Ano A</h2>
          <div className="space-y-6">
            {yearA.map((group) => (
              <ClassCard key={group.id} {...group} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">1º Ano B</h2>
          <div className="space-y-6">
            {yearB.map((group) => (
              <ClassCard key={group.id} {...group} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Projetos do 2º Ano</h2>
          <div className="space-y-6">
            {year2.map(({ id, ...project }) => (
              <ProjectCard key={id} {...project} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
