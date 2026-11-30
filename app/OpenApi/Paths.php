<?php

namespace App\OpenApi;

use OpenApi\Attributes as OA;

/**
 * Documentación OpenAPI de las rutas reales de routes/api.php.
 *
 * Cada operación corresponde a una ruta existente; aquí no se declara ninguna
 * ruta nueva. Los endpoints protegidos usan el esquema de seguridad
 * "sanctum" (Authorization: Bearer <token>).
 */
class Paths
{
    /*
    |--------------------------------------------------------------------------
    | Consultas públicas
    |--------------------------------------------------------------------------
    */

    #[OA\Get(
        path: '/api/publicaciones',
        tags: ['Público'],
        summary: 'Listar publicaciones de la portada',
        description: 'Devuelve ofertas aprobadas y oportunidades publicadas en un formato público unificado (sin datos de contacto).',
        operationId: 'publicacionesIndex',
        parameters: [
            new OA\Parameter(name: 'tipo_publicacion', in: 'query', description: 'Limita el resultado a ofertas u oportunidades.', required: false, schema: new OA\Schema(type: 'string', enum: ['oferta', 'oportunidad'])),
            new OA\Parameter(name: 'categoria', in: 'query', description: 'Categoría exacta: empleo, beca, convocatoria, examen, practica, capacitacion, curso, charla, evento u otra.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'q', in: 'query', description: 'Búsqueda por título, descripción, institución o lugar.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'page', in: 'query', description: 'Número de página.', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, default: 1)),
            new OA\Parameter(name: 'per_page', in: 'query', description: 'Elementos por página (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 10)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Listado paginado de publicaciones.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Publicacion')),
                                new OA\Property(property: 'meta', ref: '#/components/schemas/PaginationMeta'),
                            ],
                            type: 'object'
                        ),
                    ],
                    example: [
                        'success' => true,
                        'message' => 'Publicaciones obtenidas correctamente.',
                        'data' => [
                            [
                                'key' => 'oferta:12',
                                'tipo_publicacion' => 'oferta',
                                'id' => 12,
                                'categoria' => 'empleo',
                                'categoria_label' => 'Empleo',
                                'titulo' => 'Asistente administrativo',
                                'descripcion' => 'Atención al cliente y gestión de documentos.',
                                'institucion' => 'Textiles Andinos SAC',
                                'lugar' => 'Lima',
                                'salario' => 'S/ 1,500.00',
                                'publicado_en' => '2026-11-24T10:30:00+00:00',
                                'estado' => 'aprobado',
                                'url' => 'http://localhost/ofertas/12',
                                'orden' => 1763980200,
                            ],
                        ],
                        'meta' => ['current_page' => 1, 'per_page' => 10, 'last_page' => 1, 'total' => 1, 'from' => 1, 'to' => 1],
                    ]
                )
            ),
        ]
    )]
    public function publicacionesIndex(): void
    {
    }

    #[OA\Get(
        path: '/api/publicaciones/{tipo}/{id}',
        tags: ['Público'],
        summary: 'Ver el detalle de una publicación',
        description: 'Detalle público de una oferta aprobada o de una oportunidad publicada. Las publicaciones pendientes sólo son visibles para su dueño o un administrador autenticado.',
        operationId: 'publicacionesShow',
        parameters: [
            new OA\Parameter(name: 'tipo', in: 'path', description: 'Tipo de publicación.', required: true, schema: new OA\Schema(type: 'string', enum: ['oferta', 'oportunidad'])),
            new OA\Parameter(name: 'id', in: 'path', description: 'Identificador de la oferta u oportunidad.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Publicación encontrada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Publicacion')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 404, description: 'La publicación no existe o no está disponible.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function publicacionesShow(): void
    {
    }

    #[OA\Get(
        path: '/api/ofertas/recientes',
        tags: ['Ofertas'],
        summary: 'Últimas ofertas aprobadas',
        description: 'Devuelve las ofertas aprobadas más recientes, sin paginación.',
        operationId: 'ofertasRecientes',
        parameters: [
            new OA\Parameter(name: 'limite', in: 'query', description: 'Cantidad de ofertas (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 10)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Ofertas recientes.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Oferta'))], type: 'object'),
                    ]
                )
            ),
        ]
    )]
    public function ofertasRecientes(): void
    {
    }

    #[OA\Get(
        path: '/api/ofertas',
        tags: ['Ofertas'],
        summary: 'Listar ofertas de empleo',
        description: 'Listado paginado de ofertas aprobadas con filtros de búsqueda, ubicación, categoría y orden.',
        operationId: 'ofertasIndex',
        parameters: [
            new OA\Parameter(name: 'q', in: 'query', description: 'Búsqueda por título, lugar o tipo de trabajo.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'titulo', in: 'query', description: 'Filtro parcial por título.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'ubicacion', in: 'query', description: 'Filtro parcial por lugar.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'categoria', in: 'query', description: 'Categoría exacta del empleo (se guarda en tipo_trabajo).', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'tipo_trabajo', in: 'query', description: 'Alias de categoria.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'recientes', in: 'query', description: 'Sólo ofertas de los últimos 30 días.', required: false, schema: new OA\Schema(type: 'boolean')),
            new OA\Parameter(name: 'orden', in: 'query', description: 'Orden del listado.', required: false, schema: new OA\Schema(type: 'string', enum: ['recientes', 'antiguos', 'salario', 'salario_asc'], default: 'recientes')),
            new OA\Parameter(name: 'page', in: 'query', description: 'Número de página.', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, default: 1)),
            new OA\Parameter(name: 'per_page', in: 'query', description: 'Elementos por página (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 9)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Listado paginado de ofertas aprobadas.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Oferta')),
                                new OA\Property(property: 'meta', ref: '#/components/schemas/PaginationMeta'),
                            ],
                            type: 'object'
                        ),
                    ]
                )
            ),
        ]
    )]
    public function ofertasIndex(): void
    {
    }

    #[OA\Get(
        path: '/api/ofertas/{oferta}',
        tags: ['Ofertas'],
        summary: 'Ver una oferta',
        description: 'Las ofertas aprobadas son públicas; las pendientes o rechazadas sólo las ve su dueño o un administrador con token.',
        operationId: 'ofertasShow',
        parameters: [
            new OA\Parameter(name: 'oferta', in: 'path', description: 'Identificador de la oferta.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oferta encontrada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oferta')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 404, description: 'La oferta no existe o no está publicada.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function ofertasShow(): void
    {
    }

    #[OA\Get(
        path: '/api/empleos/recientes',
        tags: ['Ofertas'],
        summary: 'Últimos empleos (alias de /api/ofertas/recientes)',
        operationId: 'empleosRecientes',
        parameters: [
            new OA\Parameter(name: 'limite', in: 'query', description: 'Cantidad de empleos (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 10)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Empleos recientes.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Oferta'))], type: 'object'),
                    ]
                )
            ),
        ]
    )]
    public function empleosRecientes(): void
    {
    }

    #[OA\Get(
        path: '/api/empleos',
        tags: ['Ofertas'],
        summary: 'Listar empleos (alias de /api/ofertas)',
        operationId: 'empleosIndex',
        parameters: [
            new OA\Parameter(name: 'q', in: 'query', description: 'Búsqueda por título, lugar o tipo de trabajo.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'ubicacion', in: 'query', description: 'Filtro parcial por lugar.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'categoria', in: 'query', description: 'Categoría exacta del empleo.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'recientes', in: 'query', description: 'Sólo empleos de los últimos 30 días.', required: false, schema: new OA\Schema(type: 'boolean')),
            new OA\Parameter(name: 'orden', in: 'query', description: 'Orden del listado.', required: false, schema: new OA\Schema(type: 'string', enum: ['recientes', 'antiguos', 'salario', 'salario_asc'], default: 'recientes')),
            new OA\Parameter(name: 'page', in: 'query', description: 'Número de página.', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, default: 1)),
            new OA\Parameter(name: 'per_page', in: 'query', description: 'Elementos por página (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 9)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Listado paginado de empleos.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Oferta')),
                                new OA\Property(property: 'meta', ref: '#/components/schemas/PaginationMeta'),
                            ],
                            type: 'object'
                        ),
                    ]
                )
            ),
        ]
    )]
    public function empleosIndex(): void
    {
    }

    #[OA\Get(
        path: '/api/empleos/{oferta}',
        tags: ['Ofertas'],
        summary: 'Ver un empleo (alias de /api/ofertas/{oferta})',
        operationId: 'empleosShow',
        parameters: [
            new OA\Parameter(name: 'oferta', in: 'path', description: 'Identificador de la oferta.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Empleo encontrado.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oferta')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 404, description: 'El empleo no existe o no está publicado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function empleosShow(): void
    {
    }

    #[OA\Get(
        path: '/api/oportunidades/recientes',
        tags: ['Oportunidades'],
        summary: 'Últimas oportunidades publicadas',
        operationId: 'oportunidadesRecientes',
        parameters: [
            new OA\Parameter(name: 'limite', in: 'query', description: 'Cantidad de oportunidades (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 10)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oportunidades recientes.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Oportunidad'))], type: 'object'),
                    ]
                )
            ),
        ]
    )]
    public function oportunidadesRecientes(): void
    {
    }

    #[OA\Get(
        path: '/api/oportunidades',
        tags: ['Oportunidades'],
        summary: 'Listar oportunidades',
        description: 'Becas, convocatorias, exámenes, prácticas, cursos, charlas y eventos publicados.',
        operationId: 'oportunidadesIndex',
        parameters: [
            new OA\Parameter(name: 'q', in: 'query', description: 'Búsqueda por título, institución o lugar.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'tipo', in: 'query', description: 'Tipo exacto de oportunidad.', required: false, schema: new OA\Schema(type: 'string', enum: ['beca', 'charla', 'capacitacion', 'curso', 'evento', 'otra', 'convocatoria', 'examen', 'practica'])),
            new OA\Parameter(name: 'categoria', in: 'query', description: 'Alias de tipo.', required: false, schema: new OA\Schema(type: 'string')),
            new OA\Parameter(name: 'recientes', in: 'query', description: 'Sólo oportunidades de los últimos 30 días.', required: false, schema: new OA\Schema(type: 'boolean')),
            new OA\Parameter(name: 'orden', in: 'query', description: 'Orden del listado.', required: false, schema: new OA\Schema(type: 'string', enum: ['recientes', 'antiguos', 'fecha', 'fecha_desc'], default: 'recientes')),
            new OA\Parameter(name: 'page', in: 'query', description: 'Número de página.', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, default: 1)),
            new OA\Parameter(name: 'per_page', in: 'query', description: 'Elementos por página (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 9)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Listado paginado de oportunidades publicadas.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Oportunidad')),
                                new OA\Property(property: 'meta', ref: '#/components/schemas/PaginationMeta'),
                            ],
                            type: 'object'
                        ),
                    ]
                )
            ),
        ]
    )]
    public function oportunidadesIndex(): void
    {
    }

    #[OA\Get(
        path: '/api/oportunidades/{oportunidad}',
        tags: ['Oportunidades'],
        summary: 'Ver una oportunidad',
        description: 'Los borradores sólo son visibles para un administrador autenticado.',
        operationId: 'oportunidadesShow',
        parameters: [
            new OA\Parameter(name: 'oportunidad', in: 'path', description: 'Identificador de la oportunidad.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oportunidad encontrada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oportunidad')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 404, description: 'La oportunidad no existe o no está publicada.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function oportunidadesShow(): void
    {
    }

    /*
    |--------------------------------------------------------------------------
    | Autenticación
    |--------------------------------------------------------------------------
    */

    #[OA\Post(
        path: '/api/auth/register',
        tags: ['Autenticación'],
        summary: 'Registrar un empleador o postulante',
        description: "Crea la cuenta y devuelve un token de Sanctum listo para usar. El rol administrador no puede crearse por API. La respuesta 201 incluye el usuario y el token.",
        operationId: 'authRegister',
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(ref: '#/components/schemas/RegisterInput')
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'Cuenta creada correctamente.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/AuthData')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(
                response: 422,
                description: 'Error de validación (correo duplicado, contraseña débil, rol no permitido, etc.).',
                content: new OA\JsonContent(
                    ref: '#/components/schemas/ErrorResponse',
                    example: [
                        'success' => false,
                        'message' => 'Ya existe una cuenta registrada con ese correo electrónico.',
                        'errors' => ['email' => ['Ya existe una cuenta registrada con ese correo electrónico.']],
                    ]
                )
            ),
        ]
    )]
    public function authRegister(): void
    {
    }

    #[OA\Post(
        path: '/api/auth/login',
        tags: ['Autenticación'],
        summary: 'Iniciar sesión y obtener un token Bearer',
        description: 'Verifica el correo y la contraseña y devuelve un token personal de Sanctum. Envía ese valor en la cabecera Authorization de las rutas protegidas.',
        operationId: 'authLogin',
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(ref: '#/components/schemas/LoginInput')
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Sesión iniciada correctamente.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/AuthData')], type: 'object'),
                    ],
                    example: [
                        'success' => true,
                        'message' => 'Sesión iniciada correctamente.',
                        'data' => [
                            'user' => ['id' => 7, 'name' => 'María Torres', 'email' => 'maria@example.com', 'role' => 'postulante'],
                            'token' => '12|Xy9kPq3sT5vW7zA1bC2dE3fG4hI5jK6lM7nO8pQ9',
                            'token_type' => 'Bearer',
                        ],
                    ]
                )
            ),
            new OA\Response(
                response: 401,
                description: 'Credenciales incorrectas.',
                content: new OA\JsonContent(
                    ref: '#/components/schemas/ErrorResponse',
                    example: ['success' => false, 'message' => 'Las credenciales no coinciden con nuestros registros.']
                )
            ),
            new OA\Response(response: 422, description: 'Faltan campos obligatorios o el formato es inválido.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function authLogin(): void
    {
    }

    #[OA\Get(
        path: '/api/auth/me',
        tags: ['Autenticación'],
        summary: 'Perfil del usuario autenticado',
        operationId: 'authMe',
        security: [['sanctum' => []]],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Perfil obtenido correctamente.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/User')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'Token ausente o inválido.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function authMe(): void
    {
    }

    #[OA\Post(
        path: '/api/auth/logout',
        tags: ['Autenticación'],
        summary: 'Cerrar sesión y revocar el token actual',
        description: 'Revoca únicamente el token utilizado en esta petición.',
        operationId: 'authLogout',
        security: [['sanctum' => []]],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Sesión cerrada correctamente.',
                content: new OA\JsonContent(
                    ref: '#/components/schemas/ApiSuccess',
                    example: ['success' => true, 'message' => 'Sesión cerrada correctamente.']
                )
            ),
            new OA\Response(response: 401, description: 'Token ausente o inválido.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function authLogout(): void
    {
    }

    #[OA\Get(
        path: '/api/user',
        tags: ['Autenticación'],
        summary: 'Usuario autenticado (compatibilidad con Sanctum)',
        operationId: 'authUser',
        security: [['sanctum' => []]],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Usuario autenticado.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/User')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'Token ausente o inválido.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function authUser(): void
    {
    }

    /*
    |--------------------------------------------------------------------------
    | Publicaciones (crear, actualizar, eliminar)
    |--------------------------------------------------------------------------
    */

    #[OA\Post(
        path: '/api/publicaciones',
        tags: ['Publicaciones'],
        summary: 'Crear una oferta o una oportunidad',
        description: "Si tipo_publicacion=oferta (por defecto) se exige rol empleador y correo verificado; la oferta queda pendiente de aprobación. Si tipo_publicacion=oportunidad se exige rol administrador. Puede enviarse JSON o multipart/form-data cuando se adjunta imagen.",
        operationId: 'publicacionesStore',
        security: [['sanctum' => []]],
        requestBody: new OA\RequestBody(
            required: true,
            description: 'Campos de OfertaInput cuando tipo_publicacion=oferta; campos de OportunidadInput cuando tipo_publicacion=oportunidad.',
            content: new OA\JsonContent(
                required: ['titulo', 'descripcion'],
                properties: [
                    new OA\Property(property: 'tipo_publicacion', type: 'string', enum: ['oferta', 'oportunidad'], default: 'oferta', example: 'oferta'),
                    new OA\Property(property: 'titulo', type: 'string', maxLength: 150, example: 'Asistente administrativo'),
                    new OA\Property(property: 'descripcion', type: 'string', maxLength: 5000, example: 'Atención al cliente y gestión de documentos.'),
                    new OA\Property(property: 'requisitos', type: 'string', maxLength: 5000, description: 'Obligatorio en ofertas.', example: 'Estudios técnicos, manejo de Excel.'),
                    new OA\Property(property: 'lugar', type: 'string', maxLength: 150, description: 'Obligatorio en ofertas.', example: 'Lima'),
                    new OA\Property(property: 'tipo_trabajo', type: 'string', maxLength: 100, description: 'Obligatorio en ofertas.', example: 'tiempo_completo'),
                    new OA\Property(property: 'salario', type: 'number', format: 'float', nullable: true, minimum: 0, example: 1500),
                    new OA\Property(property: 'fecha_limite', type: 'string', format: 'date', description: 'Obligatorio en ofertas; debe ser hoy o una fecha futura.', example: '2026-12-31'),
                    new OA\Property(property: 'tipo', type: 'string', enum: ['beca', 'charla', 'capacitacion', 'curso', 'evento', 'otra', 'convocatoria', 'examen', 'practica'], description: 'Obligatorio en oportunidades.', example: 'beca'),
                    new OA\Property(property: 'institucion', type: 'string', nullable: true, maxLength: 150),
                    new OA\Property(property: 'fecha', type: 'string', format: 'date', nullable: true),
                    new OA\Property(property: 'enlace', type: 'string', format: 'uri', nullable: true, maxLength: 255),
                    new OA\Property(property: 'estado', type: 'string', enum: ['publicado', 'borrador'], nullable: true),
                    new OA\Property(property: 'imagen', type: 'string', format: 'binary', nullable: true),
                ],
                type: 'object'
            )
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'Publicación creada (oferta pendiente u oportunidad publicada).',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', oneOf: [
                                    new OA\Schema(ref: '#/components/schemas/Oferta'),
                                    new OA\Schema(ref: '#/components/schemas/Oportunidad'),
                                ]),
                            ],
                            type: 'object'
                        ),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'El rol no permite publicar ese tipo o el correo no está verificado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Datos inválidos.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function publicacionesStore(): void
    {
    }

    #[OA\Put(
        path: '/api/publicaciones/{tipo}/{id}',
        tags: ['Publicaciones'],
        summary: 'Actualizar una publicación con PUT',
        description: 'El empleador sólo puede modificar sus propias ofertas (vuelven a estado pendiente); el administrador gestiona ofertas y oportunidades.',
        operationId: 'publicacionesUpdatePut',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'tipo', in: 'path', description: 'Tipo de publicación.', required: true, schema: new OA\Schema(type: 'string', enum: ['oferta', 'oportunidad'])),
            new OA\Parameter(name: 'id', in: 'path', description: 'Identificador de la publicación.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['titulo', 'descripcion'],
                properties: [
                    new OA\Property(property: 'titulo', type: 'string', maxLength: 150),
                    new OA\Property(property: 'descripcion', type: 'string', maxLength: 5000),
                    new OA\Property(property: 'requisitos', type: 'string', maxLength: 5000),
                    new OA\Property(property: 'lugar', type: 'string', maxLength: 150),
                    new OA\Property(property: 'tipo_trabajo', type: 'string', maxLength: 100),
                    new OA\Property(property: 'salario', type: 'number', format: 'float', nullable: true, minimum: 0),
                    new OA\Property(property: 'fecha_limite', type: 'string', format: 'date'),
                    new OA\Property(property: 'tipo', type: 'string', enum: ['beca', 'charla', 'capacitacion', 'curso', 'evento', 'otra', 'convocatoria', 'examen', 'practica']),
                    new OA\Property(property: 'institucion', type: 'string', nullable: true, maxLength: 150),
                    new OA\Property(property: 'fecha', type: 'string', format: 'date', nullable: true),
                    new OA\Property(property: 'enlace', type: 'string', format: 'uri', nullable: true, maxLength: 255),
                    new OA\Property(property: 'estado', type: 'string', enum: ['publicado', 'borrador'], nullable: true),
                    new OA\Property(property: 'imagen', type: 'string', format: 'binary', nullable: true),
                ],
                type: 'object'
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Publicación actualizada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', oneOf: [
                                    new OA\Schema(ref: '#/components/schemas/Oferta'),
                                    new OA\Schema(ref: '#/components/schemas/Oportunidad'),
                                ]),
                            ],
                            type: 'object'
                        ),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No tienes permiso sobre esta publicación.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La publicación no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Datos inválidos.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    #[OA\Patch(
        path: '/api/publicaciones/{tipo}/{id}',
        tags: ['Publicaciones'],
        summary: 'Actualizar una publicación con PATCH',
        description: 'Mismo comportamiento que PUT: se validan y envían los campos de la publicación.',
        operationId: 'publicacionesUpdatePatch',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'tipo', in: 'path', description: 'Tipo de publicación.', required: true, schema: new OA\Schema(type: 'string', enum: ['oferta', 'oportunidad'])),
            new OA\Parameter(name: 'id', in: 'path', description: 'Identificador de la publicación.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['titulo', 'descripcion'],
                properties: [
                    new OA\Property(property: 'titulo', type: 'string', maxLength: 150),
                    new OA\Property(property: 'descripcion', type: 'string', maxLength: 5000),
                    new OA\Property(property: 'requisitos', type: 'string', maxLength: 5000),
                    new OA\Property(property: 'lugar', type: 'string', maxLength: 150),
                    new OA\Property(property: 'tipo_trabajo', type: 'string', maxLength: 100),
                    new OA\Property(property: 'salario', type: 'number', format: 'float', nullable: true, minimum: 0),
                    new OA\Property(property: 'fecha_limite', type: 'string', format: 'date'),
                    new OA\Property(property: 'tipo', type: 'string', enum: ['beca', 'charla', 'capacitacion', 'curso', 'evento', 'otra', 'convocatoria', 'examen', 'practica']),
                    new OA\Property(property: 'institucion', type: 'string', nullable: true, maxLength: 150),
                    new OA\Property(property: 'fecha', type: 'string', format: 'date', nullable: true),
                    new OA\Property(property: 'enlace', type: 'string', format: 'uri', nullable: true, maxLength: 255),
                    new OA\Property(property: 'estado', type: 'string', enum: ['publicado', 'borrador'], nullable: true),
                    new OA\Property(property: 'imagen', type: 'string', format: 'binary', nullable: true),
                ],
                type: 'object'
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Publicación actualizada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', oneOf: [
                                    new OA\Schema(ref: '#/components/schemas/Oferta'),
                                    new OA\Schema(ref: '#/components/schemas/Oportunidad'),
                                ]),
                            ],
                            type: 'object'
                        ),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No tienes permiso sobre esta publicación.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La publicación no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Datos inválidos.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function publicacionesUpdate(): void
    {
    }

    #[OA\Delete(
        path: '/api/publicaciones/{tipo}/{id}',
        tags: ['Publicaciones'],
        summary: 'Eliminar una publicación',
        operationId: 'publicacionesDestroy',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'tipo', in: 'path', description: 'Tipo de publicación.', required: true, schema: new OA\Schema(type: 'string', enum: ['oferta', 'oportunidad'])),
            new OA\Parameter(name: 'id', in: 'path', description: 'Identificador de la publicación.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Publicación eliminada correctamente.',
                content: new OA\JsonContent(
                    ref: '#/components/schemas/ApiSuccess',
                    example: ['success' => true, 'message' => 'Oferta eliminada correctamente.']
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No tienes permiso sobre esta publicación.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La publicación no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function publicacionesDestroy(): void
    {
    }

    /*
    |--------------------------------------------------------------------------
    | Ofertas: publicación y gestión
    |--------------------------------------------------------------------------
    */

    #[OA\Post(
        path: '/api/ofertas',
        tags: ['Ofertas'],
        summary: 'Publicar una oferta (empleador con correo verificado)',
        description: 'Crea la oferta en estado pendiente; quedará visible cuando el administrador la apruebe. Acepta JSON o multipart/form-data si se adjunta imagen.',
        operationId: 'ofertasStore',
        security: [['sanctum' => []]],
        requestBody: new OA\RequestBody(
            required: true,
            content: [
                new OA\MediaType(mediaType: 'application/json', schema: new OA\Schema(ref: '#/components/schemas/OfertaInput')),
                new OA\MediaType(mediaType: 'multipart/form-data', schema: new OA\Schema(ref: '#/components/schemas/OfertaInput')),
            ]
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'Oferta registrada y pendiente de aprobación.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oferta')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'Sólo empleadores con correo verificado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(
                response: 422,
                description: 'Error de validación.',
                content: new OA\JsonContent(
                    ref: '#/components/schemas/ErrorResponse',
                    example: [
                        'success' => false,
                        'message' => 'The given data was invalid.',
                        'errors' => ['fecha_limite' => ['La fecha límite debe ser hoy o una fecha futura.']],
                    ]
                )
            ),
        ]
    )]
    public function ofertasStore(): void
    {
    }

    #[OA\Put(
        path: '/api/ofertas/{oferta}',
        tags: ['Ofertas'],
        summary: 'Actualizar una oferta con PUT',
        description: 'Sólo el dueño de la oferta o un administrador. Si la edita el empleador, vuelve a estado pendiente.',
        operationId: 'ofertasUpdatePut',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oferta', in: 'path', description: 'Identificador de la oferta.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: [
                new OA\MediaType(mediaType: 'application/json', schema: new OA\Schema(ref: '#/components/schemas/OfertaInput')),
                new OA\MediaType(mediaType: 'multipart/form-data', schema: new OA\Schema(ref: '#/components/schemas/OfertaInput')),
            ]
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oferta actualizada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oferta')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No puedes gestionar ofertas de otro empleador.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La oferta no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Datos inválidos.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    #[OA\Patch(
        path: '/api/ofertas/{oferta}',
        tags: ['Ofertas'],
        summary: 'Actualizar una oferta con PATCH',
        description: 'Mismo comportamiento que PUT.',
        operationId: 'ofertasUpdatePatch',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oferta', in: 'path', description: 'Identificador de la oferta.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: [
                new OA\MediaType(mediaType: 'application/json', schema: new OA\Schema(ref: '#/components/schemas/OfertaInput')),
                new OA\MediaType(mediaType: 'multipart/form-data', schema: new OA\Schema(ref: '#/components/schemas/OfertaInput')),
            ]
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oferta actualizada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oferta')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No puedes gestionar ofertas de otro empleador.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La oferta no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Datos inválidos.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function ofertasUpdate(): void
    {
    }

    #[OA\Delete(
        path: '/api/ofertas/{oferta}',
        tags: ['Ofertas'],
        summary: 'Eliminar una oferta',
        description: 'Sólo el dueño de la oferta o un administrador.',
        operationId: 'ofertasDestroy',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oferta', in: 'path', description: 'Identificador de la oferta.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oferta eliminada correctamente.',
                content: new OA\JsonContent(
                    ref: '#/components/schemas/ApiSuccess',
                    example: ['success' => true, 'message' => 'Oferta eliminada correctamente.']
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No puedes gestionar ofertas de otro empleador.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La oferta no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function ofertasDestroy(): void
    {
    }

    /*
    |--------------------------------------------------------------------------
    | Postulaciones
    |--------------------------------------------------------------------------
    */

    #[OA\Get(
        path: '/api/postulaciones',
        tags: ['Postulaciones'],
        summary: 'Listar postulaciones según el rol',
        description: 'El postulante ve sólo sus postulaciones; el empleador las de sus propias ofertas; el administrador las ve todas.',
        operationId: 'postulacionesIndex',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'per_page', in: 'query', description: 'Elementos por página (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 10)),
            new OA\Parameter(name: 'page', in: 'query', description: 'Número de página.', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, default: 1)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Listado paginado de postulaciones.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Postulacion')),
                                new OA\Property(property: 'meta', ref: '#/components/schemas/PaginationMeta'),
                            ],
                            type: 'object'
                        ),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function postulacionesIndex(): void
    {
    }

    #[OA\Get(
        path: '/api/postulaciones/{postulacion}',
        tags: ['Postulaciones'],
        summary: 'Ver una postulación',
        description: 'Accesible para el autor de la postulación, el dueño de la oferta y el administrador.',
        operationId: 'postulacionesShow',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'postulacion', in: 'path', description: 'Identificador de la postulación.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Postulación encontrada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Postulacion')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No tienes permiso para consultar esta postulación.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La postulación no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function postulacionesShow(): void
    {
    }

    #[OA\Post(
        path: '/api/ofertas/{oferta}/postulaciones',
        tags: ['Postulaciones'],
        summary: 'Postularse a una oferta (postulante con correo verificado)',
        description: 'Sólo se puede postular a ofertas aprobadas y no se permiten postulaciones duplicadas. La postulación inicia en estado pendiente.',
        operationId: 'ofertasPostular',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oferta', in: 'path', description: 'Identificador de la oferta.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: false,
            content: new OA\JsonContent(ref: '#/components/schemas/PostulacionInput')
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'Postulación enviada correctamente.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Postulacion')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'Sólo postulantes con correo verificado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(
                response: 422,
                description: 'La oferta no está aprobada, ya existe una postulación tuya o el mensaje es inválido.',
                content: new OA\JsonContent(
                    ref: '#/components/schemas/ErrorResponse',
                    example: [
                        'success' => false,
                        'message' => 'Ya te postulaste a esta oferta. No se permiten postulaciones duplicadas.',
                        'errors' => ['oferta_id' => ['Ya existe una postulación tuya para esta oferta.']],
                    ]
                )
            ),
        ]
    )]
    public function ofertasPostular(): void
    {
    }

    #[OA\Get(
        path: '/api/ofertas/{oferta}/postulantes',
        tags: ['Postulaciones'],
        summary: 'Listar los postulantes de una oferta',
        description: 'Accesible para el empleador dueño de la oferta y para el administrador.',
        operationId: 'ofertasPostulantes',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oferta', in: 'path', description: 'Identificador de la oferta.', required: true, schema: new OA\Schema(type: 'integer')),
            new OA\Parameter(name: 'per_page', in: 'query', description: 'Elementos por página (máximo 50).', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, maximum: 50, default: 15)),
            new OA\Parameter(name: 'page', in: 'query', description: 'Número de página.', required: false, schema: new OA\Schema(type: 'integer', minimum: 1, default: 1)),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Listado paginado de postulaciones de la oferta.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(
                            properties: [
                                new OA\Property(property: 'data', type: 'array', items: new OA\Items(ref: '#/components/schemas/Postulacion')),
                                new OA\Property(property: 'meta', ref: '#/components/schemas/PaginationMeta'),
                            ],
                            type: 'object'
                        ),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'El rol o el dueño de la oferta no permiten esta consulta.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La oferta no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function ofertasPostulantes(): void
    {
    }

    #[OA\Patch(
        path: '/api/postulaciones/{postulacion}/estado',
        tags: ['Postulaciones'],
        summary: 'Evaluar una postulación con PATCH',
        description: 'El empleador dueño de la oferta (o un administrador) cambia el estado de la candidatura.',
        operationId: 'postulacionesEstadoPatch',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'postulacion', in: 'path', description: 'Identificador de la postulación.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(ref: '#/components/schemas/EstadoPostulacionInput')
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Estado de la postulación actualizado.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Postulacion')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No puedes gestionar postulaciones de ofertas de otro empleador.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La postulación no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Estado no permitido.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    #[OA\Put(
        path: '/api/postulaciones/{postulacion}/estado',
        tags: ['Postulaciones'],
        summary: 'Evaluar una postulación con PUT',
        description: 'Mismo comportamiento que PATCH.',
        operationId: 'postulacionesEstadoPut',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'postulacion', in: 'path', description: 'Identificador de la postulación.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(ref: '#/components/schemas/EstadoPostulacionInput')
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Estado de la postulación actualizado.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Postulacion')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'No puedes gestionar postulaciones de ofertas de otro empleador.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La postulación no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Estado no permitido.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function postulacionesEstado(): void
    {
    }

    /*
    |--------------------------------------------------------------------------
    | Administración y oportunidades
    |--------------------------------------------------------------------------
    */

    #[OA\Patch(
        path: '/api/admin/ofertas/{oferta}/estado',
        tags: ['Administración'],
        summary: 'Aprobar o rechazar una oferta (sólo administrador)',
        operationId: 'adminOfertasEstado',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oferta', in: 'path', description: 'Identificador de la oferta.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(ref: '#/components/schemas/EstadoOfertaInput')
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Estado de la oferta actualizado.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oferta')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'Sólo el administrador puede moderar ofertas.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La oferta no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Estado no permitido.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function adminOfertasEstado(): void
    {
    }

    #[OA\Post(
        path: '/api/oportunidades',
        tags: ['Administración'],
        summary: 'Crear una oportunidad (sólo administrador)',
        operationId: 'oportunidadesStore',
        security: [['sanctum' => []]],
        requestBody: new OA\RequestBody(
            required: true,
            content: [
                new OA\MediaType(mediaType: 'application/json', schema: new OA\Schema(ref: '#/components/schemas/OportunidadInput')),
                new OA\MediaType(mediaType: 'multipart/form-data', schema: new OA\Schema(ref: '#/components/schemas/OportunidadInput')),
            ]
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'Oportunidad creada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oportunidad')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'Sólo el administrador puede crear oportunidades.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Datos inválidos.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function oportunidadesStore(): void
    {
    }

    #[OA\Put(
        path: '/api/oportunidades/{oportunidad}',
        tags: ['Administración'],
        summary: 'Actualizar una oportunidad con PUT (sólo administrador)',
        operationId: 'oportunidadesUpdatePut',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oportunidad', in: 'path', description: 'Identificador de la oportunidad.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: [
                new OA\MediaType(mediaType: 'application/json', schema: new OA\Schema(ref: '#/components/schemas/OportunidadInput')),
                new OA\MediaType(mediaType: 'multipart/form-data', schema: new OA\Schema(ref: '#/components/schemas/OportunidadInput')),
            ]
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oportunidad actualizada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oportunidad')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'Sólo el administrador puede modificar oportunidades.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La oportunidad no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Datos inválidos.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    #[OA\Patch(
        path: '/api/oportunidades/{oportunidad}',
        tags: ['Administración'],
        summary: 'Actualizar una oportunidad con PATCH (sólo administrador)',
        description: 'Mismo comportamiento que PUT.',
        operationId: 'oportunidadesUpdatePatch',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oportunidad', in: 'path', description: 'Identificador de la oportunidad.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        requestBody: new OA\RequestBody(
            required: true,
            content: [
                new OA\MediaType(mediaType: 'application/json', schema: new OA\Schema(ref: '#/components/schemas/OportunidadInput')),
                new OA\MediaType(mediaType: 'multipart/form-data', schema: new OA\Schema(ref: '#/components/schemas/OportunidadInput')),
            ]
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oportunidad actualizada.',
                content: new OA\JsonContent(
                    allOf: [
                        new OA\Schema(ref: '#/components/schemas/ApiSuccess'),
                        new OA\Schema(properties: [new OA\Property(property: 'data', ref: '#/components/schemas/Oportunidad')], type: 'object'),
                    ]
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'Sólo el administrador puede modificar oportunidades.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La oportunidad no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 422, description: 'Datos inválidos.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function oportunidadesUpdate(): void
    {
    }

    #[OA\Delete(
        path: '/api/oportunidades/{oportunidad}',
        tags: ['Administración'],
        summary: 'Eliminar una oportunidad (sólo administrador)',
        operationId: 'oportunidadesDestroy',
        security: [['sanctum' => []]],
        parameters: [
            new OA\Parameter(name: 'oportunidad', in: 'path', description: 'Identificador de la oportunidad.', required: true, schema: new OA\Schema(type: 'integer')),
        ],
        responses: [
            new OA\Response(
                response: 200,
                description: 'Oportunidad eliminada correctamente.',
                content: new OA\JsonContent(
                    ref: '#/components/schemas/ApiSuccess',
                    example: ['success' => true, 'message' => 'Oportunidad eliminada correctamente.']
                )
            ),
            new OA\Response(response: 401, description: 'No autenticado.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 403, description: 'Sólo el administrador puede eliminar oportunidades.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
            new OA\Response(response: 404, description: 'La oportunidad no existe.', content: new OA\JsonContent(ref: '#/components/schemas/ErrorResponse')),
        ]
    )]
    public function oportunidadesDestroy(): void
    {
    }
}
