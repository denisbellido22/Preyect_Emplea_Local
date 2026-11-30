const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const OUTPUT_HTML = path.join(__dirname, '..', 'docs', 'guide_print.html');
const OUTPUT_PDF = path.join(__dirname, '..', 'docs', 'GUIA_RAPIDA_EXPOSICION_EMPLEA_LOCAL.pdf');
const ARTIFACT_PDF = 'C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\3f47c025-b3a1-4d01-bea9-2270e97bf22f\\GUIA_RAPIDA_EXPOSICION_EMPLEA_LOCAL.pdf';

function generateHtml() {
    return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Guía Rápida de Exposición — Emplea Local</title>
<style>
  @page {
    size: A4 portrait;
    margin: 1.5cm 1.4cm 1.8cm 1.4cm;
    @bottom-center {
      content: "Página " counter(page);
      font-size: 8pt;
      color: #64748b;
    }
  }

  * { box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    background: #fff;
    line-height: 1.45;
    font-size: 9.8pt;
    margin: 0;
    padding: 0;
  }

  /* PORTADA */
  .cover-page {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3cm 1.5cm;
    background: linear-gradient(145deg, #0f766e 0%, #115e59 60%, #042f2e 100%);
    color: #ffffff;
    page-break-after: always;
    border-radius: 8px;
    box-sizing: border-box;
  }
  .cover-header {
    border-bottom: 2px solid rgba(255,255,255,0.25);
    padding-bottom: 20px;
  }
  .cover-badge {
    display: inline-block;
    background: rgba(255,255,255,0.15);
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 10.5pt;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-bottom: 12px;
  }
  .cover-title {
    font-size: 30pt;
    font-weight: 800;
    line-height: 1.15;
    margin: 10px 0;
  }
  .cover-subtitle {
    font-size: 15pt;
    font-weight: 300;
    color: #99f6e4;
    margin-bottom: 20px;
  }
  .cover-desc {
    font-size: 11pt;
    color: #e2e8f0;
    max-width: 620px;
    line-height: 1.6;
    margin: 30px 0;
  }
  .cover-meta {
    background: rgba(0, 0, 0, 0.25);
    padding: 18px 22px;
    border-radius: 8px;
    border-left: 4px solid #f59e0b;
    font-size: 9.5pt;
  }
  .cover-meta table {
    width: 100%;
    color: #fff;
    border-collapse: collapse;
  }
  .cover-meta td {
    padding: 4px 8px;
  }
  .cover-meta td.label {
    font-weight: 600;
    color: #cbd5e1;
    width: 150px;
  }

  .page-break { page-break-before: always; }
  .avoid-break { page-break-inside: avoid; }

  h1.section-header {
    font-size: 16pt;
    font-weight: 700;
    color: #0f766e;
    border-bottom: 2px solid #0f766e;
    padding-bottom: 6px;
    margin-top: 24px;
    margin-bottom: 14px;
  }
  h2.section-header {
    font-size: 13pt;
    font-weight: 700;
    color: #115e59;
    margin-top: 18px;
    margin-bottom: 8px;
  }

  p { margin: 6px 0 10px 0; }

  /* CARDS DE CADA PUNTO */
  .point-card {
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 14px 16px;
    margin-bottom: 18px;
    background: #ffffff;
    box-shadow: 0 1px 4px rgba(0,0,0,0.03);
    page-break-inside: avoid;
  }
  .point-title {
    font-size: 12.5pt;
    font-weight: 700;
    color: #0f766e;
    margin: 0 0 10px 0;
    border-bottom: 1px solid #f1f5f9;
    padding-bottom: 6px;
    display: flex;
    align-items: center;
  }
  .point-badge {
    background: #0f766e;
    color: #fff;
    font-size: 8.5pt;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 12px;
    margin-right: 8px;
  }

  .sub-item {
    margin-bottom: 8px;
  }
  .sub-title {
    font-weight: 700;
    color: #334155;
    font-size: 9.3pt;
    display: block;
    margin-bottom: 2px;
  }

  .say-box {
    background: #f0fdfa;
    border-left: 4px solid #0f766e;
    padding: 8px 12px;
    border-radius: 4px;
    color: #115e59;
    font-size: 9.2pt;
    font-style: italic;
    margin: 4px 0 8px 0;
  }

  pre {
    background: #0f172a;
    color: #e2e8f0;
    padding: 10px 12px;
    border-radius: 6px;
    font-family: Consolas, 'Courier New', monospace;
    font-size: 8.5pt;
    overflow-x: auto;
    margin: 4px 0 8px 0;
    line-height: 1.4;
  }
  code {
    font-family: Consolas, 'Courier New', monospace;
    background: #f1f5f9;
    color: #0f766e;
    padding: 1px 5px;
    border-radius: 3px;
    font-size: 8.8pt;
  }
  pre code {
    background: transparent;
    color: inherit;
    padding: 0;
  }

  .badge-tag {
    display: inline-block;
    padding: 2px 7px;
    border-radius: 4px;
    font-size: 8pt;
    font-weight: 600;
  }
  .badge-pending { background: #fee2e2; color: #991b1b; }
  .badge-ok { background: #dcfce7; color: #166534; }
  .badge-route { background: #f1f5f9; color: #334155; font-family: monospace; }

  /* TABLAS */
  table.data-table {
    width: 100%;
    border-collapse: collapse;
    margin: 10px 0 16px 0;
    font-size: 8.8pt;
  }
  table.data-table th, table.data-table td {
    border: 1px solid #cbd5e1;
    padding: 6px 9px;
    text-align: left;
  }
  table.data-table th {
    background: #f1f5f9;
    color: #0f766e;
    font-weight: 700;
  }
  table.data-table tr:nth-child(even) td {
    background: #f8fafc;
  }

  .qa-card {
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 10px 12px;
    margin-bottom: 10px;
    background: #ffffff;
    page-break-inside: avoid;
  }
  .qa-q {
    font-weight: 700;
    color: #0f766e;
    font-size: 9.5pt;
    margin-bottom: 4px;
  }
  .qa-a {
    color: #334155;
    font-size: 9.2pt;
    margin: 0;
  }
</style>
</head>
<body>

<!-- 1. PORTADA -->
<div class="cover-page">
  <div class="cover-header">
    <div class="cover-badge">Guía Oficial de Sustentación · 14 Puntos de Evaluación</div>
    <div class="cover-title">EMPLEA LOCAL</div>
    <div class="cover-subtitle">Guía Rápida para Estudiar y Exponer ante el Docente</div>
  </div>

  <div class="cover-body">
    <div class="cover-desc">
      Documento sintético y de lectura rápida diseñado para preparar la defensa del proyecto <strong>Emplea Local</strong> (Parinacochas, Ayacucho). Estructura los 14 criterios de la rúbrica de evaluación indicando la ubicación exacta de los archivos, la función del código, el fragmento a mostrar en Visual Studio Code y la explicación oral recomendada.
    </div>
  </div>

  <div class="cover-meta">
    <table>
      <tr>
        <td class="label">Proyecto:</td>
        <td>Emplea Local — Intermediación Laboral y Oportunidades Formativas</td>
      </tr>
      <tr>
        <td class="label">Framework / Base de Datos:</td>
        <td>Laravel 12 · SQLite Local · WebSockets Reverb · Bootstrap 5.3</td>
      </tr>
      <tr>
        <td class="label">Formato de Evaluación:</td>
        <td>14 Puntos Técnicos: DER, Manual, MVC, Middleware, API, WebSockets, i18n, Docker</td>
      </tr>
      <tr>
        <td class="label">Ámbito Regional:</td>
        <td>Provincia de Parinacochas (Coracora, Chumpi, Puquio)</td>
      </tr>
      <tr>
        <td class="label">Año / Versión:</td>
        <td>2026 · Guía de Exposición v1.0</td>
      </tr>
    </table>
  </div>
</div>

<!-- 2. LOS 14 PUNTOS -->
<div class="page-break"></div>
<h1 class="section-header">Puntos de Evaluación del Docente (1 al 14)</h1>

<!-- PUNTO 1 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">1</span> Diagrama Entidad-Relación (E-R)</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es el mapa visual que muestra las tablas de la base de datos, sus columnas y cómo se conectan entre sí mediante llaves foráneas.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    PDF oficial: <code>docs/DIAGRAMA_ENTIDAD_RELACION_EMPLEA_LOCAL.pdf</code> y Markdown: <code>docs/DIAGRAMA_ENTIDAD_RELACION.md</code>
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Modela las 5 entidades del negocio (<code>users</code>, <code>ofertas</code>, <code>postulaciones</code>, <code>oportunidades</code>, <code>publicidades</code>) y tablas de soporte (<code>sessions</code>). Modela la relación 1 a N entre usuarios y ofertas, y la relación N a M entre postulantes y ofertas mediante la tabla asociativa <code>postulaciones</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, diseñamos un modelo relacional normalizado en 3FN. La tabla central es users con 3 roles. La relación entre postulantes y ofertas se resuelve con la tabla intermedia postulaciones, que tiene una restricción única compuesta para evitar que un usuario postule dos veces al mismo empleo."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>database/migrations/2026_01_01_000002_create_postulaciones_table.php</code> (líneas 16 a 24):
    <pre><code>$table->foreignId('oferta_id')->constrained('ofertas')->cascadeOnDelete();
$table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
$table->unique(['oferta_id', 'user_id']); // Restricción anti-duplicados</code></pre>
  </div>
</div>

<!-- PUNTO 2 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">2</span> Manual de Usuario</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es la guía ilustrada con capturas de pantalla reales que enseña a utilizar cada módulo de la plataforma según el rol del usuario.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    PDF: <code>docs/MANUAL_DE_USUARIO_EMPLEA_LOCAL.pdf</code> | Word: <code>docs/MANUAL_DE_USUARIO_EMPLEA_LOCAL.docx</code> | Markdown: <code>docs/MANUAL_DE_USUARIO.md</code> | Capturas: <code>docs/manual/screenshots/</code> (32 imágenes)
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Documenta las 32 vistas funcionales del sistema (visitantes, postulantes, empleadores y administrador), vinculando cada pantalla con la matriz de requerimientos (RF01 al RF20).
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, generamos un manual de usuario completo con 32 capturas reales en alta resolución. El manual está disponible en PDF listo para imprimir y en Word, detallando el flujo completo de cada rol y cómo se cumple cada requerimiento funcional."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre el archivo <code>docs/MANUAL_DE_USUARIO.md</code> y muestra el índice de las 32 vistas y el cuadro de requerimientos funcionales (RF01 - RF20).
  </div>
</div>

<!-- PUNTO 3 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">3</span> Descripción del Proyecto</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es la justificación, objetivo e impacto real de la plataforma en la provincia de Parinacochas.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    Archivo <code>README.md</code> en la raíz e informe técnico <code>docs/INFORME_FINAL.md</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Explica la problemática de desconexión e informalidad laboral en la provincia de Parinacochas (Ayacucho), y presenta a Emplea Local como una solución web autónoma en Laravel 12 con SQLite local para publicar vacantes auditadas y difundir becas técnicas.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, Emplea Local conecta el talento laboral y las empresas de Parinacochas (Coracora, Chumpi, Puquio). Su valor principal es la moderación obligatoria para evitar estafas y la difusión de becas técnicas, operando de manera ligera y autónoma sobre SQLite."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>README.md</code> (líneas 1 a 20) donde se resume el propósito, eslogan y arquitectura del proyecto.
  </div>
</div>

<div class="page-break"></div>

<!-- PUNTO 4 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">4</span> Modelos (Eloquent ORM)</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Son clases en PHP que representan las tablas de la base de datos y permiten consultar y guardar datos mediante programación orientada a objetos.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    Carpeta <code>app/Models/</code>: <code>User.php</code>, <code>Oferta.php</code>, <code>Postulacion.php</code>, <code>Oportunidad.php</code>, <code>Publicidad.php</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Define atributos permitidos (<code>$fillable</code>), conversiones de tipos (<code>casts</code>) y relaciones entre entidades (<code>belongsTo</code>, <code>hasMany</code>). Por ejemplo, una oferta pertenece a un usuario empleador y tiene muchas postulaciones.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, usamos Eloquent ORM para no escribir consultas SQL manuales. En User.php definimos los roles mediante constantes y métodos de ayuda como isPostulante(). En Oferta.php definimos las relaciones con User y Postulacion para obtener datos relacionados con código limpio."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>app/Models/Oferta.php</code> (líneas 35 a 47):
    <pre><code>public function user(): BelongsTo {
    return $this->belongsTo(User::class);
}
public function postulaciones(): HasMany {
    return $this->hasMany(Postulacion::class);
}</code></pre>
  </div>
</div>

<!-- PUNTO 5 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">5</span> Migraciones</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Son archivos de código PHP que funcionan como un control de versiones de la base de datos, construyendo las tablas automáticamente.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    Carpeta <code>database/migrations/</code>:
    <code>0001_..._create_users_table.php</code>, <code>2026_..._create_ofertas_table.php</code>, <code>2026_..._create_postulaciones_table.php</code>, etc.
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Crea la estructura física de la base de datos: nombres de columnas, tipos (string, text, date, decimal), llaves primarias autoincrementales, llaves foráneas con integridad referencial (<code>cascadeOnDelete</code>) e índices únicos.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, no creamos tablas a mano en phpMyAdmin. Con el comando 'php artisan migrate', Laravel genera todas las tablas con sus restricciones y llaves foráneas en SQLite de manera automática y reproducible."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>database/migrations/2026_01_01_000001_create_ofertas_table.php</code> (líneas 16 a 26):
    <pre><code>$table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
$table->string('titulo');
$table->text('descripcion');
$table->decimal('salario', 10, 2)->nullable();
$table->string('estado')->default('pendiente'); // pendiente | aprobado | rechazado</code></pre>
  </div>
</div>

<!-- PUNTO 6 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">6</span> Controladores</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Son las clases que reciben las peticiones del usuario, procesan la lógica con los modelos y devuelven una vista o un JSON.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    Carpeta <code>app/Http/Controllers/</code> (Web general), <code>app/Http/Controllers/Admin/</code> (Administración) y <code>app/Http/Controllers/Api/</code> (API REST).
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Aplica la lógica de negocio. Por ejemplo, <code>Admin\OfertaController@aprobar</code> cambia el estado de una oferta a "aprobado", y <code>PostulacionController@store</code> valida que el candidato no esté duplicado y guarda su postulación.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, separamos las responsabilidades en controladores específicos. Los controladores públicos atienden las búsquedas, los del empleador gestionan vacantes, y dentro de Admin/ tenemos los controladores de moderación y auditoría."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>app/Http/Controllers/Admin/OfertaController.php</code> (método <code>aprobar</code>):
    <pre><code>public function aprobar(Oferta $oferta) {
    $oferta->update(['estado' => Oferta::ESTADO_APROBADO]);
    return back()->with('success', __('Oferta aprobada correctamente.'));
}</code></pre>
  </div>
</div>

<div class="page-break"></div>

<!-- PUNTO 7 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">7</span> Vistas (Blade Templates)</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Son las pantallas de la interfaz gráfica construidas en HTML y el motor de plantillas Blade de Laravel (<code>.blade.php</code>).
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    Carpeta <code>resources/views/</code>:
    <code>layouts/app.blade.php</code> (plantilla maestra), <code>home.blade.php</code>, <code>ofertas/index.blade.php</code>, <code>dashboard/*.blade.php</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    <code>layouts/app.blade.php</code> contiene la cabecera, navbar, selector de idiomas y pie de página común. Las demás vistas heredan de ella con <code>@extends</code> y muestran condicionalmente opciones según el rol del usuario (<code>@auth</code>, <code>@if</code>).
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, usamos Blade junto con Bootstrap 5.3 y Tailwind. La vista maestra layouts/app.blade.php evita repetir código. La barra de navegación se adapta automáticamente: si es postulante muestra 'Mis postulaciones', si es empleador muestra 'Mis ofertas' y si es admin muestra los menús de moderación."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>resources/views/layouts/app.blade.php</code> (líneas 75 a 110) mostrando la barra de navegación condicional por rol.
  </div>
</div>

<!-- PUNTO 8 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">8</span> Rutas</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es el archivo que define las direcciones URL de la web y le indica a Laravel qué controlador debe atender cada una.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    Rutas web: <code>routes/web.php</code> | Rutas de la API: <code>routes/api.php</code> | Canales: <code>routes/channels.php</code>
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Agrupa las URLs según el nivel de acceso: rutas públicas (<code>/</code>, <code>/ofertas</code>), autenticación (<code>/login</code>), y grupos protegidos con prefijos como <code>/admin</code> o <code>/empleador</code> asegurados mediante middleware.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, en routes/web.php organizamos las URLs en grupos protegidos. Todas las rutas de empleadores llevan el prefijo /empleador y están blindadas por el middleware role:empleador. Nadie sin ese rol puede acceder a esas URLs."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>routes/web.php</code> y muestra las líneas 102 a 115 (grupo de rutas del empleador con su middleware).
  </div>
</div>

<!-- PUNTO 9 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">9</span> Middleware (Control de Roles y Filtros)</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es un filtro de seguridad que se ejecuta antes del controlador para verificar si el usuario tiene permiso de acceder a una sección.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    - <code>app/Http/Middleware/RoleMiddleware.php</code> (roles web)<br>
    - <code>app/Http/Middleware/ApiRoleMiddleware.php</code> (roles API)<br>
    - <code>app/Http/Middleware/SetLocale.php</code> (idioma)<br>
    - Registro en <code>bootstrap/app.php</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    <code>RoleMiddleware</code> comprueba si el usuario tiene sesión activa y si su columna <code>role</code> coincide con el rol autorizado (<code>admin</code>, <code>empleador</code>, <code>postulante</code>). Si no tiene permiso, corta la petición con un error HTTP <code>403 Forbidden</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, el control de acceso no se hace con simples 'if' en las vistas. Usamos RoleMiddleware, registrado con el alias 'role' en bootstrap/app.php. Si un postulante intenta entrar por URL a /admin/ofertas, el middleware lo intercepta y le responde con un error 403 de acceso prohibido."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>app/Http/Middleware/RoleMiddleware.php</code> (líneas 28 a 31):
    <pre><code>if (! in_array($user->role, $roles, true)) {
    abort(403, __('No tienes permiso para acceder a esta sección.'));
}</code></pre>
  </div>
</div>

<div class="page-break"></div>

<!-- PUNTO 10 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">10</span> API REST (Swagger / Postman)</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es una interfaz que permite a sistemas externos o apps móviles consumir datos en formato JSON. Swagger es una interfaz web para probarlos.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    - Rutas: <code>routes/api.php</code> | Controladores: <code>app/Http/Controllers/Api/</code><br>
    - Documentación: <code>docs/API_REST.md</code> | Colección Postman: <code>docs/postman/Emplea_Local_API.postman_collection.json</code><br>
    - <strong>Estado de Swagger UI:</strong> <span class="badge-tag badge-pending">PENDIENTE / NO INSTALADO</span> (documentado con Postman y Markdown bajo estándar REST).
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Ofrece endpoints públicos (<code>GET /api/ofertas</code>, <code>GET /api/oportunidades</code>) y privados protegidos con tokens de <strong>Laravel Sanctum</strong> (<code>POST /api/auth/login</code>, <code>POST /api/ofertas</code>), devolviendo un sobre JSON estructurado (<code>success</code>, <code>message</code>, <code>data</code>).
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, la API REST está 100% implementada en routes/api.php con tokens de Laravel Sanctum. No tenemos la interfaz visual Swagger instalada; en su lugar documentamos formalmente cada endpoint en docs/API_REST.md y entregamos la colección de Postman. Si se requiere Swagger, se instalaría con el paquete l5-swagger anotando los controladores."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>routes/api.php</code> (líneas 32 a 45 y 65 a 74) y muestra el archivo <code>docs/API_REST.md</code>.
  </div>
</div>

<!-- PUNTO 11 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">11</span> WebSocket (Tiempo Real)</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es una tecnología en tiempo real que permite enviar datos del servidor al navegador instantáneamente sin recargar la página (F5).
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    - Servidor: <strong>Laravel Reverb</strong> (<code>config/reverb.php</code>, <code>.env</code> <code>BROADCAST_CONNECTION=reverb</code>)<br>
    - Eventos PHP: <code>app/Events/PublicacionPublicada.php</code><br>
    - Cliente JS: <code>resources/js/realtime.js</code> (con <code>laravel-echo</code> y <code>pusher-js</code>)<br>
    - Canal: <code>routes/channels.php</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Cuando el administrador aprueba una oferta o publica una beca, Laravel dispara el evento <code>PublicacionPublicada</code> en el canal público <code>publicaciones</code>. El script <code>realtime.js</code> lo escucha e inserta la nueva tarjeta en la portada al instante.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, usamos Laravel Reverb, el servidor WebSocket nativo de Laravel 12. Al aprobar una oferta, el evento PublicacionPublicada emite un mensaje por el canal 'publicaciones'. En el frontend, laravel-echo recibe los datos y dibuja la tarjeta en la pantalla del usuario en tiempo real."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>app/Events/PublicacionPublicada.php</code> (métodos <code>broadcastOn</code> y <code>broadcastAs</code>) y <code>resources/js/realtime.js</code>.
  </div>
</div>

<!-- PUNTO 12 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">12</span> Idiomas (Español e Inglés)</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es la internacionalización (i18n) que permite traducir toda la plataforma entre español e inglés de manera dinámica.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    - Diccionarios: Carpeta <code>lang/</code> (<code>lang/es.json</code>, <code>lang/en.json</code>)<br>
    - Controlador: <code>app/Http/Controllers/LocaleController.php</code><br>
    - Middleware: <code>app/Http/Middleware/SetLocale.php</code><br>
    - Ruta: <code>POST /idioma/{locale}</code> en <code>routes/web.php</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Al pulsar "EN" o "ES" en la barra superior, <code>LocaleController</code> guarda la elección en sesión y en una cookie. El middleware <code>SetLocale</code> lee la cookie en cada petición y ejecuta <code>app()->setLocale($locale)</code>, traduciendo los textos con <code>{{ __('texto') }}</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, no tenemos textos fijos en HTML; todos usan la función __('clave'). Cuando el usuario cambia a inglés, la preferencia se guarda en una cookie para que, aunque cierre el navegador y vuelva más tarde, el sistema recuerde su idioma elegido."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>app/Http/Middleware/SetLocale.php</code> (líneas 23 a 35) y muestra el archivo <code>lang/en.json</code>.
  </div>
</div>

<div class="page-break"></div>

<!-- PUNTO 13 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">13</span> Archivo .env (Variables de Entorno)</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es el archivo de configuración donde se configuran los puertos, controladores y opciones del entorno sin modificar el código fuente.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    Archivo <code>.env</code> en la raíz (y plantilla de referencia <code>.env.example</code>).
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    Configura que la base de datos sea SQLite local (<code>DB_CONNECTION=sqlite</code>), que las sesiones vivan en base de datos (<code>SESSION_DRIVER=database</code>), que el servidor de tiempo real sea Reverb (<code>BROADCAST_CONNECTION=reverb</code>) y activa las cuentas demo locales.
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, el archivo .env desacopla la configuración del código fuente. Aquí indicamos que usamos SQLite local y Reverb para WebSockets. Por seguridad, el archivo .env nunca se sube a Git; para compartir el proyecto se utiliza .env.example."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>.env</code> y muestra las variables principales (líneas 1 a 10 y 23 a 38, cuidando de no mostrar contraseñas privadas).
  </div>
</div>

<!-- PUNTO 14 -->
<div class="point-card">
  <div class="point-title"><span class="point-badge">14</span> Despliegue en Docker</div>
  <div class="sub-item">
    <span class="sub-title">1. ¿Qué es?</span>
    Es la virtualización en contenedores para que la aplicación funcione exactamente igual en cualquier máquina sin instalaciones manuales.
  </div>
  <div class="sub-item">
    <span class="sub-title">2. ¿Dónde está?</span>
    <code>Dockerfile</code> y <code>docker-compose.yml</code> en la raíz, junto a la carpeta <code>docker/</code>.
  </div>
  <div class="sub-item">
    <span class="sub-title">3. ¿Qué hace?</span>
    <code>Dockerfile</code> usa compilación multietapa (Node 22 para assets Vite y PHP 8.3-FPM + Nginx). <code>docker-compose.yml</code> orquesta 4 contenedores:
    <code>app</code> (Laravel), <code>nginx</code> (puerto 8000), <code>reverb</code> (puerto 8080) y <code>queue</code> (procesador de colas).
  </div>
  <div class="sub-item">
    <span class="sub-title">4. ¿Qué debo decirle al profesor?</span>
    <div class="say-box">
      "Profesor, el proyecto está completamente dockerizado. Usamos docker-compose.yml para levantar 4 contenedores coordinados: la aplicación PHP, el servidor Nginx en el puerto 8000, Reverb en el 8080 y el worker de colas. La base SQLite y las imágenes se persisten mediante volúmenes."
    </div>
  </div>
  <div class="sub-item">
    <span class="sub-title">5. ¿Qué código debo mostrar?</span>
    Abre <code>docker-compose.yml</code> y muestra la definición de los 4 servicios (<code>services.app</code>, <code>services.nginx</code>, <code>services.reverb</code>, <code>services.queue</code>).
  </div>
</div>

<!-- 3. SECCIONES FINALES -->
<div class="page-break"></div>
<h1 class="section-header">Resumen de Funcionamiento y Preguntas de Exposición</h1>

<h2 class="section-header">Resumen de Cómo Funciona "Emplea Local"</h2>
<ol style="font-size:9.2pt; line-height: 1.6; padding-left: 20px;">
  <li><strong>Registro y Roles:</strong> Un usuario se registra como <em>Postulante</em> o <em>Empleador</em> (el Administrador se crea mediante seeders de seguridad).</li>
  <li><strong>Publicación de Ofertas:</strong> El Empleador crea una vacante con salario, requisitos y distrito. Nace en estado <code>pendiente</code>.</li>
  <li><strong>Moderación Administrativa:</strong> El Administrador ingresa a <code>/admin/ofertas</code>, revisa la oferta y la aprueba (RF06).</li>
  <li><strong>Tiempo Real (WebSockets):</strong> Al aprobarse, Reverb emite el evento <code>PublicacionPublicada</code> y la oferta aparece en la portada de los visitantes sin recargar la página.</li>
  <li><strong>Postulación:</strong> El Postulante revisa el empleo, adjunta un mensaje breve y envía su postulación (la base de datos evita postulaciones duplicadas con un constraint único).</li>
  <li><strong>Evaluación y Selección:</strong> El Empleador revisa al candidato en <code>/empleador/postulantes</code> y actualiza su estado (<em>En revisión</em>, <em>Aceptado</em>, <em>Rechazado</em>).</li>
</ol>

<h2 class="section-header">Explicación Sencilla de MVC con un Ejemplo Real</h2>
<p style="font-size:9.2pt;">Ejemplo: <strong>"Ver el detalle de una oferta laboral"</strong> (<code>/ofertas/1</code>):</p>
<ul style="font-size:9.2pt; line-height: 1.6; padding-left: 20px;">
  <li><strong>1. Ruta (<code>routes/web.php</code>):</strong> Recibe la petición HTTP <code>GET /ofertas/1</code> y la delega a <code>OfertaController@show</code>.</li>
  <li><strong>2. Controlador (<code>app/Http/Controllers/OfertaController.php</code>):</strong> El método <code>show</code> pide el registro al Modelo y llama a la Vista con <code>view('ofertas.show', compact('oferta'))</code>.</li>
  <li><strong>3. Modelo (<code>app/Models/Oferta.php</code>):</strong> Consulta en SQLite la vacante con sus datos y carga los datos de la empresa con la relación <code>$oferta->user</code>.</li>
  <li><strong>4. Vista (<code>resources/views/ofertas/show.blade.php</code>):</strong> Recibe el objeto e imprime el HTML con el título, salario, requisitos y botón "Postular".</li>
</ul>

<h2 class="section-header">10 Preguntas Probables del Docente con Respuestas Cortas</h2>

<div class="qa-card">
  <div class="qa-q">P1. ¿Por qué utilizaron SQLite y no MySQL o PostgreSQL?</div>
  <p class="qa-a">"Porque SQLite es un motor relacional embebido y autónomo que vive en un único archivo (<code>database/database.sqlite</code>). Permite ejecutar el sistema sin depender de servidores pesados como XAMPP o MySQL, manteniendo soporte completo para llaves foráneas."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P2. ¿Cómo evitan que un postulante aplique dos veces a la misma vacante?</div>
  <p class="qa-a">"A nivel de base de datos con un índice único compuesto: <code>$table->unique(['oferta_id', 'user_id'])</code> en la migración de postulaciones, y a nivel de controlador verificando con <code>Postulacion::where(...)->exists()</code>."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P3. ¿Dónde se definen y controlan los roles de usuario?</div>
  <p class="qa-a">"Se definen como constantes en el modelo <code>User.php</code> (<code>ROLE_ADMIN</code>, <code>ROLE_EMPLEADOR</code>, <code>ROLE_POSTULANTE</code>) y se validan en el middleware <code>RoleMiddleware.php</code>."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P4. ¿Por qué una oferta recién creada no se ve de inmediato en la portada?</div>
  <p class="qa-a">"Por la regla de negocio RF06. Toda vacante nueva entra en estado <code>pendiente</code> para que un Administrador la audite antes de hacerla pública, evitando avisos falsos."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P5. Si el servidor de WebSockets Reverb se detiene, ¿se cae la página web?</div>
  <p class="qa-a">"No. En <code>realtime.js</code> el cliente está programado con tolerancia a fallos. Si Reverb no responde, la web sigue operando normalmente mediante peticiones HTTP clásicas."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P6. ¿Para qué sirve el archivo .env.example y por qué no subimos el .env a Git?</div>
  <p class="qa-a">"El <code>.env</code> contiene claves privadas y credenciales de seguridad que nunca deben ser públicas. El <code>.env.example</code> sirve de plantilla para que otros desarrolladores configuren su entorno."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P7. ¿Cómo protegieron la API REST?</div>
  <p class="qa-a">"Con <strong>Laravel Sanctum</strong>. El cliente obtiene un token Bearer al iniciar sesión en <code>POST /api/auth/login</code> y debe adjuntarlo en la cabecera <code>Authorization</code> para acceder a rutas protegidas."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P8. ¿Cómo recuerda el sistema el idioma si el usuario cierra el navegador?</div>
  <p class="qa-a">"Porque <code>LocaleController</code> guarda el idioma tanto en la sesión de PHP como en una cookie de larga duración. Al volver, el middleware <code>SetLocale</code> lee la cookie y restablece el idioma."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P9. ¿Qué ventaja tiene usar Docker Compose con 4 contenedores en vez de uno solo?</div>
  <p class="qa-a">"Aplica el principio de microservicios: Nginx atiende peticiones HTTP y estáticos, PHP-FPM ejecuta el backend, Reverb mantiene conexiones WebSocket abiertas y el worker procesa colas sin bloquear la web."</p>
</div>

<div class="qa-card">
  <div class="qa-q">P10. ¿Qué diferencia hay entre una vista clásica HTML y una plantilla Blade?</div>
  <p class="qa-a">"Blade permite heredar layouts (<code>@extends</code>), usar directivas condicionales de autenticación (<code>@auth</code>, <code>@role</code>), proteger automáticamente contra ataques XSS (<code>{{ $var }}</code>) e integrar traducciones."</p>
</div>

<div class="page-break"></div>
<h2 class="section-header">Lista de Archivos Exactos para Practicar Abrir en VS Code</h2>
<p style="font-size:9.2pt;">Practica abrirlos rápidamente con <code>Ctrl + P</code> antes de entrar a la evaluación:</p>

<table class="data-table">
  <thead>
    <tr>
      <th style="width: 40px;">N°</th>
      <th style="width: 250px;">Ruta en el Proyecto</th>
      <th>Tema que Demuestra</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1</td><td><code>routes/web.php</code></td><td>Rutas protegidas con prefijos y middleware de roles</td></tr>
    <tr><td>2</td><td><code>routes/api.php</code></td><td>Endpoints REST públicos y protegidos con Sanctum</td></tr>
    <tr><td>3</td><td><code>app/Http/Middleware/RoleMiddleware.php</code></td><td>Filtro de seguridad que bloquea con HTTP 403</td></tr>
    <tr><td>4</td><td><code>bootstrap/app.php</code></td><td>Registro de rutas, middleware 'role' y manejo de excepciones</td></tr>
    <tr><td>5</td><td><code>app/Models/Oferta.php</code></td><td>Modelo Eloquent y relaciones belongsTo / hasMany</td></tr>
    <tr><td>6</td><td><code>app/Models/User.php</code></td><td>Constantes de rol (admin, empleador, postulante)</td></tr>
    <tr><td>7</td><td><code>database/migrations/2026_01_01_000002_create_postulaciones_table.php</code></td><td>Llaves foráneas y constraint UNIQUE anti-duplicados</td></tr>
    <tr><td>8</td><td><code>app/Http/Controllers/Admin/OfertaController.php</code></td><td>Controlador de moderación y aprobación de ofertas</td></tr>
    <tr><td>9</td><td><code>app/Events/PublicacionPublicada.php</code></td><td>Evento de WebSocket con ShouldBroadcastNow</td></tr>
    <tr><td>10</td><td><code>resources/js/realtime.js</code></td><td>Cliente frontend con Echo y Pusher para tiempo real</td></tr>
    <tr><td>11</td><td><code>app/Http/Middleware/SetLocale.php</code></td><td>Detección de idioma por cookie y cambio dinámico</td></tr>
    <tr><td>12</td><td><code>docker-compose.yml</code></td><td>Orquestación de 4 contenedores (app, nginx, reverb, queue)</td></tr>
    <tr><td>13</td><td><code>docs/MANUAL_DE_USUARIO_EMPLEA_LOCAL.pdf</code></td><td>Manual oficial con 32 capturas reales de pantalla</td></tr>
    <tr><td>14</td><td><code>docs/DIAGRAMA_ENTIDAD_RELACION_EMPLEA_LOCAL.pdf</code></td><td>Diagrama DER normalizado con matriz de cardinalidad</td></tr>
  </tbody>
</table>

<p style="text-align: center; color: #64748b; font-size: 8.5pt; margin-top: 30px;">
  Guía de sustentación oficial preparada para el proyecto <strong>Emplea Local</strong> (Parinacochas, Ayacucho) · 2026.
</p>

</body>
</html>`;
}

async function run() {
    console.log('Generando archivo HTML para la guía...');
    const htmlContent = generateHtml();
    fs.writeFileSync(OUTPUT_HTML, htmlContent, 'utf8');
    console.log(`HTML generado en: ${OUTPUT_HTML}`);

    console.log('Compilando PDF con Microsoft Edge Headless...');
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const tempProfile = path.join(__dirname, '..', 'temp_guide_pdf_profile');
    if (!fs.existsSync(tempProfile)) fs.mkdirSync(tempProfile, { recursive: true });

    const proc = spawn(edgePath, [
        '--headless=new',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--user-data-dir=${tempProfile}`,
        `--print-to-pdf=${OUTPUT_PDF}`,
        OUTPUT_HTML
    ]);

    await new Promise((resolve, reject) => {
        proc.on('close', code => {
            if (code === 0) resolve();
            else reject(new Error(`Edge salió con código ${code}`));
        });
        proc.on('error', reject);
    });

    try { fs.rmSync(tempProfile, { recursive: true, force: true }); } catch {}

    if (fs.existsSync(OUTPUT_PDF)) {
        const stats = fs.statSync(OUTPUT_PDF);
        console.log(`¡PDF generado con éxito! Tamaño: ${stats.size} bytes`);
        console.log(`Ruta final local: ${OUTPUT_PDF}`);

        // Copiar a la carpeta de artefactos de conversación
        fs.copyFileSync(OUTPUT_PDF, ARTIFACT_PDF);
        console.log(`Copia guardada en artefactos: ${ARTIFACT_PDF}`);
    } else {
        throw new Error('El archivo PDF no fue creado.');
    }
}

run().catch(err => {
    console.error('Error generando PDF de la guía:', err);
    process.exit(1);
});
