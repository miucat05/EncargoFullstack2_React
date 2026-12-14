import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import { CarritoProvider } from '../context/CarritoContext'

function Ubicacion() {
  const location = useLocation()
  return <span data-testid="ubicacion">{location.pathname}{location.search}</span>
}

function mostrar() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <CarritoProvider>
        <Navbar />
        <Ubicacion />
      </CarritoProvider>
    </MemoryRouter>
  )
}

describe('Navbar', () => {
  beforeEach(() => {
    localStorage.clear()

    spyOn(window, 'fetch').and.returnValue(
      Promise.resolve({
        status: 200,
        ok: true,
        json: () => Promise.resolve([
          { id: 1, nombre: 'Rock' },
          { id: 2, nombre: 'Pop' },
        ]),
      })
    )
  })

  it('muestra los enlaces principales de navegación', () => {
    mostrar()
    expect(screen.getByText('Productos')).toBeTruthy()
    expect(screen.getByText('Ofertas')).toBeTruthy()
    expect(screen.getByText('Nosotros')).toBeTruthy()
    expect(screen.getByText('Blog')).toBeTruthy()
    expect(screen.getByText('Contacto')).toBeTruthy()
  })

  it('carga las categorías desde la API', async () => {
    mostrar()
    expect(await screen.findByText('Rock')).toBeTruthy()
    expect(screen.getByText('Pop')).toBeTruthy()
  })

  it('busca productos usando el texto ingresado', () => {
    mostrar()
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'Taylor Swift' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Buscar' }))
    expect(screen.getByTestId('ubicacion').textContent).toBe(
      '/productos?buscar=Taylor%20Swift'
    )
  })

  it('redirige a productos cuando la búsqueda está vacía', () => {
    mostrar()
    fireEvent.click(screen.getByRole('button', { name: 'Buscar' }))
    expect(screen.getByTestId('ubicacion').textContent).toBe('/productos')
  })

  it('muestra el acceso al carrito', () => {
    mostrar()
    expect(screen.getByText(/Carrito/)).toBeTruthy()
  })
})
