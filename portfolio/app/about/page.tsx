export default function AboutPage() {
  return (
    <div className="space-y-8">
      {/* Title */}
      <h1 className="text-4xl font-bold">About Me</h1>

      {/* Paragraphs */}
      <div className="space-y-6 text-gray-700 leading-relaxed max-w-3xl">

        <p>
          I’m <span className="font-medium text-gray-900">Fariha</span>, a
          Front-end Engineer specializing in{" "}
          <span className="font-medium">React</span>,{" "}
          <span className="font-medium">TypeScript</span>, and modern web
          application architecture. I hold a Master’s degree in Software
          Engineering from a 985 university in China and have 5 years of
          professional experience in the finance and AI-medical industries.
        </p>

        <p>
          I focus on building clean, maintainable front-end codebases and
          designing UI architectures that scale with product growth. My recent
          work includes micro-frontend modules, reusable component systems,
          low-code platforms, and data-driven dashboards.
        </p>

        <div>
          <h2 className="text-xl font-semibold mb-3">What I bring</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Strong React + TypeScript expertise</li>
            <li>Experience with large-scale enterprise systems</li>
            <li>Component design & scalable UI architecture</li>
            <li>State management & API-driven development</li>
            <li>Cross-team collaboration with backend / AI / product teams</li>
            <li>Structured, analytical problem-solving</li>
          </ul>
        </div>

        <p>
          I’m currently based in Beijing and preparing to relocate to Leeds,
          UK. I’m seeking Front-end Engineer roles where I can contribute to
          modern React ecosystems and continue growing in system design,
          performance optimization, and product-focused engineering.
        </p>
      </div>
    </div>
  );
}
