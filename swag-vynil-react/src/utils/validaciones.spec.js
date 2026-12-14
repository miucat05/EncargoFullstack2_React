import {
  validarCorreo,
  validarContrasena,
  validarRun,
} from './validaciones'

describe('validarCorreo', () => {
  it('acepta correos de dominios permitidos', () => {
    expect(validarCorreo('usuario@gmail.com')).toBe('')
    expect(validarCorreo('usuario@duoc.cl')).toBe('')
    expect(validarCorreo('usuario@profesor.duoc.cl')).toBe('')
  })

  it('rechaza un correo vacío', () => {
    expect(validarCorreo('   ')).toBe('El correo es obligatorio.')
  })

  it('rechaza dominios no permitidos', () => {
    expect(validarCorreo('usuario@hotmail.com')).not.toBe('')
  })

  it('rechaza correos de más de 100 caracteres', () => {
    expect(validarCorreo(`${'a'.repeat(91)}@gmail.com`)).not.toBe('')
  })
})

describe('validarContrasena', () => {
  it('acepta contraseñas entre 4 y 10 caracteres', () => {
    expect(validarContrasena('abcd')).toBe('')
    expect(validarContrasena('1234567890')).toBe('')
  })

  it('rechaza una contraseña vacía', () => {
    expect(validarContrasena('')).not.toBe('')
  })

  it('rechaza contraseñas menores a 4 o mayores a 10 caracteres', () => {
    expect(validarContrasena('abc')).not.toBe('')
    expect(validarContrasena('12345678901')).not.toBe('')
  })
})

describe('validarRun', () => {
  it('acepta RUN de 7 u 8 dígitos con dígito verificador', () => {
    expect(validarRun('1234567-0')).toBe('')
    expect(validarRun('12.345.678-K')).toBe('')
  })

  it('acepta la k minúscula', () => {
    expect(validarRun('12345678-k')).toBe('')
  })

  it('rechaza formatos incorrectos', () => {
    expect(validarRun('123456-K')).not.toBe('')
    expect(validarRun('123456789-0')).not.toBe('')
    expect(validarRun('abcdefgh-k')).not.toBe('')
  })
})
