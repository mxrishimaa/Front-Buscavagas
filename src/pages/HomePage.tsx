import SearchBar from '../components/search/SearchBar'
import { BriefcaseBusiness, GraduationCap, Code2 } from 'lucide-react'

function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-950 to-blue-700 px-6 py-24 text-center">

        <div className="mx-auto max-w-4xl">

          <span className="mb-6 inline-block rounded-full bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-100">
            Sua carreira em tecnologia começa aqui
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl">
            Encontre sua primeira oportunidade em TI
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-blue-100">
            Descubra vagas de estágio e nível júnior,
            encontre oportunidades e dê o próximo passo
            na sua carreira em tecnologia.
          </p>

          <div className="flex justify-center">
            <SearchBar />
          </div>

        </div>
      </section>

      {/* Categorias */}
      <section className="mx-auto max-w-6xl px-6 py-16">

        <h2 className="mb-3 text-center text-3xl font-bold text-gray-900">
          Comece sua jornada em TI
        </h2>

        <p className="mb-10 text-center text-gray-500">
          Explore oportunidades de acordo com seu momento profissional.
        </p>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <GraduationCap size={32} className="mb-4 text-blue-600" />

            <h3 className="mb-2 text-lg font-bold text-gray-900">
              Estágio
            </h3>

            <p className="text-gray-600">
              Encontre oportunidades para desenvolver suas habilidades
              e iniciar sua carreira.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <BriefcaseBusiness size={32} className="mb-4 text-blue-600" />

            <h3 className="mb-2 text-lg font-bold text-gray-900">
              Júnior
            </h3>

            <p className="text-gray-600">
              Descubra oportunidades para dar seus primeiros passos
              no mercado de tecnologia.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <Code2 size={32} className="mb-4 text-blue-600" />

            <h3 className="mb-2 text-lg font-bold text-gray-900">
              Tecnologia
            </h3>

            <p className="text-gray-600">
              Explore oportunidades em desenvolvimento,
              dados, infraestrutura e outras áreas.
            </p>
          </div>

        </div>
      </section>

    </main>
  )
}

export default HomePage