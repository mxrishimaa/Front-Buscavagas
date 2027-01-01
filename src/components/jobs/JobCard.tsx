import type { Job } from "../../types/job";
import { MapPin, CalendarDays, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

interface JobCardProps {
    job: Job
}

function JobCard({job}: JobCardProps) {
    const modalityLabels = {
        REMOTE: 'Remoto',
        HYBRID: 'Híbrido',
        ONSITE: 'Presencial',
    }

    const opportunityLabels = {
        INTERNSHIP:'Estágio',
        JUNIOR: 'Júnior',
    }

    return (
        <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      <div className="mb-4 flex items-start justify-between gap-3">

        <div>
          <h2 className="text-lg font-bold text-gray-900">
            {job.title}
          </h2>

          <p className="mt-1 text-gray-600">
            {job.company}
          </p>
        </div>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          {opportunityLabels[job.opportunityType]}
        </span>

      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-500">

        <span className="flex items-center gap-2">
          <MapPin size={16} />
          {job.location}
        </span>

        <span className="flex items-center gap-2">
          <BriefcaseBusiness size={16} />
          {modalityLabels[job.modality]}
        </span>

        <span className="flex items-center gap-2">
          <CalendarDays size={16} />
          {job.publishedAt}
        </span>

      </div>

      <div className="mt-5">
        <Link
          to={`/vagas/${job.id}`}
          className="font-semibold text-blue-600 hover:text-blue-800"
        >
          Ver detalhes →
        </Link>
      </div>

    </article>
  )
}

export default JobCard