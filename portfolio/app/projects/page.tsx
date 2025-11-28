import { ProjectCard } from "../components/ProjectCard";
export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <h1 className="text-4xl font-bold">Projects</h1>
      <p className="text-gray-700 max-w-2xl">
        A selection of my recent work, highlighting my experience in React,
        TypeScript, frontend architecture, and building scalable web
        application.
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        {/* API Dashboard */}
        <ProjectCard
          title="API Dashboard"
          description="A production-style dashboard featuring CRUD operations, React Query data fetching, optimistic UI updates, URL-driven state, and a modular architecture."
          tech={[
            "React",
            "TypeScript",
            "react Query",
            "Tailwind CSS",
            "Feature-based Architecture",
          ]}
          href="https://github.com/FarihaTang/api-dashboard"
          demo="https://api-dashboard-farihatangs-projects.vercel.app"
        ></ProjectCard>
        {/* E-commerce Mini App */}
        <ProjectCard
          title="E-commerce Mini App (Coming soon)"
          description="A modern e-commerce application demonstrating product listing, filters, cart state, React Query + Zustand integration, and performance optimization."
          tech={[
            "React",
            "TypeScript",
            "Zustand",
            "React Query",
            "Tailwind CSS",
          ]}
        />
      </div>
    </div>
  );
}
