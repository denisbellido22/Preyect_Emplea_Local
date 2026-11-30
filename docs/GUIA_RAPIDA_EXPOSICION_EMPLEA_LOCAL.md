# GUÍA RÁPIDA DE EXPOSICIÓN — PROYECTO "EMPLEA LOCAL"
### Documento de Estudio y Defensa ante el Docente Evaluador (Laravel 12)

> **Propósito de esta guía:**  
> Este documento resume los **14 puntos de evaluación** solicitados por el docente. Está redactado de forma directa y sencilla para que puedas leerlo con Visual Studio Code abierto, ubicar los archivos reales de tu proyecto y saber con exactitud **qué decir oralmente** y **qué código mostrar** durante la sustentación.

---

## 1. Diagrama Entidad-Relación (E-R)

**1. ¿Qué es?**  
Es el mapa visual que muestra las tablas de la base de datos, sus columnas y cómo se conectan entre sí mediante llaves foráneas.

**2. ¿Dónde está?**  
- Documento oficial en PDF: `docs/DIAGRAMA_ENTIDAD_RELACION_EMPLEA_LOCAL.pdf`
- Documento en Markdown: `docs/DIAGRAMA_ENTIDAD_RELACION.md`

**3. ¿Qué hace?**  
Representa las 5 entidades del negocio (`users`, `ofertas`, `postulaciones`, `oportunidades`, `publicidades`) más tablas de soporte (`sessions`, `password_reset_tokens`). Modela la relación 1 a N entre usuarios y ofertas, y la relación N a M entre postulantes y ofertas mediante la tabla asociativa `postulaciones`.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, diseñamos un modelo relacional normalizado en Tercera Forma Normal (3FN). La tabla central es `users`, que gestiona los tres roles del sistema (Administrador, Empleador y Postulante). La relación entre un postulante y un empleo se resuelve mediante la tabla intermedia `postulaciones`, la cual tiene una restricción única que impide que un usuario se postule dos veces a la misma vacante."*

**5. ¿Qué código debo mostrar?**  
Abre `database/migrations/2026_01_01_000002_create_postulaciones_table.php` y muestra las líneas 16 a 24:
```php
$table->foreignId('oferta_id')->constrained('ofertas')->cascadeOnDelete();
$table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
$table->unique(['oferta_id', 'user_id']); // Evita doble postulación
```

---

## 2. Manual de Usuario

**1. ¿Qué es?**  
Es la guía ilustrada con capturas de pantalla reales que explica cómo usar cada módulo del sistema según el rol del usuario.

**2. ¿Dónde está?**  
- Archivo PDF listo para imprimir: `docs/MANUAL_DE_USUARIO_EMPLEA_LOCAL.pdf`
- Archivo Word editable: `docs/MANUAL_DE_USUARIO_EMPLEA_LOCAL.docx`
- Archivo Markdown: `docs/MANUAL_DE_USUARIO.md`
- Carpeta de capturas de pantalla: `docs/manual/screenshots/` (32 imágenes PNG)

**3. ¿Qué hace?**  
Documenta las 32 vistas funcionales de la plataforma para visitantes, postulantes, empleadores y administradores, relacionando cada pantalla con la matriz de requerimientos funcionales del sistema (RF01 al RF20).

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, generamos un manual de usuario integral con 32 capturas de alta resolución tomadas directamente de las pantallas de la aplicación. El manual está disponible en PDF y Word, y explica paso a paso el flujo de navegación de cada rol: desde la postulación del candidato hasta la moderación y aprobación que hace el administrador."*

**5. ¿Qué código debo mostrar?**  
Abre el archivo `docs/MANUAL_DE_USUARIO.md` (o el PDF `docs/MANUAL_DE_USUARIO_EMPLEA_LOCAL.pdf`) y muestra el índice de las 32 vistas y el cuadro de requerimientos funcionales (RF01 - RF20).

---

## 3. Descripción del Proyecto

**1. ¿Qué es?**  
Es el resumen del propósito, justificación y alcance real del software en su entorno de aplicación.

**2. ¿Dónde está?**  
- Archivo: `README.md` (raíz del proyecto)
- Informe descriptivo: `docs/INFORME_FINAL.md`

**3. ¿Qué hace?**  
Describe la problemática de informalidad y desconexión laboral en la provincia de Parinacochas (Ayacucho), y presenta a **Emplea Local** como una solución autónoma en Laravel 12 con SQLite local para publicar vacantes auditadas, difundir becas y facilitar el reclutamiento.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, Emplea Local es una plataforma web desarrollada para la provincia de Parinacochas (Coracora, Chumpi, Puquio). Su objetivo es formalizar el empleo local, eliminar ofertas fraudulentas mediante una moderación administrativa obligatoria y difundir oportunidades de becas y capacitaciones técnicas. Todo opera de manera local y autónoma con SQLite sin depender de servidores de bases de datos pesados."*

**5. ¿Qué código debo mostrar?**  
Abre `README.md` y muestra las primeras 25 líneas donde se definen el eslogan, los requisitos y la arquitectura de la plataforma.

---

## 4. Modelos (Eloquent ORM)

**1. ¿Qué es?**  
Son clases PHP que representan las tablas de la base de datos y permiten consultar y guardar información sin escribir código SQL a mano.

**2. ¿Dónde está?**  
Carpeta: `app/Models/`
- `User.php`
- `Oferta.php`
- `Postulacion.php`
- `Oportunidad.php`
- `Publicidad.php`

**3. ¿Qué hace?**  
Cada clase define los campos permitidos (`$fillable`), conversiones de datos (`casts`) y las relaciones entre tablas (`belongsTo`, `hasMany`). Por ejemplo, una oferta pertenece a un usuario empleador y tiene muchas postulaciones.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, usamos Eloquent ORM. En `User.php` definimos los roles mediante constantes (`ROLE_ADMIN`, `ROLE_EMPLEADOR`, `ROLE_POSTULANTE`) y métodos de ayuda como `isPostulante()`. En `Oferta.php` definimos las relaciones con `User` y `Postulacion`, permitiendo obtener las vacantes con su empresa asociada de forma limpia y segura."*

**5. ¿Qué código debo mostrar?**  
Abre `app/Models/Oferta.php` y muestra las líneas 35 a 47 donde se definen las relaciones:
```php
public function user(): BelongsTo
{
    return $this->belongsTo(User::class);
}

public function postulaciones(): HasMany
{
    return $this->hasMany(Postulacion::class);
}
```

---

## 5. Migraciones

**1. ¿Qué es?**  
Son archivos de código que funcionan como un control de versiones de la base de datos, construyendo las tablas automáticamente.

**2. ¿Dónde está?**  
Carpeta: `database/migrations/`
- `0001_01_01_000000_create_users_table.php` (tablas `users`, `password_reset_tokens`, `sessions`)
- `2026_01_01_000001_create_ofertas_table.php` (tabla `ofertas`)
- `2026_01_01_000002_create_postulaciones_table.php` (tabla `postulaciones`)
- `2026_01_01_000003_create_oportunidades_table.php` (tabla `oportunidades`)
- `2026_01_01_000004_create_publicidades_table.php` (tabla `publicidades`)

**3. ¿Qué hace?**  
Crea la estructura física de la base de datos: nombres de columnas, tipos (string, text, date, decimal), llaves primarias autoincrementales, llaves foráneas con integridad referencial (`cascadeOnDelete`) e índices únicos.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, no creamos tablas a mano en interfaces gráficas. Usamos migraciones de Laravel. Al ejecutar `php artisan migrate`, se crean todas las tablas con sus llaves foráneas y tipos de datos. Por ejemplo, en la migración de ofertas enlazamos `user_id` con la tabla `users` mediante `constrained()->cascadeOnDelete()`."*

**5. ¿Qué código debo mostrar?**  
Abre `database/migrations/2026_01_01_000001_create_ofertas_table.php` y muestra las líneas 16 a 26:
```php
$table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
$table->string('titulo');
$table->text('descripcion');
$table->decimal('salario', 10, 2)->nullable();
$table->string('estado')->default('pendiente'); // pendiente | aprobado | rechazado
```

---

## 6. Controladores

**1. ¿Qué es?**  
Son las clases que reciben las solicitudes del usuario desde las rutas, procesan la información con los modelos y deciden qué vista mostrar o qué respuesta JSON retornar.

**2. ¿Dónde está?**  
Carpeta: `app/Http/Controllers/`
- Web general: `OfertaController.php`, `PostulacionController.php`, `AuthController.php`, `DashboardController.php`, `HomeController.php`
- Web de administración: `app/Http/Controllers/Admin/OfertaController.php`, `UserController.php`, `OportunidadController.php`, `PublicidadController.php`
- API REST: `app/Http/Controllers/Api/AuthController.php`, `OfertaController.php`, `PostulacionController.php`

**3. ¿Qué hace?**  
Contiene la lógica de negocio. Por ejemplo, `Admin\OfertaController@aprobar` cambia el estado de una oferta a "aprobado", y `PostulacionController@store` valida que el candidato no esté postulando dos veces y guarda su postulación con su mensaje.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, separamos las responsabilidades en controladores específicos. Los controladores públicos atienden las búsquedas, los controladores del empleador gestionan sus vacantes, y dentro de la subcarpeta `Admin/` tenemos los controladores de auditoría y moderación que cambian los estados de ofertas y anuncios."*

**5. ¿Qué código debo mostrar?**  
Abre `app/Http/Controllers/Admin/OfertaController.php` y muestra el método `aprobar`:
```php
public function aprobar(Oferta $oferta)
{
    $oferta->update(['estado' => Oferta::ESTADO_APROBADO]);

    return back()->with('success', __('Oferta aprobada correctamente.'));
}
```

---

## 7. Vistas (Blade Templates)

**1. ¿Qué es?**  
Son los archivos de interfaz gráfica escritos en HTML combinado con el motor de plantillas **Blade** de Laravel (`.blade.php`).

**2. ¿Dónde está?**  
Carpeta: `resources/views/`
- Plantilla maestra: `layouts/app.blade.php`
- Portada y catálogo: `home.blade.php`, `ofertas/index.blade.php`, `ofertas/show.blade.php`
- Autenticación: `auth/login.blade.php`, `auth/register.blade.php`
- Paneles según rol: `dashboard/admin.blade.php`, `dashboard/empleador.blade.php`, `dashboard/postulante.blade.php`
- Módulo del empleador: `empleador/postulantes.blade.php`, `empleador/ofertas/index.blade.php`

**3. ¿Qué hace?**  
`layouts/app.blade.php` contiene la cabecera, navbar, selector de idiomas y pie de página común. Las demás vistas heredan de ella con `@extends('layouts.app')` y muestran condicionalmente opciones con directivas como `@auth`, `@guest` o traducciones con `{{ __('texto') }}`.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, usamos Blade junto con Bootstrap 5.3 y Tailwind CSS. La vista maestra `layouts/app.blade.php` evita repetir código. La barra de navegación se adapta automáticamente al usuario: si es un postulante muestra 'Mis postulaciones', si es empleador muestra 'Mis ofertas' y si es administrador muestra los menús de moderación."*

**5. ¿Qué código debo mostrar?**  
Abre `resources/views/layouts/app.blade.php` (alrededor de las líneas 70 a 115) y muestra cómo se condiciona el menú según el rol del usuario autenticado:
```blade
@auth
    @if(auth()->user()->isPostulante())
        <a href="{{ route('postulaciones.index') }}">{{ __('Mis postulaciones') }}</a>
    @elseif(auth()->user()->isEmpleador())
        <a href="{{ route('empleador.ofertas.index') }}">{{ __('Mis ofertas') }}</a>
    @elseif(auth()->user()->isAdmin())
        <a href="{{ route('admin.usuarios.index') }}">{{ __('Gestión de usuarios') }}</a>
    @endif
@endauth
```

---

## 8. Rutas

**1. ¿Qué es?**  
Es el archivo que define las direcciones URL de la aplicación y le dice a Laravel qué controlador debe responder a cada una.

**2. ¿Dónde está?**  
- Rutas web de la interfaz: `routes/web.php`
- Rutas de la API REST: `routes/api.php`
- Canales de WebSocket: `routes/channels.php`

**3. ¿Qué hace?**  
Agrupa las URLs según el nivel de acceso: rutas públicas (como `/` o `/ofertas`), rutas de autenticación (`/login`, `/register`), y grupos protegidos con prefijos como `/admin` o `/empleador` asegurados mediante middleware.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, en `routes/web.php` protegemos las rutas con grupos y prefijos. Por ejemplo, todas las rutas de los empleadores tienen el prefijo `/empleador` y están blindadas por el middleware `role:empleador`. Ningún postulante ni visitante puede acceder a esas URLs aunque las escriba directamente en el navegador."*

**5. ¿Qué código debo mostrar?**  
Abre `routes/web.php` y muestra las líneas 102 a 117 (grupo del empleador) y 137 a 145 (grupo del administrador):
```php
Route::middleware('role:empleador')->prefix('empleador')->name('empleador.')->group(function () {
    Route::get('/ofertas', [OfertaController::class, 'misOfertas'])->name('ofertas.index');
    Route::get('/postulantes', [PostulacionController::class, 'postulantes'])->name('postulantes.index');
});
```

---

## 9. Middleware (Control de Roles y Filtros)

**1. ¿Qué es?**  
Es un filtro de seguridad que inspecciona la petición del usuario antes de que llegue al controlador para verificar si cumple los requisitos (iniciar sesión, tener el rol adecuado o verificar correo).

**2. ¿Dónde está?**  
- Filtro de roles web: `app/Http/Middleware/RoleMiddleware.php`
- Filtro de roles API: `app/Http/Middleware/ApiRoleMiddleware.php`
- Filtro de idioma: `app/Http/Middleware/SetLocale.php`
- Registro de alias: `bootstrap/app.php`

**3. ¿Qué hace?**  
`RoleMiddleware` comprueba si el usuario tiene sesión activa y si su columna `role` coincide con el rol autorizado (`admin`, `empleador` o `postulante`). Si no tiene permiso, interrumpe la petición con un error HTTP `403 Forbidden` (Acceso denegado).

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, la seguridad de roles no está en simples condicionales de la vista, sino a nivel de servidor con el middleware `RoleMiddleware`. Este middleware está registrado con el alias `'role'` en `bootstrap/app.php`. Si un usuario con rol 'postulante' intenta forzar la URL `/admin/ofertas`, el middleware detecta que su rol no es 'admin' y devuelve un error 403 de acceso prohibido."*

**5. ¿Qué código debo mostrar?**  
Abre `app/Http/Middleware/RoleMiddleware.php` y muestra las líneas 22 a 32:
```php
$user = $request->user();

if (! $user) {
    return redirect()->route('login');
}

if (! in_array($user->role, $roles, true)) {
    abort(403, __('No tienes permiso para acceder a esta sección.'));
}

return $next($request);
```

---

## 10. API REST (Swagger / Postman)

**1. ¿Qué es?**  
Es una interfaz de comunicación para que clientes externos (como apps móviles u otros sistemas) consulten ofertas y gestionen postulaciones en formato JSON.

**2. ¿Dónde está?**  
- Rutas de la API: `routes/api.php`
- Controladores API: `app/Http/Controllers/Api/` (`AuthController.php`, `OfertaController.php`, `PostulacionController.php`)
- Documentación técnica: `docs/API_REST.md`
- Colección de pruebas de Postman: `docs/postman/Emplea_Local_API.postman_collection.json`
- **Estado de Swagger UI:** **PENDIENTE / NO INSTALADO** (se implementó la documentación mediante Postman y Markdown bajo estándar REST completo).

**3. ¿Qué hace?**  
Permite consumir endpoints públicos (`GET /api/ofertas`, `GET /api/oportunidades`) y endpoints autenticados mediante tokens de **Laravel Sanctum** (`POST /api/auth/login`, `POST /api/ofertas`, `POST /api/ofertas/{id}/postulaciones`), devolviendo respuestas uniformes con código HTTP, estado `success`, mensaje y datos.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, la API REST está completamente desarrollada en `routes/api.php` con autenticación por tokens de Laravel Sanctum y respuestas estandarizadas en JSON. Actualmente no tenemos la interfaz gráfica de Swagger instalada; en su lugar, documentamos formalmente cada endpoint en `docs/API_REST.md` y entregamos la colección oficial de Postman para pruebas. Si la rúbrica exigiera Swagger en el navegador, se instalaría con el paquete `l5-swagger` anotando los controladores."*

**5. ¿Qué código debo mostrar?**  
Abre `routes/api.php` y muestra los primeros endpoints públicos y la autenticación Sanctum (líneas 32 a 45 y 65 a 74), y abre el archivo `docs/API_REST.md`.

---

## 11. WebSocket (Tiempo Real)

**1. ¿Qué es?**  
Es una tecnología de comunicación bidireccional que permite enviar datos del servidor al navegador instantáneamente sin que el usuario tenga que recargar la página (`F5`).

**2. ¿Dónde está?**  
- Servidor WebSocket: **Laravel Reverb** (`config/reverb.php`, variable `BROADCAST_CONNECTION=reverb`)
- Eventos PHP del servidor: `app/Events/PublicacionPublicada.php`, `PublicacionActualizada.php`, `PublicacionRetirada.php`
- Cliente JavaScript en el navegador: `resources/js/realtime.js` (con `laravel-echo` y `pusher-js`)
- Definición de canal: `routes/channels.php`

**3. ¿Qué hace?**  
Cuando el administrador aprueba una oferta laboral o publica un curso, Laravel dispara el evento `PublicacionPublicada` en el canal público `publicaciones`. El script `realtime.js` en el navegador del visitante escucha el evento e inserta la nueva tarjeta en la portada de forma automática.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, implementamos WebSockets utilizando Laravel Reverb, que es el servidor oficial de tiempo real de Laravel 12. Cuando una oferta pasa a estado aprobado, el evento `PublicacionPublicada` emite un mensaje por el canal `publicaciones`. En el frontend, `laravel-echo` recibe el payload y renderiza la nueva publicación en la pantalla del usuario en milisegundos sin necesidad de refrescar la página."*

**5. ¿Qué código debo mostrar?**  
Abre `app/Events/PublicacionPublicada.php` y muestra las líneas 15 a 35:
```php
class PublicacionPublicada implements ShouldBroadcastNow
{
    public function broadcastOn(): array
    {
        return [new Channel('publicaciones')];
    }

    public function broadcastAs(): string
    {
        return 'publicacion.publicada';
    }
}
```
Y abre `resources/js/realtime.js` (líneas 1 a 20) mostrando la inicialización con `Echo` y `Pusher`.

---

## 12. Idiomas (Español e Inglés)

**1. ¿Qué es?**  
Es la internacionalización (i18n) que permite traducir toda la plataforma entre español e inglés de manera dinámica.

**2. ¿Dónde está?**  
- Archivos de traducción: Carpeta `lang/` (`lang/es.json`, `lang/en.json`, `lang/pt.json`, subcarpetas `lang/es/` y `lang/en/`)
- Controlador del cambio: `app/Http/Controllers/LocaleController.php`
- Middleware que aplica el idioma: `app/Http/Middleware/SetLocale.php`
- Ruta web: `POST /idioma/{locale}` en `routes/web.php`

**3. ¿Qué hace?**  
Cuando el usuario selecciona "EN" o "ES" en la barra superior, `LocaleController` guarda la preferencia en la sesión y en una cookie. En cada petición posterior, el middleware `SetLocale` detecta la cookie y ejecuta `app()->setLocale($locale)`, traduciendo todos los textos que usan `{{ __('mensaje') }}`.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, la aplicación no tiene textos fijos en las vistas Blade; todos están envueltos en la función de traducción `__('clave')`. El usuario puede cambiar de idioma en el navbar. La preferencia se persiste en una cookie para que, aunque el usuario cierre el navegador y vuelva días después, el sistema siga en el idioma que él eligió."*

**5. ¿Qué código debo mostrar?**  
Abre `app/Http/Middleware/SetLocale.php` y muestra las líneas 23 a 35:
```php
$locale = $request->session()->get('locale') ?? $request->cookie('locale');

if (! is_string($locale) || ! in_array($locale, $disponibles, true)) {
    $locale = config('app.locale');
}

app()->setLocale($locale);
return $next($request);
```

---

## 13. Archivo .env (Variables de Entorno)

**1. ¿Qué es?**  
Es el archivo central de configuración donde se configuran los puertos, controladores y opciones del entorno sin modificar el código fuente.

**2. ¿Dónde está?**  
- Archivo local activo: `.env` (en la raíz del proyecto)
- Plantilla de referencia: `.env.example`

**3. ¿Qué hace?**  
Configura que la base de datos sea SQLite local (`DB_CONNECTION=sqlite`), que las sesiones y caché vivan en la base de datos (`SESSION_DRIVER=database`), que el servidor de tiempo real sea Reverb (`BROADCAST_CONNECTION=reverb`) y activa los accesos rápidos de prueba (`DEMO_ACCOUNTS_ENABLED=true`).

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, el archivo `.env` nos permite desacoplar la configuración del código fuente. Aquí indicamos que usamos SQLite como motor de base de datos local y autónomo, y Reverb para WebSockets. Por buenas prácticas de seguridad, el archivo `.env` nunca se versiona en Git; para compartir el proyecto se utiliza `.env.example`."*

**5. ¿Qué código debo mostrar?**  
Abre el archivo `.env` y muestra los siguientes bloques principales (sin mostrar contraseñas de correos):
```dotenv
APP_NAME="Emplea Local"
APP_ENV=local
APP_DEBUG=true

DB_CONNECTION=sqlite
SESSION_DRIVER=database
BROADCAST_CONNECTION=reverb
QUEUE_CONNECTION=database

REVERB_APP_ID=561907
REVERB_HOST=127.0.0.1
REVERB_PORT=8080
DEMO_ACCOUNTS_ENABLED=true
```

---

## 14. Despliegue en Docker

**1. ¿Qué es?**  
Es una tecnología de virtualización ligera que empaqueta la aplicación con todas sus dependencias en contenedores aislados para que funcione en cualquier computadora sin instalaciones manuales.

**2. ¿Dónde está?**  
- Archivo de imagen: `Dockerfile` (en la raíz)
- Orquestador de servicios: `docker-compose.yml` (en la raíz)
- Configuraciones auxiliares: Carpeta `docker/` (`docker/nginx/default.conf`, `docker/php/php.ini`, `docker/entrypoint.sh`)

**3. ¿Qué hace?**  
El `Dockerfile` utiliza compilación en dos etapas (Node 22 para compilar los assets con Vite y PHP 8.3-FPM + Nginx para el servidor). `docker-compose.yml` levanta 4 contenedores coordinados:
1. `app`: Ejecuta Laravel 12 y corre migraciones.
2. `nginx`: Servidor web en el puerto 8000.
3. `reverb`: Servidor WebSocket en el puerto 8080.
4. `queue`: Worker en segundo plano para procesar colas.

**4. ¿Qué debo decirle al profesor?**  
> *"Profesor, el proyecto cuenta con soporte completo para Docker. En `Dockerfile` aplicamos una construcción multietapa para optimizar el peso de la imagen. Con `docker-compose.yml` orquestamos 4 contenedores: la aplicación PHP, el servidor Nginx en el puerto 8000, el servidor Reverb en el 8080 y el procesador de colas. La base de datos SQLite y las imágenes subidas se persisten mediante volúmenes para no perder información al reiniciar los contenedores."*

**5. ¿Qué código debo mostrar?**  
Abre `docker-compose.yml` y muestra la lista de servicios en las líneas 46 a 110:
- `services.app` (PHP-FPM)
- `services.nginx` (Puerto 8000)
- `services.reverb` (Puerto 8080)
- `services.queue` (Worker de colas)

---

## Resumen de Cómo Funciona "Emplea Local"

El ciclo de vida del sistema sigue este flujo:

```
1. REGISTRO & ACCESO
   Un ciudadano se registra como Postulante o como Empleador.
   
2. PUBLICACIÓN DE OFERTA
   El Empleador publica una vacante con cargo, salario, distrito y requisitos.
   La oferta queda en estado "Pendiente" (no es visible al público).
   
3. MODERACIÓN ADMINISTRATIVA
   El Administrador entra a su panel, revisa la oferta y la "Aprueba".
   
4. NOTIFICACIÓN EN TIEMPO REAL
   Al aprobarse, Laravel Reverb emite un WebSocket y la oferta aparece
   en la portada de los visitantes al instante sin recargar la página.
   
5. POSTULACIÓN DEL CANDIDATO
   El Postulante revisa la oferta, redacta un mensaje de presentación y se postula.
   El sistema valida que no esté duplicada.
   
6. EVALUACIÓN Y CIERRE
   El Empleador ve al candidato en su panel de "Postulantes", revisa su CV/teléfono
   y cambia su estado a "En revisión", "Aceptado" o "Rechazado".
```

---

## Explicación Sencilla de MVC con un Ejemplo Real

**MVC** significa Modelo - Vista - Controlador. Es el patrón de arquitectura que separa la base de datos, la lógica y la interfaz visual.

### Ejemplo Real en Emplea Local: "Ver el detalle de una oferta laboral"

1. **Ruta (`routes/web.php`):**  
   El usuario hace clic en una vacante con URL `/ofertas/1`. La ruta recibe la petición y llama al controlador:
   ```php
   Route::get('/ofertas/{oferta}', [OfertaController::class, 'show']);
   ```

2. **Controlador (`app/Http/Controllers/OfertaController.php`):**  
   El método `show` recibe el ID y se lo pide al Modelo:
   ```php
   public function show(Oferta $oferta) {
       return view('ofertas.show', compact('oferta'));
   }
   ```

3. **Modelo (`app/Models/Oferta.php`):**  
   Representa la tabla `ofertas`. Consulta en SQLite los datos de esa vacante (título, sueldo, requisitos) y los datos de la empresa mediante la relación `$oferta->user`.

4. **Vista (`resources/views/ofertas/show.blade.php`):**  
   Recibe el objeto `$oferta` y dibuja el código HTML en pantalla con títulos limpios, salario y el botón "Postular".

---

## 10 Preguntas Probables del Docente y Respuestas Cortas

### P1. ¿Por qué utilizaron SQLite y no MySQL o PostgreSQL?
> **Respuesta:** *"Porque SQLite es una base de datos relacional ligera, local y autónoma que vive en un único archivo dentro del proyecto (`database/database.sqlite`). Esto facilita el despliegue sin depender de servicios externos pesados como XAMPP o servidores en la nube, manteniendo integridad referencial con llaves foráneas."*

### P2. ¿Cómo evitan que un postulante aplique dos veces a la misma vacante?
> **Respuesta:** *"Lo controlamos en dos capas: en la base de datos con una restricción única compuesta `$table->unique(['oferta_id', 'user_id'])` en la migración de postulaciones, y en el controlador verificando antes con `Postulacion::where(...)->exists()`."*

### P3. ¿Dónde se definen y controlan los roles de usuario?
> **Respuesta:** *"Los roles (`admin`, `empleador`, `postulante`) se definen como constantes en el modelo `User.php` y se verifican mediante el middleware `RoleMiddleware.php`. En las rutas usamos `->middleware('role:admin')` para restringir el acceso."*

### P4. ¿Por qué una oferta recién creada no se ve de inmediato en la portada?
> **Respuesta:** *"Por la regla de negocio RF06. Toda vacante nueva nace en estado `pendiente`. Debe ser auditada y aprobada por un Administrador desde `/admin/ofertas` para evitar avisos engañosos o fraudulentos."*

### P5. Si el servidor de WebSockets Reverb se detiene, ¿se cae la página web?
> **Respuesta:** *"No. En `resources/js/realtime.js` el cliente de WebSocket está diseñado con tolerancia a fallos. Si Reverb se apaga, la página sigue funcionando normalmente mediante peticiones HTTP tradicionales; únicamente la actualización automática en vivo pasa a modo pasivo."*

### P6. ¿Para qué sirve el archivo `.env.example` y por qué no subimos el `.env` a Git?
> **Respuesta:** *"El `.env` contiene credenciales privadas (claves de cifrado y correos) que nunca deben publicarse en repositorios. El `.env.example` sirve como plantilla pública documentada para que cualquier otro desarrollador sepa qué variables debe configurar."*

### P7. ¿Cómo protegieron la API REST?
> **Respuesta:** *"Con **Laravel Sanctum**. Los endpoints sensibles requieren una cabecera `Authorization: Bearer <token>`. El usuario inicia sesión en `POST /api/auth/login`, recibe un token personal de acceso y solo con ese token puede interactuar con las rutas protegidas."*

### P8. ¿Cómo recuerda el sistema el idioma si el usuario cierra el navegador?
> **Respuesta:** *"Porque el controlador `LocaleController` no solo guarda el idioma en la sesión de PHP, sino también en una cookie de larga duración. Cuando el usuario regresa, el middleware `SetLocale` lee la cookie y restablece su idioma preferido."*

### P9. ¿Qué ventaja tiene usar Docker Compose con 4 contenedores en vez de uno solo?
> **Respuesta:** *"Aplica el principio de microservicios y responsabilidad única: Nginx se encarga exclusivamente del tráfico HTTP y archivos estáticos, PHP-FPM procesa el código backend, Reverb mantiene conexiones WebSocket abiertas y el worker procesa colas sin bloquear la navegación del usuario."*

### P10. ¿Qué diferencia hay entre una vista clásica HTML y una plantilla Blade?
> **Respuesta:** *"Blade es el motor de plantillas de Laravel. Permite heredar estructuras completas (`@extends`), usar condicionales de usuario (`@auth`, `@role`), escapar variables automáticamente contra ataques XSS (`{{ $variable }}`) y reutilizar componentes visuales fácilmente."*

---

## Lista de Archivos para Practicar Abrir en VS Code

Antes de tu exposición, ten abiertos o practica abrir rápidamente con `Ctrl + P` estos archivos:

1. **Rutas Web:** `routes/web.php`
2. **Rutas API:** `routes/api.php`
3. **Middleware de Roles:** `app/Http/Middleware/RoleMiddleware.php`
4. **Registro de Middleware:** `bootstrap/app.php`
5. **Modelo Oferta:** `app/Models/Oferta.php`
6. **Modelo Usuario:** `app/Models/User.php`
7. **Migración Postulaciones:** `database/migrations/2026_01_01_000002_create_postulaciones_table.php`
8. **Controlador Moderación:** `app/Http/Controllers/Admin/OfertaController.php`
9. **Evento WebSocket:** `app/Events/PublicacionPublicada.php`
10. **JavaScript Tiempo Real:** `resources/js/realtime.js`
11. **Middleware de Idiomas:** `app/Http/Middleware/SetLocale.php`
12. **Docker Compose:** `docker-compose.yml`
13. **Manual PDF / Diagrama:** `docs/MANUAL_DE_USUARIO_EMPLEA_LOCAL.pdf` y `docs/DIAGRAMA_ENTIDAD_RELACION_EMPLEA_LOCAL.pdf`
14. **Documentación API:** `docs/API_REST.md`

---
*Documento preparado especialmente para la sustentación de **Emplea Local** (Parinacochas).*
