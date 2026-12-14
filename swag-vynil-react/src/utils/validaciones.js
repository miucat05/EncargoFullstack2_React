// Cada validador devuelve '' si el valor es válido, o el mensaje de error.

const DOMINIOS_PERMITIDOS = ['duoc.cl', 'profesor.duoc.cl', 'gmail.com']

export function validarCorreo(valor) {
  const correo = valor.trim()
  if (correo === '') return 'El correo es obligatorio.'
  if (correo.length > 100) return 'El correo no puede superar los 100 caracteres.'

  const partes = correo.split('@')
  const dominio = partes.length === 2 ? partes[1].toLowerCase() : ''
  if (!DOMINIOS_PERMITIDOS.includes(dominio)) {
    return 'Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com.'
  }
  return ''
}

export function validarContrasena(valor) {
  if (valor === '') return 'La contraseña es obligatoria.'
  if (valor.length < 4 || valor.length > 72) {
    return 'La contraseña debe tener entre 4 y 72 caracteres.'
  }
  return ''
}

// Valida el formato (7 u 8 dígitos + verificador 0-9 o K) y el dígito verificador (módulo 11)
export function validarRun(valor) {
  const run = valor.replace(/[.\-]/g, '').toUpperCase()
  if (!/^\d{7,8}[0-9K]$/.test(run)) return 'El RUN ingresado no es válido.'

  const cuerpo = run.slice(0, -1)
  const digito = run.slice(-1)

  // Cada dígito, de derecha a izquierda, se multiplica por 2,3,4,5,6,7,2,3...
  let suma = 0
  let factor = 2
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * factor
    factor = factor === 7 ? 2 : factor + 1
  }

  const resto = 11 - (suma % 11)
  const esperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto)

  return digito === esperado
    ? ''
    : 'El RUN ingresado no es válido (revisa el dígito verificador).'
}