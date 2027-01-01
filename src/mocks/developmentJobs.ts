import type { Job } from '../types/job'

export const developmentJobs: Job[] = [
  {
    id: 'dev-001',
    title: 'Desenvolvedor Java Júnior',
    company: 'Empresa Exemplo A',
    location: 'Fortaleza - CE',
    modality: 'REMOTE',
    opportunityType: 'JUNIOR',
    publishedAt: '2026-12-20',
    applicationUrl: '#',
    description: 'Oportunidade para desenvolvedor Java júnior, com participação no desenvolvimento e manutenção de aplicações.',
    requirements: [
    'Conhecimento básico em Java',
    'Lógica de programação',
    'Conhecimento em Git',
    ]
  },
  {
    id: 'dev-002',
    title: 'Estagiário de Desenvolvimento',
    company: 'Empresa Exemplo B',
    location: 'São Paulo - SP',
    modality: 'HYBRID',
    opportunityType: 'INTERNSHIP',
    publishedAt: '2026-12-22',
    applicationUrl: '#',
    description: 'Oportunidade de adentrar o mercado de trabalho em tecnologia, venha se tornar parte do nosso time de estagiários',
    requirements: [
        'Lógica de programação',
        'Conhecimento básico em uma linguagem de programação'
    ]
  },
  {
    id: 'dev-003',
    title: 'Desenvolvedor Frontend Júnior',
    company: 'Empresa Exemplo C',
    location: 'Remoto',
    modality: 'REMOTE',
    opportunityType: 'JUNIOR',
    publishedAt: '2026-12-24',
    applicationUrl: '#',
    description: 'Oportunidade para desenvolver seu Frontend, participação no desenvolvimento e manutenção da visualização do front de aplicações.',
    requirements: [
        'Conhecimento em HTML, CSS, JS',
        'Conhecimento em algum framework web',
        'Desejável conhecimento em React'
    ]
  },
]