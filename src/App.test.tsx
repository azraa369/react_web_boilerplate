import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('application routing', () => {
  it('renders the home page and shared navigation', () => {
    renderApp()

    expect(screen.getByRole('heading', { name: 'React Web Boilerplate' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Ana menü' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ana sayfa', exact: true })).toHaveAttribute('aria-current', 'page')
  })

  it('navigates to the example page and updates the active menu link', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('link', { name: 'Örnek sayfayı aç' }))

    expect(await screen.findByRole('heading', { name: 'Örnek sayfa' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Örnek sayfa', exact: true })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Ana sayfa', exact: true })).not.toHaveAttribute('aria-current')
  })

  it('shows a 404 page for an unknown route and returns home', async () => {
    const user = userEvent.setup()
    renderApp('/unknown-page')

    expect(screen.getByRole('heading', { name: '404 — Sayfa bulunamadı' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Ana sayfaya dön' }))
    expect(await screen.findByRole('heading', { name: 'React Web Boilerplate' })).toBeInTheDocument()
  })

  it('provides a skip link with a valid main content target', () => {
    renderApp()

    expect(screen.getByRole('link', { name: 'Ana içeriğe geç' })).toHaveAttribute('href', '#main-content')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
  })
})
