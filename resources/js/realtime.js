import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

/**
 * Tiempo real de Emplea Local (Laravel Reverb + Laravel Echo).
 *
 * La portada escucha el canal público "publicaciones". Si el servidor Reverb
 * no está disponible, la página sigue funcionando: sólo se muestra un aviso y
 * Pusher reintenta la conexión automáticamente.
 */
window.Pusher = Pusher;

document.addEventListener('DOMContentLoaded', () => {
    const seccion = document.getElementById('ultimas-oportunidades');

    if (!seccion) {
        return;
    }

    iniciarTiempoReal(seccion);
});

function iniciarTiempoReal(seccion) {
    const grid = seccion.querySelector('#oportunidades-grid');
    const plantilla = seccion.querySelector('#plantilla-oportunidad');
    const botonVerTodas = seccion.querySelector('#ver-todas-oportunidades');
    const mensajeVacio = seccion.querySelector('#oportunidades-vacio');
    const aviso = seccion.querySelector('#realtime-aviso');
    const indicador = seccion.querySelector('#realtime-indicador');
    const textoIndicador = indicador?.querySelector('.live-text') || indicador;
    const notificaciones = seccion.querySelector('#realtime-notificaciones');
    const contador = seccion.querySelector('#oportunidades-contador');

    if (!grid || !plantilla) {
        return;
    }

    const limite = parseInt(grid.dataset.visibleLimit || '6', 10);
    const clavesVistas = new Set(
        Array.from(grid.querySelectorAll('.opportunity-card')).map((card) => card.dataset.key)
    );

    let filtroActivo = 'todas';
    let expandido = false;

    /**
     * Aplica el filtro por categoría y el límite inicial de 6 tarjetas.
     */
    const aplicarVista = () => {
        const tarjetas = Array.from(grid.querySelectorAll('.opportunity-card'));
        let coincidencias = 0;

        tarjetas.forEach((tarjeta) => {
            const coincide = filtroActivo === 'todas' || tarjeta.dataset.categoria === filtroActivo;

            if (!coincide) {
                tarjeta.hidden = true;

                return;
            }

            coincidencias += 1;
            // Con un filtro activo se muestran todas las coincidencias.
            tarjeta.hidden = filtroActivo === 'todas' && !expandido && coincidencias > limite;
        });

        if (mensajeVacio) {
            mensajeVacio.hidden = coincidencias > 0;
        }

        if (botonVerTodas) {
            botonVerTodas.hidden = filtroActivo !== 'todas' || coincidencias <= limite;
            botonVerTodas.textContent = expandido ? 'Ver menos' : 'Ver todas las oportunidades';
            botonVerTodas.setAttribute('aria-expanded', expandido ? 'true' : 'false');
        }

        if (contador) {
            contador.textContent = coincidencias;
        }
    };

    const construirTarjeta = (publicacion) => {
        const fragmento = plantilla.content.cloneNode(true);
        const tarjeta = fragmento.querySelector('.opportunity-card');

        tarjeta.dataset.key = publicacion.key;
        tarjeta.dataset.categoria = publicacion.categoria;

        const asignar = (campo, valor) => {
            const nodo = tarjeta.querySelector(`[data-campo="${campo}"]`);

            if (nodo) {
                nodo.textContent = valor;
            }

            return nodo;
        };

        const contenedorMedia = tarjeta.querySelector('[data-campo="media"]');
        if (contenedorMedia) {
            if (publicacion.imagen) {
                contenedorMedia.innerHTML = '';
                const imagen = document.createElement('img');
                imagen.src = publicacion.imagen;
                imagen.alt = publicacion.titulo;
                imagen.loading = 'lazy';
                contenedorMedia.appendChild(imagen);
            } else {
                contenedorMedia.classList.add('is-placeholder');
                const icono = document.createElement('i');
                icono.className = 'bi ' + iconoPorCategoria(publicacion.categoria);
                icono.setAttribute('aria-hidden', 'true');
                contenedorMedia.innerHTML = '';
                contenedorMedia.appendChild(icono);
            }
        }

        asignar('categoria', publicacion.categoria_label);
        asignar('titulo', publicacion.titulo);
        asignar('institucion', publicacion.institucion || 'Emplea Local');
        asignar('descripcion', publicacion.descripcion);
        asignar('lugar', publicacion.lugar || 'Parinacochas');
        asignar('publicado', publicacion.publicado_legible || '');

        // Los postulantes autenticados ven "Postularme" directamente en las ofertas.
        const puedePostular = publicacion.tipo_publicacion === 'oferta'
            && document.body.dataset.role === 'postulante';

        const enlace = tarjeta.querySelector('[data-campo="url"]');
        if (enlace) {
            enlace.href = puedePostular ? publicacion.url + '#postular' : publicacion.url;
        }

        asignar('accion', puedePostular ? 'Postularme' : 'Ver detalles');

        const tituloEnlace = tarjeta.querySelector('[data-campo="titulo-enlace"]');
        if (tituloEnlace) {
            tituloEnlace.href = publicacion.url;
        }

        asignar('estado', publicacion.estado_label || '');

        const limiteContenedor = tarjeta.querySelector('[data-campo="limite-wrap"]');
        if (limiteContenedor) {
            if (publicacion.fecha_limite_legible) {
                asignar('limite', 'Hasta ' + publicacion.fecha_limite_legible);
            } else {
                limiteContenedor.hidden = true;
            }
        }

        const metaExtra = tarjeta.querySelector('[data-campo="tipo-trabajo"]');
        if (metaExtra) {
            if (publicacion.tipo_trabajo) {
                metaExtra.textContent = publicacion.tipo_trabajo;
            } else {
                metaExtra.hidden = true;
            }
        }

        const salario = tarjeta.querySelector('[data-campo="salario"]');
        if (salario) {
            if (publicacion.salario) {
                salario.textContent = publicacion.salario;
            } else {
                salario.hidden = true;
            }
        }

        return fragmento;
    };

    const marcarNueva = (tarjeta) => {
        tarjeta.classList.add('is-new');
        const etiqueta = tarjeta.querySelector('.opportunity-new');
        if (etiqueta) {
            etiqueta.hidden = false;
        }

        // La etiqueta NUEVO desaparece sola a los dos minutos, sin recargar.
        window.setTimeout(() => {
            tarjeta.classList.remove('is-new');
            if (etiqueta) {
                etiqueta.hidden = true;
            }
        }, 120000);
    };

    const insertarPublicacion = (publicacion) => {
        if (!publicacion?.key || clavesVistas.has(publicacion.key)) {
            return false;
        }

        clavesVistas.add(publicacion.key);
        const fragmento = construirTarjeta(publicacion);
        const tarjeta = fragmento.querySelector('.opportunity-card');
        marcarNueva(tarjeta);

        // La más reciente siempre entra en primera posición.
        grid.prepend(fragmento);
        aplicarVista();

        return true;
    };

    const actualizarPublicacion = (publicacion) => {
        if (!publicacion?.key) {
            return;
        }

        const existente = Array.from(grid.querySelectorAll('.opportunity-card'))
            .find((tarjeta) => tarjeta.dataset.key === publicacion.key);

        if (!existente) {
            insertarPublicacion(publicacion);

            return;
        }

        const fragmento = construirTarjeta(publicacion);
        const nueva = fragmento.querySelector('.opportunity-card');
        nueva.classList.add('opportunity-card--updated');
        existente.replaceWith(fragmento);
        aplicarVista();
    };

    const retirarPublicacion = (clave) => {
        const existente = Array.from(grid.querySelectorAll('.opportunity-card'))
            .find((tarjeta) => tarjeta.dataset.key === clave);

        if (existente) {
            existente.remove();
        }

        clavesVistas.delete(clave);
        aplicarVista();
    };

    const mostrarNotificacion = (publicacion) => {
        if (!notificaciones) {
            return;
        }

        const aviso = document.createElement('div');
        aviso.className = 'realtime-toast';
        aviso.setAttribute('role', 'status');

        const titulo = document.createElement('strong');
        titulo.textContent = '¡Nueva oportunidad disponible!';

        const detalle = document.createElement('span');
        detalle.textContent = publicacion.titulo;

        aviso.append(titulo, detalle);
        notificaciones.appendChild(aviso);

        // Como máximo tres avisos a la vez y sin repetir la misma publicación.
        while (notificaciones.children.length > 3) {
            notificaciones.firstElementChild.remove();
        }

        window.setTimeout(() => aviso.remove(), 6000);
    };

    // El indicador refleja siempre el estado REAL de la conexión:
    //   verde = conectado, amarillo = conectando/reconectando, rojo = sin conexión.
    // Nunca se muestra "En vivo" si el WebSocket no está conectado.
    const ESTADOS_CONEXION = {
        connected: { clase: 'conectado', texto: 'En vivo', aviso: null },
        connecting: { clase: 'reconectando', texto: 'Conectando…', aviso: null },
        initialized: { clase: 'reconectando', texto: 'Conectando…', aviso: null },
        reconnecting: {
            clase: 'reconectando',
            texto: 'Reconectando…',
            aviso: 'Se perdió la conexión en tiempo real. Reintentando…',
        },
        disconnected: {
            clase: 'reconectando',
            texto: 'Reconectando…',
            aviso: 'Se perdió la conexión en tiempo real. Reintentando…',
        },
        unavailable: {
            clase: 'desconectado',
            texto: 'Sin conexión',
            aviso: 'No se pudo conectar con el servidor en tiempo real.',
        },
        failed: {
            clase: 'desconectado',
            texto: 'Sin conexión',
            aviso: 'No se pudo conectar con el servidor en tiempo real.',
        },
    };

    const mostrarConexion = (estado) => {
        if (!indicador) {
            return;
        }

        const detalle = ESTADOS_CONEXION[estado] || ESTADOS_CONEXION.disconnected;

        indicador.dataset.estado = detalle.clase;
        indicador.setAttribute('aria-label', 'Tiempo real: ' + detalle.texto);

        if (textoIndicador) {
            textoIndicador.textContent = detalle.texto;
        }

        if (aviso) {
            if (detalle.aviso) {
                aviso.textContent = detalle.aviso;
                aviso.hidden = false;
            } else {
                aviso.hidden = true;
            }
        }
    };

    if (botonVerTodas) {
        botonVerTodas.addEventListener('click', () => {
            expandido = !expandido;
            aplicarVista();
        });
    }

    seccion.querySelectorAll('[data-filtro]').forEach((boton) => {
        boton.addEventListener('click', () => {
            filtroActivo = boton.dataset.filtro || 'todas';

            seccion.querySelectorAll('[data-filtro]').forEach((otro) => {
                const activo = otro === boton;
                otro.classList.toggle('is-active', activo);
                otro.setAttribute('aria-pressed', activo ? 'true' : 'false');
            });

            aplicarVista();
        });
    });

    aplicarVista();

    const configuracion = leerConfiguracionReverb();

    if (!configuracion.key) {
        console.error('Falta REVERB_APP_KEY: el tiempo real está deshabilitado.');
        mostrarConexion('failed');

        return;
    }

    // Sin websocket usamos el mismo hostname de la página. En otra computadora
    // de la red esto apunta a la IP LAN del servidor, nunca a su localhost.
    console.info('Tiempo real: conectando a', `${configuracion.scheme}://${configuracion.host}:${configuracion.port}`);

    let echo;
    try {
        echo = new Echo({
            broadcaster: 'reverb',
            key: configuracion.key,
            wsHost: configuracion.host,
            wsPort: configuracion.port,
            wssPort: configuracion.port,
            forceTLS: configuracion.scheme === 'https',
            enabledTransports: ['ws', 'wss'],
            disableStats: true,
            // Pusher-js reintenta automáticamente con espera progresiva.
            activityTimeout: 30000,
            pongTimeout: 15000,
        });
    } catch (error) {
        console.error('No se pudo inicializar Laravel Echo:', error);
        mostrarConexion('failed');

        return;
    }

    const conexion = echo.connector?.pusher?.connection;

    if (conexion) {
        conexion.bind('state_change', (estados) => mostrarConexion(estados.current));
        mostrarConexion(conexion.state);
    } else if (typeof echo.connector?.onConnectionChange === 'function') {
        echo.connector.onConnectionChange(mostrarConexion);
        mostrarConexion(echo.connector.connectionStatus());
    }

    // Al volver del modo suspensión o cambiar de red, se fuerza un intento
    // inmediato en lugar de esperar la siguiente reconexión programada.
    window.addEventListener('online', () => {
        if (conexion && conexion.state !== 'connected') {
            conexion.connect();
        }
    });

    echo.channel('publicaciones')
        .listen('.publicacion.publicada', (evento) => {
            const publicacion = evento?.publicacion;
            const agregada = insertarPublicacion(publicacion);

            if (!agregada) {
                return;
            }

            // Si el visitante filtró otra categoría, se actualiza la lista sin
            // interrumpir su navegación y sin mostrar el aviso de esa tarjeta.
            if (filtroActivo === 'todas' || publicacion.categoria === filtroActivo) {
                mostrarNotificacion(publicacion);
            }
        })
        .listen('.publicacion.actualizada', (evento) => {
            actualizarPublicacion(evento?.publicacion);
        })
        .listen('.publicacion.retirada', (evento) => {
            if (evento?.key) {
                retirarPublicacion(evento.key);
            }
        });

    window.Echo = echo;
}

/**
 * Lee la configuración del WebSocket desde las etiquetas <meta> que renderiza
 * Laravel en cada petición. Así un cambio de IP LAN o de puerto no exige
 * recompilar Vite: basta con recargar la página.
 */
function leerConfiguracionReverb() {
    const meta = (nombre) =>
        document.querySelector(`meta[name="${nombre}"]`)?.content?.trim() || '';

    const esHostLocal = (host) =>
        ['localhost', '127.0.0.1', '::1', '0.0.0.0'].includes(host.toLowerCase());

    const hostPagina = window.location.hostname || 'localhost';
    const hostConfigurado = meta('emplea-reverb-host');

    // Un host fijo distinto de localhost sirve tal cual. Un "localhost"
    // incrustado no: en otra computadora apuntaría a esa computadora y no al
    // servidor. En ese caso se usa el hostname real de la página.
    const host = hostConfigurado && !(esHostLocal(hostConfigurado) && !esHostLocal(hostPagina))
        ? hostConfigurado
        : hostPagina;

    const clave = meta('emplea-reverb-key') || import.meta.env.VITE_REVERB_APP_KEY || '';
    const puerto = Number(meta('emplea-reverb-port') || import.meta.env.VITE_REVERB_PORT || 8080);
    const esquemaConfigurado = meta('emplea-reverb-scheme').toLowerCase();
    const esquema = esquemaConfigurado
        || (window.location.protocol === 'https:' ? 'https' : 'http');

    return {
        key: clave,
        host,
        port: Number.isFinite(puerto) && puerto > 0 ? puerto : 8080,
        scheme: esquema,
    };
}

function iconoPorCategoria(categoria) {
    const iconos = {
        empleo: 'bi-briefcase',
        beca: 'bi-mortarboard',
        convocatoria: 'bi-megaphone',
        examen: 'bi-clipboard-check',
        practica: 'bi-person-workspace',
        capacitacion: 'bi-easel',
        curso: 'bi-journal-bookmark',
        charla: 'bi-chat-square-text',
        evento: 'bi-calendar-event',
        otra: 'bi-stars',
    };

    return iconos[categoria] || 'bi-stars';
}
