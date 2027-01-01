export interface Job {
    id: string
    title: string
    company: string
    location: string
    modality: 'REMOTE' | 'HYBRID' | 'ONSITE'
    opportunityType: 'INTERNSHIP' | 'JUNIOR'
    publishedAt: string
    applicationUrl: string 
    description: string
    requirements: string[]
}