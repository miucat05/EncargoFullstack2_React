import {
  obtenerOrdenes,
  obtenerOrdenPorId,
  obtenerOrdenesPorUsuario,
  calcularTotalOrden,
  crearOrden,
} from './ordenes'

describe('ordenes', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('obtenerOrdenes', () => {
    it('carga las órdenes iniciales cuando localStorage está vacío', () => {
      const resultado = obtenerOrdenes()

      expect(resultado.length).toBe(5)
      expect(resultado[0].cliente).toBe('Camila González')
      expect(localStorage.getItem('swag_ordenes')).not.toBeNull()
    })

    it('obtiene las órdenes guardadas en localStorage', () => {
      const ordenes = [{ id: 10, cliente: 'Usuario de prueba' }]
      localStorage.setItem('swag_ordenes', JSON.stringify(ordenes))

      expect(obtenerOrdenes()).toEqual(ordenes)
    })
  })

  describe('obtenerOrdenPorId', () => {
    it('busca una orden por su ID', () => {
      expect(obtenerOrdenPorId(1).cliente).toBe('Camila González')
    })

    it('devuelve undefined cuando la orden no existe', () => {
      expect(obtenerOrdenPorId(999)).toBeUndefined()
    })

    it('acepta el ID como texto', () => {
      expect(obtenerOrdenPorId('2').cliente).toBe('Matías Pérez')
    })
  })

  describe('obtenerOrdenesPorUsuario', () => {
    it('filtra las órdenes correspondientes al RUN', () => {
      const resultado = obtenerOrdenesPorUsuario('221231239')

      expect(resultado.length).toBe(2)
      expect(resultado.every((orden) => orden.runUsuario === '221231239')).toBeTrue()
    })

    it('devuelve una lista vacía cuando el usuario no tiene órdenes', () => {
      expect(obtenerOrdenesPorUsuario('111111111')).toEqual([])
    })
  })

  describe('calcularTotalOrden', () => {
    it('calcula el total de los productos de una orden', () => {
      const orden = {
        productos: [
          { precio: 1000, cantidad: 2 },
          { precio: 2500, cantidad: 3 },
        ],
      }

      expect(calcularTotalOrden(orden)).toBe(9500)
    })

    it('devuelve cero cuando la orden no tiene productos', () => {
      expect(calcularTotalOrden({ productos: [] })).toBe(0)
    })
  })

  describe('crearOrden', () => {
    it('crea una orden con ID correlativo y la guarda', () => {
      const datos = {
        cliente: 'Usuario de prueba',
        productos: [{ nombre: 'Vinilo de prueba', cantidad: 1, precio: 10000 }],
        estado: 'Pendiente',
        metodoPago: 'Tarjeta',
      }

      const resultado = crearOrden(datos)

      expect(resultado.id).toBe(6)
      expect(resultado.cliente).toBe('Usuario de prueba')
      expect(resultado.fecha).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(obtenerOrdenes()).toContain(jasmine.objectContaining(datos))
    })

    it('crea la primera orden con ID 1 cuando no existen órdenes', () => {
      localStorage.setItem('swag_ordenes', JSON.stringify([]))

      const resultado = crearOrden({
        cliente: 'Primer cliente',
        productos: [],
      })

      expect(resultado.id).toBe(1)
    })
  })
})