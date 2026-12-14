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
  it('acepta contraseñas entre 4 y 72 caracteres', () => {
    expect(validarContrasena('abcd')).toBe('')
    expect(validarContrasena('una-clave-bastante-larga-123')).toBe('')
    expect(validarContrasena('a'.repeat(72))).toBe('')
  })

  it('rechaza una contraseña vacía', () => {
    expect(validarContrasena('')).not.toBe('')
  })

  it('rechaza contraseñas menores a 4 o mayores a 72 caracteres', () => {
    expect(validarContrasena('abc')).not.toBe('')
    expect(validarContrasena('a'.repeat(73))).not.toBe('')
  })
})

describe('validarRun', () => {
  it('acepta RUN con dígito verificador correcto, con o sin puntos y guión', () => {
    expect(validarRun('221231236')).toBe('')
    expect(validarRun('22.123.123-6')).toBe('')
    expect(validarRun('7777777-6')).toBe('')
  })

  it('acepta verificador K (mayúscula o minúscula) y 0', () => {
    expect(validarRun('10000013-K')).toBe('')
    expect(validarRun('10000013-k')).toBe('')
    expect(validarRun('10000004-0')).toBe('')
  })

  it('rechaza un dígito verificador incorrecto', () => {
    expect(validarRun('221231239')).not.toBe('')
    expect(validarRun('12345678-9')).not.toBe('')
  })

  it('rechaza formatos incorrectos', () => {
    expect(validarRun('123456-K')).not.toBe('')
    expect(validarRun('123456789-0')).not.toBe('')
    expect(validarRun('abcdefgh-k')).not.toBe('')
  })
})
