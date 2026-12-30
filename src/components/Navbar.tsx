import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Ana sayfa', end: true },
  { to: '/example', label: 'Örnek sayfa', end: false },
]

export default function Navbar() {
  return (
    <nav aria-label="Ana menü" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
      <Link to="/" className="text-xl font-bold text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4">
        AzraDev
      </Link>
      <ul className="flex flex-wrap items-center gap-2">
        {links.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 ${isActive ? 'bg-blue-100 text-blue-800' : 'text-gray-700 hover:bg-gray-100'}`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
