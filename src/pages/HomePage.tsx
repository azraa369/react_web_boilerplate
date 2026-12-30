import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
      <h1 className="text-4xl font-extrabold text-blue-700 sm:text-5xl">React Web Boilerplate</h1>
      <p className="max-w-xl text-lg text-gray-700">
        React, TypeScript ve Tailwind CSS ile yeni projeler için başlangıç şablonu.
      </p>
      <Link to="/example" className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
        Örnek sayfayı aç
      </Link>
    </section>
  )
}
