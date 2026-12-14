
import {
  obtenerUsuarios,
  buscarUsuarioPorCorreo,
  buscarUsuarioPorRun,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  autenticar,
  guardarSesion,
  guardarSesionApi,
  actualizarSesion,
  obtenerSesion,
  cerrarSesion,
  msParaExpirar,
} from './usuariosService'

import { usuarios as usuariosIniciales } from './usuarios-data'

describe('usuariosService', () => {
  beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('usuarios', JSON.stringify([]))
})

  function crearToken(expiracion) {
    const payload = btoa(JSON.stringify({ exp: expiracion }))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')

    return `header.${payload}.signature`
  }

  function usuarioPrueba() {
    return {
      run: '12345678-9',
      nombre: 'Usuario',
      apellidos: 'Prueba',
      correo: 'prueba@gmail.com',
      contrasena: '123456',
      rol: 'CLIENTE',
    }
  }

  describe('Persistencia y consultas', () => {
    it('obtiene los usuarios iniciales cuando no existe información guardada', () => {
      localStorage.removeItem('usuarios')

      expect(obtenerUsuarios()).toEqual(usuariosIniciales)
    })

    it('obtiene los usuarios guardados en localStorage', () => {
      const usuarios = [usuarioPrueba()]
      localStorage.setItem('usuarios', JSON.stringify(usuarios))

      expect(obtenerUsuarios()).toEqual(usuarios)
    })

    it('recupera los usuarios iniciales cuando el JSON está dañado', () => {
      localStorage.setItem('usuarios', '{json-invalido')

      expect(obtenerUsuarios()).toEqual(usuariosIniciales)
    })

    it('busca usuarios por correo sin distinguir mayúsculas', () => {
      crearUsuario(usuarioPrueba())

      expect(buscarUsuarioPorCorreo(' PRUEBA@GMAIL.COM '))
        .toEqual(usuarioPrueba())
    })

    it('busca usuarios por RUN', () => {
      crearUsuario(usuarioPrueba())

      expect(buscarUsuarioPorRun('12345678-9'))
        .toEqual(usuarioPrueba())
    })

    it('devuelve undefined cuando no encuentra un usuario', () => {
      expect(buscarUsuarioPorRun('11111111-1')).toBeUndefined()
    })
  })

  describe('Operaciones CRUD', () => {
    it('crea un usuario y lo guarda', () => {
      const usuario = usuarioPrueba()

      expect(crearUsuario(usuario)).toEqual(usuario)
      expect(obtenerUsuarios()).toContain(jasmine.objectContaining(usuario))
    })

    it('actualiza los datos de un usuario', () => {
      crearUsuario(usuarioPrueba())

      const resultado = actualizarUsuario(
        '12345678-9',
        { nombre: 'Nombre actualizado' }
      )

      expect(resultado[0].nombre).toBe('Nombre actualizado')
    })

    it('elimina un usuario por RUN', () => {
      crearUsuario(usuarioPrueba())

      const resultado = eliminarUsuario('12345678-9')

      expect(resultado).toEqual([])
    })

    it('mantiene los demás usuarios al eliminar uno', () => {
      const primero = usuarioPrueba()
      const segundo = { ...usuarioPrueba(), run: '11111111-1' }

      crearUsuario(primero)
      crearUsuario(segundo)
      eliminarUsuario(primero.run)

      expect(obtenerUsuarios()).toEqual([segundo])
    })
  })

  describe('Autenticación', () => {
    it('autentica con correo y contraseña correctos', () => {
      crearUsuario(usuarioPrueba())

      expect(autenticar('prueba@gmail.com', '123456'))
        .toEqual(usuarioPrueba())
    })

    it('rechaza una contraseña incorrecta', () => {
      crearUsuario(usuarioPrueba())

      expect(autenticar('prueba@gmail.com', 'incorrecta')).toBeNull()
    })

    it('rechaza un correo inexistente', () => {
      expect(autenticar('noexiste@gmail.com', '123456')).toBeNull()
    })
  })

  describe('Gestión de sesiones', () => {
    it('guarda la sesión sin almacenar la contraseña', () => {
      guardarSesion(usuarioPrueba())

      const sesion = JSON.parse(localStorage.getItem('sesion'))

      expect(sesion.contrasena).toBeUndefined()
      expect(sesion.correo).toBe('prueba@gmail.com')
    })

    it('guarda la sesión recibida desde la API con su tipo de usuario', () => {
      const respuesta = {
        token: crearToken(Math.floor(Date.now() / 1000) + 3600),
        correo: 'admin@gmail.com',
        rol: 'ADMINISTRADOR',
      }

      guardarSesionApi(respuesta)

      const sesion = JSON.parse(localStorage.getItem('sesion'))

      expect(sesion.rol).toBe('ADMINISTRADOR')
      expect(sesion.tipo).toBe('Administrador')
      expect(sesion.token).toBe(respuesta.token)
    })

    it('asigna Cliente cuando recibe un rol desconocido', () => {
      guardarSesionApi({
        token: 'token',
        rol: 'OTRO',
      })

      expect(JSON.parse(localStorage.getItem('sesion')).tipo)
        .toBe('Cliente')
    })

    it('actualiza la sesión conservando el token', () => {
      const token = crearToken(Math.floor(Date.now() / 1000) + 3600)

      guardarSesionApi({
        token,
        rol: 'CLIENTE',
        correo: 'prueba@gmail.com',
      })

      actualizarSesion({ nombre: 'Usuario actualizado' })

      const sesion = JSON.parse(localStorage.getItem('sesion'))

      expect(sesion.nombre).toBe('Usuario actualizado')
      expect(sesion.token).toBe(token)
    })

    it('no actualiza cuando no existe una sesión', () => {
      actualizarSesion({ nombre: 'Nuevo nombre' })

      expect(localStorage.getItem('sesion')).toBeNull()
    })

    it('obtiene una sesión con token vigente', () => {
      const sesion = {
        token: crearToken(Math.floor(Date.now() / 1000) + 3600),
        correo: 'prueba@gmail.com',
      }

      localStorage.setItem('sesion', JSON.stringify(sesion))

      expect(obtenerSesion()).toEqual(sesion)
    })

    it('elimina una sesión sin token', () => {
      localStorage.setItem('sesion', JSON.stringify({ correo: 'prueba@gmail.com' }))

      expect(obtenerSesion()).toBeNull()
      expect(localStorage.getItem('sesion')).toBeNull()
    })

    it('elimina una sesión con token vencido', () => {
      const token = crearToken(Math.floor(Date.now() / 1000) - 3600)

      localStorage.setItem('sesion', JSON.stringify({ token }))

      expect(obtenerSesion()).toBeNull()
      expect(localStorage.getItem('sesion')).toBeNull()
    })

    it('rechaza un token con formato inválido', () => {
      localStorage.setItem('sesion', JSON.stringify({ token: 'invalido' }))

      expect(obtenerSesion()).toBeNull()
    })

    it('cierra la sesión actual', () => {
      localStorage.setItem('sesion', JSON.stringify({ token: 'token' }))

      cerrarSesion()

      expect(localStorage.getItem('sesion')).toBeNull()
    })

    it('calcula los milisegundos restantes del token', () => {
      const expiracion = Math.floor(Date.now() / 1000) + 3600
      const token = crearToken(expiracion)

      localStorage.setItem('sesion', JSON.stringify({ token }))

      const restante = msParaExpirar()

      expect(restante).toBeGreaterThan(0)
      expect(restante).toBeLessThanOrEqual(3600000)
    })

    it('devuelve null cuando no puede calcular la expiración', () => {
      localStorage.setItem('sesion', '{json-invalido')

      expect(msParaExpirar()).toBeNull()
    })
  })
})
