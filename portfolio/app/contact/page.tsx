import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="space-y-8">
      {/* Title */}
      <h1 className="text-4xl font-bold">Contact</h1>

      {/* Intro */}
      <p className="text-gray-700 max-w-2xl leading-relaxed">
        I&apos;m open to new opportunities in the UK.
        Feel free to reach out — I&apos;m always happy to connect with recruiters,
        engineers, and hiring teams.
      </p>

      {/* Contact List */}
      <div className="space-y-6">
        {/* Email */}
        <div>
          <h2 className="text-lg font-medium text-gray-900">Email</h2>
          <Link
            href="mailto:fangruitang826@gmail.com"
            className="text-blue-600 hover:underline"
          >
            fangruitang826@gmail.com
          </Link>
        </div>

        {/* LinkedIn */}
        <div>
          <h2 className="text-lg font-medium text-gray-900">LinkedIn</h2>
          <Link
            href="https://www.linkedin.com/in/farihatang/"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            linkedin.com/in/farihatang/
          </Link>
        </div>

        {/* GitHub */}
        <div>
          <h2 className="text-lg font-medium text-gray-900">GitHub</h2>
          <Link
            href="https://github.com/FarihaTang"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            github.com/FarihaTang
          </Link>
        </div>

        {/* Location */}
        <div>
          <h2 className="text-lg font-medium text-gray-900">Location</h2>
          <p className="text-gray-700">
            Beijing, China → Relocating to Leeds, UK
          </p>
        </div>

        {/* Resume (optional) */}
        {/* After you upload your PDF, uncomment this section */}
        {/*
        <div>
          <h2 className="text-lg font-medium text-gray-900">Resume</h2>
          <Link
            href="/Fariha-Resume.pdf"
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            Download Resume →
          </Link>
        </div>
        */}
      </div>
    </div>
  );
}
