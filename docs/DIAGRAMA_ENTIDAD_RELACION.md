# DIAGRAMA DE ENTIDAD - RELACIÓN (DER)
### Base de Datos Relacional del Sistema "Emplea Local" (Parinacochas)

---

> **Archivos generados para descarga:**
> - 📄 **Documento Oficial en PDF:** [DIAGRAMA_ENTIDAD_RELACION_EMPLEA_LOCAL.pdf](DIAGRAMA_ENTIDAD_RELACION_EMPLEA_LOCAL.pdf) *(600 KB)*
> - 🌐 **Versión Web / Print HTML:** [erd_print.html](erd_print.html)

---

## 1. Diagrama de Entidad - Relación (Mermaid ERD)

```mermaid
erDiagram
    USERS ||--o{ OFERTAS : "publica (1:N)"
    USERS ||--o{ POSTULACIONES : "postula (1:N)"
    OFERTAS ||--o{ POSTULACIONES : "recibe (1:N)"
    USERS ||--o{ PUBLICIDADES : "solicita (1:N)"
    USERS ||--o{ OPORTUNIDADES : "registra (0..1:N)"
    USERS ||--o{ SESSIONS : "mantiene (1:N)"

    USERS {
        bigint id PK
        string name
        string email UK
        timestamp email_verified_at
        string password
        string role
        string nombres
        string apellidos
        string dni UK
        string telefono
        string distrito
        string profesion
        text experiencia
        string empresa
        text descripcion
        string remember_token
        timestamps timestamps
    }

    OFERTAS {
        bigint id PK
        bigint user_id FK
        string titulo
        text descripcion
        text requisitos
        string lugar
        string tipo_trabajo
        decimal salario
        date fecha_limite
        string estado
        timestamps timestamps
    }

    POSTULACIONES {
        bigint id PK
        bigint oferta_id FK
        bigint user_id FK
        string estado
        text mensaje
        timestamps timestamps
    }

    OPORTUNIDADES {
        bigint id PK
        bigint user_id FK
        string titulo
        string tipo
        text descripcion
        string institucion
        date fecha
        string lugar
        string enlace
        string imagen
        string estado
        timestamps timestamps
    }

    PUBLICIDADES {
        bigint id PK
        bigint user_id FK
        string titulo
        text descripcion
        string imagen
        date fecha_inicio
        date fecha_fin
        string estado
        timestamps timestamps
    }

    SESSIONS {
        string id PK
        bigint user_id FK
        string ip_address
        text user_agent
        longtext payload
        integer last_activity
    }
```

---

## 2. Matriz de Cardinalidad

| Entidad Origen | Entidad Destino | Cardinalidad | Llave Foránea (FK) | Acción ON DELETE | Significado en el Negocio |
| :--- | :--- | :---: | :--- | :---: | :--- |
| `users` | `ofertas` | 1 : 0..N | `ofertas.user_id` | `CASCADE` | Un empleador puede publicar múltiples ofertas laborales. |
| `users` | `postulaciones` | 1 : 0..N | `postulaciones.user_id` | `CASCADE` | Un postulante puede enviar su CV a diversas vacantes. |
| `ofertas` | `postulaciones` | 1 : 0..N | `postulaciones.oferta_id` | `CASCADE` | Una oferta laboral recibe múltiples candidaturas. |
| `users` | `publicidades` | 1 : 0..N | `publicidades.user_id` | `CASCADE` | Un empleador puede solicitar banners promocionales. |
| `users` | `oportunidades` | 0..1 : 0..N | `oportunidades.user_id` | `SET NULL` | El Administrador publica becas y cursos formativos. |
| `users` | `sessions` | 1 : 0..N | `sessions.user_id` | `CASCADE` | Control de sesiones web activas en el navegador. |

---

## 3. Diccionario de Datos

### Tabla: `users`
- **id** (BIGINT, PK, AI): Identificador único de usuario.
- **name** (VARCHAR 255, NN): Nombre visible o razón social.
- **email** (VARCHAR 255, NN, UNIQUE): Correo de autenticación.
- **email_verified_at** (TIMESTAMP, NULL): Fecha de verificación de correo.
- **password** (VARCHAR 255, NN): Hash de contraseña cifrada con Bcrypt.
- **role** (VARCHAR 50, NN): `admin` | `empleador` | `postulante`.
- **nombres / apellidos** (VARCHAR 255, NULL): Datos de la persona.
- **dni** (VARCHAR 20, NULL, UNIQUE): Documento de identidad (Postulantes).
- **telefono** (VARCHAR 20, NULL): Teléfono de contacto.
- **distrito** (VARCHAR 100, NULL): Distrito de residencia en Parinacochas.
- **profesion** (VARCHAR 255, NULL): Carrera u ocupación técnica.
- **experiencia** (TEXT, NULL): Resumen laboral del postulante.
- **empresa** (VARCHAR 255, NULL): Nombre de la empresa (Empleadores).
- **descripcion** (TEXT, NULL): Presentación del perfil o reseña de empresa.

### Tabla: `ofertas`
- **id** (BIGINT, PK, AI): Identificador de la vacante.
- **user_id** (BIGINT, FK -> `users.id`): Empleador publicador.
- **titulo** (VARCHAR 255, NN): Puesto requerido.
- **descripcion** (TEXT, NN): Funciones del puesto.
- **requisitos** (TEXT, NULL): Requisitos formativos o de experiencia.
- **lugar** (VARCHAR 255, NN): Distrito o localidad geográfica.
- **tipo_trabajo** (VARCHAR 100, NN): Jornada laboral.
- **salario** (DECIMAL 10,2, NULL): Salario estimado en Soles.
- **fecha_limite** (DATE, NULL): Fecha de cierre de la oferta.
- **estado** (VARCHAR 50, NN): `pendiente` | `aprobado` | `rechazado`.

### Tabla: `postulaciones`
- **id** (BIGINT, PK, AI): Identificador de la postulación.
- **oferta_id** (BIGINT, FK -> `ofertas.id`): Oferta laboral aplicada.
- **user_id** (BIGINT, FK -> `users.id`): Postulante que aplica.
- **estado** (VARCHAR 50, NN): `pendiente` | `revisada` | `aceptada` | `rechazada`.
- **mensaje** (TEXT, NULL): Carta breve de motivación del candidato.
- **Restricción:** `UNIQUE(oferta_id, user_id)` para impedir doble postulación.

### Tabla: `oportunidades`
- **id** (BIGINT, PK, AI): Identificador del programa formativo.
- **user_id** (BIGINT, FK -> `users.id`, NULL): Administrador creador.
- **titulo** (VARCHAR 255, NN): Título del curso, beca o taller.
- **tipo** (VARCHAR 50, NN): `beca` | `charla` | `capacitacion` | `curso` | `evento`.
- **descripcion** (TEXT, NN): Detalle del programa.
- **institucion** (VARCHAR 255, NULL): Institución promotora.
- **fecha** (DATE, NULL): Fecha de realización o plazo límite.
- **lugar** (VARCHAR 255, NULL): Distrito o modalidad.
- **enlace** (VARCHAR 255, NULL): URL oficial externa.
- **imagen** (VARCHAR 255, NULL): Afiche gráfico promocional.
- **estado** (VARCHAR 50, NN): `publicado` | `borrador`.

### Tabla: `publicidades`
- **id** (BIGINT, PK, AI): Identificador de la pauta publicitaria.
- **user_id** (BIGINT, FK -> `users.id`): Empleador anunciante.
- **titulo** (VARCHAR 255, NN): Nombre de la campaña publicitaria.
- **descripcion** (TEXT, NN): Texto comercial explicativo.
- **imagen** (VARCHAR 255, NULL): Banner publicitario.
- **fecha_inicio / fecha_fin** (DATE, NULL): Vigencia de la campaña.
- **estado** (VARCHAR 50, NN): `pendiente` | `aprobado` | `rechazado` | `finalizado`.
