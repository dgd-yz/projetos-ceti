'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronDown, ExternalLink } from 'lucide-react'

interface ClassCardProps {
  id: number
  name: string
  description: string
  image: string
  students: string[]
  url: string
  color: string
}

export function ClassCard({
  name,
  description,
  image,
  students,
  url,
  color,
}: ClassCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleCardClick = (e: React.MouseEvent) => {
    // Se clicar no card, expande a lista
    if ((e.target as HTMLElement).closest('a')) return
    setIsExpanded(!isExpanded)
  }

  const handleNavigate = () => {
    window.open(url, '_blank')
  }

  return (
    <div
      className="group cursor-pointer transition-all duration-300 ease-out"
      onClick={handleCardClick}
    >
      {/* Card Container */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover:border-slate-300">
        {/* Main Content - Image + Title */}
        <div className="flex items-center gap-6 p-6">
          <button
            onClick={handleNavigate}
            className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-gradient-to-br shadow-md hover:shadow-lg transition-all duration-300 group/img"
            aria-label={`Abrir projeto do ${name}`}
          >
            <div className={`bg-gradient-to-br ${color} absolute inset-0`} />
            <Image
              src={image || "/placeholder.svg"}
              alt={name}
              fill
              className="object-cover group-hover/img:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover/img:bg-black/40 transition-all duration-300">
              <ExternalLink className="text-white opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" size={24} />
            </div>
          </button>

          {/* Text Content */}
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              <button
                onClick={handleNavigate}
                className="hover:text-blue-600 transition-colors duration-200 cursor-pointer"
              >
                {name}
              </button>
            </h3>
            <p className="text-slate-600 mb-4">
              {description}
            </p>

            {/* Expand Indicator */}
            <div className="flex items-center gap-2 text-slate-500 group-hover:text-slate-700 transition-colors">
              <span className="text-sm font-medium">
                {students.length} alunos
              </span>
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </div>
          </div>
        </div>

        {/* Expandable Students List */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-out ${
            isExpanded ? 'max-h-80' : 'max-h-0'
          }`}
        >
          <div className={`border-t border-slate-200 px-6 py-4 bg-gradient-to-b from-slate-50 to-white ${
            isExpanded ? 'animate-in fade-in slide-in-from-top-2' : ''
          }`}>
            <h4 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wide">
              Alunos do Projeto
            </h4>
            <ul className="grid grid-cols-2 gap-3">
              {students.map((student, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-slate-700 text-sm"
                >
                  <div className="w-2 h-2 rounded-full bg-slate-400" />
                  {student}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
