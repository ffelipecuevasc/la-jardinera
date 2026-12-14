// Interruptor de temporada (Épica 12 · Iteración 02). Una constante decide, en compilación, si el sitio sale con el diseño
// permanente (null) o con un tema de temporada ('vino-oro'). BaseLayout.astro agrega la clase de temporada a <html> y los
// componentes de src/components/temporada/ muestran u ocultan su contenido. No hay JavaScript en el navegador ni parpadeo.
// Encender o apagar: cambiar el valor de TEMPORADA_ACTIVA (el commit y el despliegue los hace el desarrollador). El
// procedimiento está en definicion-epica.md §5 de la Épica 12 (DESIGN.md lo incorpora en la Iteración 06).
// Un valor que no sea null ni uno de TEMPORADAS hace fallar la compilación, para que no salga un sitio a medias.
export const TEMPORADA_ACTIVA = null;

export const TEMPORADAS = ['vino-oro'];

if (TEMPORADA_ACTIVA !== null && !TEMPORADAS.includes(TEMPORADA_ACTIVA)) {
    throw new Error(
        `temporada.js: TEMPORADA_ACTIVA vale ${JSON.stringify(TEMPORADA_ACTIVA)} y no es válido. ` +
        `Valores válidos: null o ${TEMPORADAS.map((t) => `'${t}'`).join(', ')}.`
    );
}

export const esTemporada = (clave) => TEMPORADA_ACTIVA === clave;
