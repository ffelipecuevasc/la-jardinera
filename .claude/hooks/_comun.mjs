// Utilidades compartidas por los hooks. Solo módulos estándar de Node. No toca la red ni el disco.
export function leerEntrada() {
  return new Promise((resolver) => {
    let datos = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (t) => (datos += t));
    process.stdin.on('end', () => resolver(datos));
  });
}

// Devuelve todas las cadenas de la entrada, con la clave que las contiene (recorre objetos y listas).
export function cadenas(valor, clave = '', salida = []) {
  if (typeof valor === 'string') salida.push({ clave, texto: valor });
  else if (Array.isArray(valor)) valor.forEach((v) => cadenas(v, clave, salida));
  else if (valor && typeof valor === 'object')
    for (const [k, v] of Object.entries(valor)) cadenas(v, k, salida);
  return salida;
}

export function bloquear(hook, motivo) {
  process.stderr.write(`[${hook}] BLOQUEADO: ${motivo}\n`);
  process.exit(2);
}

// Falla CERRADO: si la entrada no se entiende, se bloquea.
export async function cargar(hook) {
  const crudo = await leerEntrada();
  try {
    const e = JSON.parse(crudo);
    if (!e || typeof e !== 'object' || typeof e.tool_name !== 'string') throw new Error('sin tool_name');
    return { e, entrada: e.tool_input ?? {} };
  } catch (err) {
    bloquear(hook, 'no pude interpretar la entrada del hook (' + err.message + '); por seguridad no dejo pasar la llamada.');
  }
}
