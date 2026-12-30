import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-bold">404 — Sayfa bulunamadı</h1>
      <Link to="/" className="font-semibold text-blue-700 underline focus-visible:outline-2 focus-visible:outline-offset-4">
        Ana sayfaya dön
      </Link>
    </section>
  )
}
