import Image from 'next/image'
import { ExternalLink } from 'lucide-react'

interface ProjectCardProps {
  name: string
  description: string
  image: string
  url: string
  color: string
}

export function ProjectCard({ name, description, image, url, color }: ProjectCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover:border-slate-300"
    >
      <div className="flex items-center gap-6 p-6">
        <div className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden shadow-md">
          <div className={`bg-gradient-to-br ${color} absolute inset-0`} />
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover object-left-top group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-all duration-300">
            <ExternalLink
              className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              size={24}
            />
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
            {name}
          </h3>
          <p className="text-slate-600 mb-2">{description}</p>
          <span className="text-sm text-slate-500">{url.replace('https://', '')}</span>
        </div>
      </div>
    </a>
  )
}
