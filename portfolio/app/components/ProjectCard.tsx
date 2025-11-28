"use client"
import Link from "next/link"

type ProjectCardProps = {
  title: string
  description: string
  tech: string[]
  href?: string // Github Link
  demo?: string // Demo Link
}

export function ProjectCard({ title, description, tech, href, demo }: ProjectCardProps) {
  return (
    <div className="boder rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition">
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map(tag => (<span key={tag} className="px-3 py-1 text-xs bg-blue-50 border border-blue-200 text-blue-700 rounded-full">{tag}</span>))}
      </div>
      <div className="flex gap-4">
        {href && (
          <Link href={href} className="text-sm text-blue-600 font-medium hover:underline" target="_blank">GitHub →</Link>
        )}

        {demo && (
          <Link href={demo} className="text-sm text-gray-700 font-medium hover:underline" target="_blank">Live Demo →</Link>
        )}
      </div>
    </div>
  )
}