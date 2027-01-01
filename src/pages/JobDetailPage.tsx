import { useParams } from "react-router-dom"
import { developmentJobs } from "../mocks/developmentJobs"

function JobDetailPage() {
    const { id } = useParams()

    const job = developmentJobs.find((item) => item.id === id)

    if (!job) {
        return (
            <p className="py-10 text-center text-gray-500">Vaga não encontrada</p>
        )
    } 

    return (   
        <main className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="mx-auto max-w-4xl">

                <section className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                    <h1 className="text-3xl font-bold text-gray-900">
                        {job.title}
                    </h1>

                    <p className="mt-2 text-lg text-gray-600">
                        {job.company}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600">
                        <span>{job.company}</span>
                        <span>{job.modality}</span>
                        <span>{job.opportunityType}</span>
                    </div>
                </section>
                    
                <section className="mt-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900">
                        Sobre a oportunidade
                    </h2>

                    <p className="text-xl text-gray-800">
                        {job.description}
                    </p>
                </section>

                <section className="mt-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900">
                        Requisitos
                    </h2>

                    <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-600">
                        {job.requirements.map((requirement, index) => (
                            <li key={index}>{requirement}</li>
                        ))}
                    </ul>
                </section>
            
            </div>            
        </main>
    )
}

export default JobDetailPage