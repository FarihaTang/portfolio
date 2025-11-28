"use client"

import Link from "next/link";

export default function Home() {
  return (
    <section className="py-20 flex flex-col gap-8">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold leading-tight text-gray-900">
          Hi, I&apos;m <span className="text-blue-600">Fariha</span>-<br />
          Front-end Engineer specialized in React & TypeScript.
        </h1>

        <p className="text-lg text-gray-700 max-w-2xl">
          I build scalable, user-focused web applications using modern fontend rechnologies. Based in Beijing · Relocating to Leeds, UK.
        </p>
      </div>
      {/* Skills Tags */}
      <div className="flex flex-wrap gap-3">
        {[
          "React",
          "TypeScript",
          "Next.js",
          "React Query",
          "Tailwind CSS",
          "Frontend Architecture",
        ].map(skill => (
          <span
            key={skill}
            className="px-4 py-1.5 text-sm rounded-full bg-blue-50 text-blue-700 border border-blue-200"
          >
            {skill}
          </span>
        ))}
      </div>
      {/* CTA Buttons */}
      <div className="flex gap-4 pt-4">
        <Link
          href="/projects"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          View My Projects
        </Link>

        <Link
          href="/contact"
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 transition"
        >
          Contact Me
        </Link>
      </div>
    </section>
  );
}