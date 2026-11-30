<?php

namespace App\OpenApi;

use OpenApi\Attributes as OA;

/**
 * Esquemas reutilizables de la API de Emplea Local.
 *
 * Reflejan exactamente los campos devueltos por App\Http\Resources y las reglas
 * de validación de App\Http\Requests\Api.
 */
#[OA\Schema(
    schema: 'ApiSuccess',
    description: 'Formato uniforme de respuesta correcta de la API.',
    properties: [
        new OA\Property(property: 'success', type: 'boolean', example: true),
        new OA\Property(property: 'message', type: 'string', example: 'Operación realizada correctamente.'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'PaginationMeta',
    description: 'Metadatos de paginación incluidos en las respuestas de listado.',
    properties: [
        new OA\Property(property: 'current_page', type: 'integer', example: 1),
        new OA\Property(property: 'per_page', type: 'integer', example: 9),
        new OA\Property(property: 'last_page', type: 'integer', example: 3),
        new OA\Property(property: 'total', type: 'integer', example: 25),
        new OA\Property(property: 'from', type: 'integer', nullable: true, example: 1),
        new OA\Property(property: 'to', type: 'integer', nullable: true, example: 9),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'ErrorResponse',
    description: 'Formato uniforme de error de la API.',
    properties: [
        new OA\Property(property: 'success', type: 'boolean', example: false),
        new OA\Property(property: 'message', type: 'string', example: 'Los datos enviados no son válidos.'),
        new OA\Property(
            property: 'errors',
            type: 'object',
            additionalProperties: new OA\AdditionalProperties(
                type: 'array',
                items: new OA\Items(type: 'string')
            ),
            example: ['email' => ['El correo electrónico es obligatorio.']]
        ),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'User',
    description: 'Perfil del usuario autenticado. Nunca incluye contraseña ni tokens.',
    properties: [
        new OA\Property(property: 'id', type: 'integer', example: 7),
        new OA\Property(property: 'name', type: 'string', example: 'María Torres'),
        new OA\Property(property: 'email', type: 'string', format: 'email', example: 'maria@example.com'),
        new OA\Property(property: 'role', type: 'string', enum: ['admin', 'empleador', 'postulante'], example: 'postulante'),
        new OA\Property(property: 'role_label', type: 'string', example: 'Postulante'),
        new OA\Property(property: 'nombres', type: 'string', nullable: true, example: 'María'),
        new OA\Property(property: 'apellidos', type: 'string', nullable: true, example: 'Torres'),
        new OA\Property(property: 'telefono', type: 'string', nullable: true, example: '987654321'),
        new OA\Property(property: 'distrito', type: 'string', nullable: true, example: 'Lima'),
        new OA\Property(property: 'profesion', type: 'string', nullable: true, example: 'Contadora'),
        new OA\Property(property: 'experiencia', type: 'string', nullable: true, example: '2 años en atención al cliente'),
        new OA\Property(property: 'descripcion', type: 'string', nullable: true),
        new OA\Property(property: 'empresa', type: 'string', nullable: true, example: null),
        new OA\Property(property: 'email_verified', type: 'boolean', example: true),
        new OA\Property(property: 'email_verified_at', type: 'string', format: 'date-time', nullable: true),
        new OA\Property(property: 'created_at', type: 'string', format: 'date-time'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'EmpleadorResumen',
    description: 'Datos públicos mínimos del empleador (sin correo ni teléfono).',
    properties: [
        new OA\Property(property: 'id', type: 'integer', example: 3),
        new OA\Property(property: 'nombre', type: 'string', example: 'Carlos Ramírez'),
        new OA\Property(property: 'empresa', type: 'string', nullable: true, example: 'Textiles Andinos SAC'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'Oferta',
    description: 'Oferta de empleo según OfertaResource.',
    properties: [
        new OA\Property(property: 'id', type: 'integer', example: 12),
        new OA\Property(property: 'titulo', type: 'string', example: 'Asistente administrativo'),
        new OA\Property(property: 'descripcion', type: 'string', example: 'Atención al cliente y gestión de documentos.'),
        new OA\Property(property: 'requisitos', type: 'string', example: 'Estudios técnicos, manejo de Excel.'),
        new OA\Property(property: 'lugar', type: 'string', example: 'Lima'),
        new OA\Property(property: 'tipo_trabajo', type: 'string', example: 'tiempo_completo'),
        new OA\Property(property: 'salario', type: 'number', format: 'float', nullable: true, example: 1500.0),
        new OA\Property(property: 'fecha_limite', type: 'string', format: 'date', nullable: true, example: '2026-12-31'),
        new OA\Property(property: 'imagen', type: 'string', format: 'uri', nullable: true),
        new OA\Property(property: 'estado', type: 'string', enum: ['pendiente', 'aprobado', 'rechazado'], example: 'aprobado'),
        new OA\Property(property: 'estado_label', type: 'string', example: 'Aprobado'),
        new OA\Property(property: 'empleador', ref: '#/components/schemas/EmpleadorResumen'),
        new OA\Property(property: 'created_at', type: 'string', format: 'date-time'),
        new OA\Property(property: 'updated_at', type: 'string', format: 'date-time'),
        new OA\Property(property: 'url', type: 'string', format: 'uri', example: 'http://localhost/ofertas/12'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'Oportunidad',
    description: 'Beca, convocatoria, examen, práctica, curso, charla o evento.',
    properties: [
        new OA\Property(property: 'id', type: 'integer', example: 5),
        new OA\Property(property: 'titulo', type: 'string', example: 'Beca de estudios técnicos 2027'),
        new OA\Property(
            property: 'tipo',
            type: 'string',
            enum: ['beca', 'charla', 'capacitacion', 'curso', 'evento', 'otra', 'convocatoria', 'examen', 'practica'],
            example: 'beca'
        ),
        new OA\Property(property: 'tipo_label', type: 'string', example: 'Beca'),
        new OA\Property(property: 'descripcion', type: 'string', example: 'Cobertura completa de matrícula.'),
        new OA\Property(property: 'institucion', type: 'string', nullable: true, example: 'Instituto Tecnológico Lima'),
        new OA\Property(property: 'fecha', type: 'string', format: 'date', nullable: true, example: '2027-01-15'),
        new OA\Property(property: 'lugar', type: 'string', nullable: true, example: 'Lima'),
        new OA\Property(property: 'enlace', type: 'string', format: 'uri', nullable: true),
        new OA\Property(property: 'imagen', type: 'string', format: 'uri', nullable: true),
        new OA\Property(property: 'estado', type: 'string', enum: ['publicado', 'borrador'], example: 'publicado'),
        new OA\Property(property: 'estado_label', type: 'string', example: 'Publicado'),
        new OA\Property(property: 'created_at', type: 'string', format: 'date-time'),
        new OA\Property(property: 'updated_at', type: 'string', format: 'date-time'),
        new OA\Property(property: 'url', type: 'string', format: 'uri', example: 'http://localhost/oportunidades/5'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'Publicacion',
    description: 'Proyección pública unificada de una oferta o una oportunidad (portada).',
    properties: [
        new OA\Property(property: 'key', type: 'string', example: 'oferta:12'),
        new OA\Property(property: 'tipo_publicacion', type: 'string', enum: ['oferta', 'oportunidad'], example: 'oferta'),
        new OA\Property(property: 'id', type: 'integer', example: 12),
        new OA\Property(property: 'categoria', type: 'string', example: 'empleo'),
        new OA\Property(property: 'categoria_label', type: 'string', example: 'Empleo'),
        new OA\Property(property: 'tipo_trabajo', type: 'string', nullable: true, example: 'Tiempo completo'),
        new OA\Property(property: 'titulo', type: 'string', example: 'Asistente administrativo'),
        new OA\Property(property: 'descripcion', type: 'string', example: 'Atención al cliente y gestión de documentos.'),
        new OA\Property(property: 'institucion', type: 'string', nullable: true, example: 'Textiles Andinos SAC'),
        new OA\Property(property: 'lugar', type: 'string', nullable: true, example: 'Lima'),
        new OA\Property(property: 'salario', type: 'string', nullable: true, example: 'S/ 1,500.00'),
        new OA\Property(property: 'imagen', type: 'string', format: 'uri', nullable: true),
        new OA\Property(property: 'publicado_en', type: 'string', format: 'date-time'),
        new OA\Property(property: 'publicado_legible', type: 'string', example: '24/11/2026 10:30'),
        new OA\Property(property: 'publicado_relativo', type: 'string', example: 'hace 6 días'),
        new OA\Property(property: 'fecha_limite', type: 'string', format: 'date', nullable: true, example: '2026-12-31'),
        new OA\Property(property: 'fecha_limite_legible', type: 'string', nullable: true, example: '31/12/2026'),
        new OA\Property(property: 'estado', type: 'string', example: 'aprobado'),
        new OA\Property(property: 'estado_label', type: 'string', example: 'Aprobado'),
        new OA\Property(property: 'url', type: 'string', format: 'uri'),
        new OA\Property(property: 'orden', type: 'integer', example: 1763980200),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'Postulacion',
    description: 'Postulación vista por su autor, por el empleador dueño de la oferta o por un administrador.',
    properties: [
        new OA\Property(property: 'id', type: 'integer', example: 21),
        new OA\Property(
            property: 'estado',
            type: 'string',
            enum: ['pendiente', 'revisada', 'aceptada', 'rechazada'],
            example: 'pendiente'
        ),
        new OA\Property(property: 'estado_label', type: 'string', example: 'Pendiente'),
        new OA\Property(property: 'mensaje', type: 'string', nullable: true, example: 'Adjunto mi experiencia en el rubro.'),
        new OA\Property(
            property: 'oferta',
            properties: [
                new OA\Property(property: 'id', type: 'integer', example: 12),
                new OA\Property(property: 'titulo', type: 'string', example: 'Asistente administrativo'),
                new OA\Property(property: 'lugar', type: 'string', example: 'Lima'),
                new OA\Property(property: 'estado', type: 'string', example: 'aprobado'),
            ],
            type: 'object'
        ),
        new OA\Property(
            property: 'postulante',
            properties: [
                new OA\Property(property: 'id', type: 'integer', example: 7),
                new OA\Property(property: 'nombre', type: 'string', example: 'María Torres'),
                new OA\Property(property: 'profesion', type: 'string', nullable: true, example: 'Contadora'),
                new OA\Property(property: 'distrito', type: 'string', nullable: true, example: 'Lima'),
                new OA\Property(property: 'email', type: 'string', format: 'email', example: 'maria@example.com'),
                new OA\Property(property: 'telefono', type: 'string', nullable: true, example: '987654321'),
            ],
            type: 'object'
        ),
        new OA\Property(property: 'created_at', type: 'string', format: 'date-time'),
        new OA\Property(property: 'updated_at', type: 'string', format: 'date-time'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'AuthData',
    description: 'Usuario autenticado y token personal de Sanctum.',
    properties: [
        new OA\Property(property: 'user', ref: '#/components/schemas/User'),
        new OA\Property(property: 'token', type: 'string', example: '12|Xy9kPq3sT5vW7zA1bC2dE3fG4hI5jK6lM7nO8pQ9'),
        new OA\Property(property: 'token_type', type: 'string', example: 'Bearer'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'LoginInput',
    description: 'Credenciales para obtener un token de API.',
    required: ['email', 'password'],
    properties: [
        new OA\Property(property: 'email', type: 'string', format: 'email', example: 'maria@example.com'),
        new OA\Property(property: 'password', type: 'string', format: 'password', example: 'Secret123!'),
        new OA\Property(property: 'device_name', type: 'string', nullable: true, maxLength: 100, example: 'Swagger UI'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'RegisterInput',
    description: 'Datos para registrar un empleador o un postulante. El rol admin no se puede crear por API.',
    required: ['name', 'email', 'password', 'password_confirmation', 'role'],
    properties: [
        new OA\Property(property: 'name', type: 'string', maxLength: 255, example: 'María Torres'),
        new OA\Property(property: 'email', type: 'string', format: 'email', maxLength: 255, example: 'maria@example.com'),
        new OA\Property(property: 'password', type: 'string', format: 'password', minLength: 8, example: 'Secret123!'),
        new OA\Property(property: 'password_confirmation', type: 'string', format: 'password', example: 'Secret123!'),
        new OA\Property(property: 'role', type: 'string', enum: ['empleador', 'postulante'], example: 'postulante'),
        new OA\Property(property: 'telefono', type: 'string', nullable: true, maxLength: 20, example: '987654321'),
        new OA\Property(property: 'distrito', type: 'string', nullable: true, maxLength: 150, example: 'Lima'),
        new OA\Property(property: 'profesion', type: 'string', nullable: true, maxLength: 150, example: 'Contadora'),
        new OA\Property(property: 'empresa', type: 'string', nullable: true, maxLength: 150, example: null),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'OfertaInput',
    description: 'Datos para publicar o actualizar una oferta de empleo.',
    required: ['titulo', 'descripcion', 'requisitos', 'lugar', 'tipo_trabajo', 'fecha_limite'],
    properties: [
        new OA\Property(property: 'titulo', type: 'string', maxLength: 150, example: 'Asistente administrativo'),
        new OA\Property(property: 'descripcion', type: 'string', maxLength: 5000, example: 'Atención al cliente y gestión de documentos.'),
        new OA\Property(property: 'requisitos', type: 'string', maxLength: 5000, example: 'Estudios técnicos, manejo de Excel.'),
        new OA\Property(property: 'lugar', type: 'string', maxLength: 150, example: 'Lima'),
        new OA\Property(property: 'tipo_trabajo', type: 'string', maxLength: 100, example: 'tiempo_completo'),
        new OA\Property(property: 'salario', type: 'number', format: 'float', minimum: 0, nullable: true, example: 1500),
        new OA\Property(property: 'fecha_limite', type: 'string', format: 'date', example: '2026-12-31'),
        new OA\Property(property: 'imagen', type: 'string', format: 'binary', nullable: true, description: 'JPG, JPEG, PNG o WEBP de hasta 2 MB (sólo multipart/form-data).'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'OportunidadInput',
    description: 'Datos para crear o actualizar una oportunidad (sólo administrador).',
    required: ['titulo', 'tipo', 'descripcion'],
    properties: [
        new OA\Property(property: 'titulo', type: 'string', maxLength: 150, example: 'Beca de estudios técnicos 2027'),
        new OA\Property(
            property: 'tipo',
            type: 'string',
            enum: ['beca', 'charla', 'capacitacion', 'curso', 'evento', 'otra', 'convocatoria', 'examen', 'practica'],
            example: 'beca'
        ),
        new OA\Property(property: 'descripcion', type: 'string', maxLength: 5000, example: 'Cobertura completa de matrícula.'),
        new OA\Property(property: 'institucion', type: 'string', nullable: true, maxLength: 150, example: 'Instituto Tecnológico Lima'),
        new OA\Property(property: 'fecha', type: 'string', format: 'date', nullable: true, example: '2027-01-15'),
        new OA\Property(property: 'lugar', type: 'string', nullable: true, maxLength: 150, example: 'Lima'),
        new OA\Property(property: 'enlace', type: 'string', format: 'uri', nullable: true, maxLength: 255),
        new OA\Property(property: 'imagen', type: 'string', format: 'binary', nullable: true),
        new OA\Property(property: 'estado', type: 'string', enum: ['publicado', 'borrador'], nullable: true, example: 'publicado'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'PostulacionInput',
    description: 'Mensaje opcional que acompaña una postulación.',
    properties: [
        new OA\Property(property: 'mensaje', type: 'string', nullable: true, maxLength: 2000, example: 'Adjunto mi experiencia en el rubro.'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'EstadoOfertaInput',
    description: 'Nuevo estado de moderación de una oferta.',
    required: ['estado'],
    properties: [
        new OA\Property(property: 'estado', type: 'string', enum: ['pendiente', 'aprobado', 'rechazado'], example: 'aprobado'),
    ],
    type: 'object'
)]
#[OA\Schema(
    schema: 'EstadoPostulacionInput',
    description: 'Nuevo estado de una postulación.',
    required: ['estado'],
    properties: [
        new OA\Property(property: 'estado', type: 'string', enum: ['pendiente', 'revisada', 'aceptada', 'rechazada'], example: 'aceptada'),
    ],
    type: 'object'
)]
class Schemas
{
    //
}
