import { useSearchParams } from "react-router-dom";

import SearchBar from "../components/search/SearchBar";
import JobList from "../components/jobs/JobList";
import { developmentJobs } from "../mocks/developmentJobs";

function JobsPage() {
    const [searchParams] = useSearchParams()

    const search = searchParams.get('search') || ''

    const filteredJobs = developmentJobs.filter((job) => {
        const searchTerm = search.toLowerCase()

        return (
            job.title.toLowerCase().includes(searchTerm) ||
            job.company.toLowerCase().includes(searchTerm)
        )
    })

    return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">

      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">
            Encontre sua oportunidade
          </h1>

          <p className="text-gray-600">
            Explore vagas de estágio e nível júnior.
          </p>
        </div>

        <div className="mb-8">
          <SearchBar />
        </div>

        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-gray-800">
            {filteredJobs.length} oportunidades encontradas
          </h2>

          <span className="rounded-md bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-800">
            Dados fictícios · Desenvolvimento
          </span>
        </div>

        <JobList jobs={filteredJobs} />

      </div>

    </main>
  )
}

export default JobsPage