import type { Job } from "../../types/job";
import JobCard from "./JobCard";

interface JobListProps {
    jobs: Job[]
}

function JobList ({ jobs }: JobListProps) {
    if (jobs.length === 0) {
        return (
            <p className="py-10 text-center text-gray-500">Nenhuma vaga encontrada</p>
        )
    }
    
    return (
        <div className="grid gap-5">
            {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
            ))}
        </div>
    )
}

export default JobList