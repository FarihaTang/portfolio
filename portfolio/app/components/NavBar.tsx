"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
]

export function NavBar() {
  const pathname = usePathname()
  return (
    <nav className="h-16 border-b bg-white flex items-center px-8 justify-between">
      <Link href="/" className="text-lg font-semibold">
        Fariha
      </Link>

      <div className="flex items-center gap-6">
        {links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={
              "text-sm font-medium hover:text-blue-600 transition " +
              (pathname === link.href ? "text-blue-600" : "text-gray-600")
            }
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  )
}