<?php

namespace App\OpenApi;

use OpenApi\Attributes as OA;

/**
 * Información general de la API REST de Emplea Local.
 *
 * Este archivo (junto con Schemas.php y Paths.php) es la única fuente de la
 * documentación OpenAPI. No contiene lógica de negocio: sólo describe las
 * rutas y respuestas que ya existen en routes/api.php.
 *
 * Los esquemas de seguridad, servidores y etiquetas se declaran aquí.
 */
#[OA\Info(
    version: '1.0.0',
    title: 'Emplea Local API',
    description: <<<'TEXT'
API REST de Emplea Local: ofertas de empleo, oportunidades (becas, convocatorias,
exámenes, prácticas, cursos, charlas y eventos), autenticación con tokens de
Laravel Sanctum y postulaciones.

Formato uniforme de respuesta:

- Éxito: `{ "success": true, "message": "...", "data": ..., "meta": {...} }`
- Error: `{ "success": false, "message": "...", "errors": {...} }`

Las rutas públicas no requieren token. Las rutas protegidas reciben la cabecera
`Authorization: Bearer <token>`; el token se obtiene en `POST /api/auth/login`.
TEXT
)]
#[OA\Server(
    url: '/',
    description: 'Servidor actual (mismo host y puerto donde se abre Swagger UI)'
)]
#[OA\SecurityScheme(
    securityScheme: 'sanctum',
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'Sanctum',
    description: 'Token personal de Laravel Sanctum. Pega sólo el valor devuelto por /api/auth/login, sin la palabra "Bearer".'
)]
#[OA\Tag(name: 'Público', description: 'Consultas abiertas que no requieren autenticación.')]
#[OA\Tag(name: 'Autenticación', description: 'Registro, inicio de sesión y perfil con tokens de Sanctum.')]
#[OA\Tag(name: 'Ofertas', description: 'Empleos publicados por los empleadores (tabla ofertas).')]
#[OA\Tag(name: 'Oportunidades', description: 'Becas, convocatorias, exámenes, prácticas, cursos, charlas y eventos.')]
#[OA\Tag(name: 'Publicaciones', description: 'Vista unificada de ofertas y oportunidades para la portada.')]
#[OA\Tag(name: 'Postulaciones', description: 'Postulaciones de candidatos y su evaluación por el empleador.')]
#[OA\Tag(name: 'Administración', description: 'Moderación y gestión reservada al rol administrador.')]
class EmpleaLocalApi
{
    //
}
