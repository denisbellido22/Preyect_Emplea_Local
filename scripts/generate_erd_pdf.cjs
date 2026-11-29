const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const OUTPUT_HTML = path.join(__dirname, '..', 'docs', 'erd_print.html');
const OUTPUT_PDF = path.join(__dirname, '..', 'docs', 'DIAGRAMA_ENTIDAD_RELACION_EMPLEA_LOCAL.pdf');
const ARTIFACT_PDF = 'C:\\Users\\ASUS\\.gemini\\antigravity\\brain\\3f47c025-b3a1-4d01-bea9-2270e97bf22f\\DIAGRAMA_ENTIDAD_RELACION_EMPLEA_LOCAL.pdf';

function generateHtml() {
    return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Diagrama Entidad-Relación — Emplea Local</title>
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

  @page landscape-section {
    size: A4 landscape;
    margin: 1.2cm 1.2cm;
  }

  .landscape {
    page: landscape-section;
    page-break-before: always;
  }

  * { box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    background: #fff;
    line-height: 1.45;
    font-size: 10pt;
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
    font-size: 32pt;
    font-weight: 800;
    line-height: 1.15;
    margin: 10px 0;
  }
  .cover-subtitle {
    font-size: 16pt;
    font-weight: 300;
    color: #99f6e4;
    margin-bottom: 20px;
  }
  .cover-desc {
    font-size: 11.5pt;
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
    font-size: 17pt;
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

  .alert-box {
    background: #f0fdfa;
    border-left: 4px solid #0f766e;
    padding: 10px 14px;
    margin: 12px 0;
    border-radius: 4px;
    font-size: 9.5pt;
    color: #115e59;
  }

  /* TABLAS DE DICCIONARIO */
  table.data-table {
    width: 100%;
    border-collapse: collapse;
    margin: 10px 0 18px 0;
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

  .badge-pk {
    background: #fef3c7;
    color: #92400e;
    padding: 2px 6px;
    border-radius: 3px;
    font-weight: 700;
    font-size: 7.5pt;
  }
  .badge-fk {
    background: #e0f2fe;
    color: #0369a1;
    padding: 2px 6px;
    border-radius: 3px;
    font-weight: 700;
    font-size: 7.5pt;
  }
  .badge-nn {
    background: #f1f5f9;
    color: #475569;
    padding: 2px 6px;
    border-radius: 3px;
    font-size: 7.5pt;
  }

  /* CONTENEDOR DEL DIAGRAMA SVG */
  .diagram-wrapper {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 16px;
    margin: 14px 0 20px 0;
    box-shadow: 0 1px 4px rgba(0,0,0,0.05);
    text-align: center;
  }
  .diagram-svg {
    width: 100%;
    max-width: 1050px;
    height: auto;
    display: inline-block;
  }
</style>
</head>
<body>

<!-- 1. PORTADA -->
<div class="cover-page">
  <div class="cover-header">
    <div class="cover-badge">Modelo de Datos & Arquitectura Relacional · SQLite</div>
    <div class="cover-title">EMPLEA LOCAL</div>
    <div class="cover-subtitle">Diagrama de Entidad - Relación (DER / ERD) y Diccionario de Datos</div>
  </div>

  <div class="cover-body">
    <div class="cover-desc">
      Especificación técnica del modelo relacional de la plataforma web <strong>Emplea Local</strong> (Parinacochas, Ayacucho). Comprende las entidades de usuarios y control de acceso (RBAC), ofertas de empleo, postulaciones y candidatos, programas de oportunidades/becas, banners publicitarios y sesiones de usuario.
    </div>
  </div>

  <div class="cover-meta">
    <table>
      <tr>
        <td class="label">Sistema:</td>
        <td>Emplea Local — Plataforma de Oportunidades Laborales y Formativas</td>
      </tr>
      <tr>
        <td class="label">Motor de BD:</td>
        <td>SQLite 3 (Embebida local con llaves foráneas e integridad referencial)</td>
      </tr>
      <tr>
        <td class="label">Entidades Principales:</td>
        <td>users, ofertas, postulaciones, oportunidades, publicidades, sessions, password_reset_tokens</td>
      </tr>
      <tr>
        <td class="label">Framework:</td>
        <td>Laravel 12 (Eloquent ORM & Migrations)</td>
      </tr>
      <tr>
        <td class="label">Fecha / Versión:</td>
        <td>Noviembre de 2026 · Versión Técnica 1.0</td>
      </tr>
    </table>
  </div>
</div>

<!-- 2. DIAGRAMA VISUAL EN FORMATO APALANCADO / LANDSCAPE -->
<div class="landscape">
  <h1 class="section-header" style="margin-top:0;">1. Diagrama de Entidad - Relación (Visual ERD)</h1>
  <p style="font-size:9pt; color:#475569; margin-bottom: 12px;">
    Representación gráfica de las tablas, atributos clave, tipos de datos y relaciones de cardinalidad (Notación Crow's Foot / Pata de Gallo).
  </p>

  <div class="diagram-wrapper">
    <svg class="diagram-svg" viewBox="0 0 1120 720" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.08"/>
        </filter>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f766e"/>
        </marker>
        <marker id="dot" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6">
          <circle cx="5" cy="5" r="3" fill="#0f766e"/>
        </marker>
      </defs>

      <!-- LINEAS CONECTORES ENTRE TABLAS -->
      <!-- USERS (430, 200) -> OFERTAS (750, 70) -->
      <path d="M 640 180 L 710 180 L 710 130 L 780 130" fill="none" stroke="#0f766e" stroke-width="2.5" />
      <text x="650" y="172" font-size="11" font-weight="bold" fill="#0f766e">1</text>
      <text x="765" y="124" font-size="11" font-weight="bold" fill="#0f766e">0..N</text>

      <!-- OFERTAS (905, 330) -> POSTULACIONES (905, 430) -->
      <path d="M 905 330 L 905 430" fill="none" stroke="#0284c7" stroke-width="2.5" />
      <text x="915" y="350" font-size="11" font-weight="bold" fill="#0284c7">1</text>
      <text x="915" y="420" font-size="11" font-weight="bold" fill="#0284c7">0..N</text>

      <!-- USERS (640, 310) -> POSTULACIONES (780, 520) -->
      <path d="M 640 310 L 710 310 L 710 520 L 780 520" fill="none" stroke="#0284c7" stroke-width="2.5" />
      <text x="650" y="302" font-size="11" font-weight="bold" fill="#0284c7">1</text>
      <text x="765" y="512" font-size="11" font-weight="bold" fill="#0284c7">0..N</text>

      <!-- USERS (370, 160) -> PUBLICIDADES (270, 160) -->
      <path d="M 370 160 L 270 160" fill="none" stroke="#d97706" stroke-width="2.5" />
      <text x="355" y="152" font-size="11" font-weight="bold" fill="#d97706">1</text>
      <text x="280" y="152" font-size="11" font-weight="bold" fill="#d97706">0..N</text>

      <!-- USERS (370, 320) -> OPORTUNIDADES (270, 470) -->
      <path d="M 370 320 L 320 320 L 320 470 L 270 470" fill="none" stroke="#16a34a" stroke-width="2.5" />
      <text x="350" y="312" font-size="11" font-weight="bold" fill="#16a34a">0..1</text>
      <text x="280" y="462" font-size="11" font-weight="bold" fill="#16a34a">0..N</text>

      <!-- USERS (505, 460) -> SESSIONS (505, 540) -->
      <path d="M 505 460 L 505 540" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4" />
      <text x="515" y="480" font-size="11" font-weight="bold" fill="#64748b">1</text>
      <text x="515" y="530" font-size="11" font-weight="bold" fill="#64748b">0..N</text>


      <!-- TABLA 1: USERS (ENTIDAD CENTRAL) -->
      <g filter="url(#shadow)">
        <rect x="370" y="40" width="270" height="420" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
        <rect x="370" y="40" width="270" height="34" rx="8" fill="#0f766e"/>
        <text x="505" y="63" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">USERS</text>
        
        <!-- Columnas -->
        <g font-size="10.5" font-family="monospace">
          <text x="382" y="94" font-weight="bold" fill="#92400e">[PK] id</text><text x="560" y="94" fill="#64748b">BIGINT</text>
          <text x="382" y="116" fill="#1e293b">name</text><text x="560" y="116" fill="#64748b">VARCHAR(255)</text>
          <text x="382" y="138" font-weight="bold" fill="#0369a1">[UQ] email</text><text x="560" y="138" fill="#64748b">VARCHAR(255)</text>
          <text x="382" y="160" fill="#64748b">email_verified_at</text><text x="560" y="160" fill="#64748b">TIMESTAMP</text>
          <text x="382" y="182" fill="#1e293b">password</text><text x="560" y="182" fill="#64748b">VARCHAR(255)</text>
          <text x="382" y="204" font-weight="bold" fill="#0f766e">role</text><text x="560" y="204" fill="#64748b">VARCHAR(50)</text>
          <text x="382" y="226" fill="#64748b">nombres</text><text x="560" y="226" fill="#64748b">VARCHAR(255)</text>
          <text x="382" y="248" fill="#64748b">apellidos</text><text x="560" y="248" fill="#64748b">VARCHAR(255)</text>
          <text x="382" y="270" fill="#64748b">dni</text><text x="560" y="270" fill="#64748b">VARCHAR(20)</text>
          <text x="382" y="292" fill="#64748b">telefono</text><text x="560" y="292" fill="#64748b">VARCHAR(20)</text>
          <text x="382" y="314" fill="#64748b">distrito</text><text x="560" y="314" fill="#64748b">VARCHAR(100)</text>
          <text x="382" y="336" fill="#64748b">profesion</text><text x="560" y="336" fill="#64748b">VARCHAR(255)</text>
          <text x="382" y="358" fill="#64748b">experiencia</text><text x="560" y="358" fill="#64748b">TEXT</text>
          <text x="382" y="380" fill="#64748b">empresa</text><text x="560" y="380" fill="#64748b">VARCHAR(255)</text>
          <text x="382" y="402" fill="#64748b">descripcion</text><text x="560" y="402" fill="#64748b">TEXT</text>
          <text x="382" y="424" fill="#64748b">remember_token</text><text x="560" y="424" fill="#64748b">VARCHAR(100)</text>
          <text x="382" y="446" fill="#64748b">timestamps</text><text x="560" y="446" fill="#64748b">DATETIME</text>
        </g>
      </g>

      <!-- TABLA 2: OFERTAS (EMPLEOS) -->
      <g filter="url(#shadow)">
        <rect x="780" y="40" width="250" height="290" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
        <rect x="780" y="40" width="250" height="34" rx="8" fill="#0f766e"/>
        <text x="905" y="63" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">OFERTAS</text>

        <g font-size="10.5" font-family="monospace">
          <text x="792" y="94" font-weight="bold" fill="#92400e">[PK] id</text><text x="955" y="94" fill="#64748b">BIGINT</text>
          <text x="792" y="116" font-weight="bold" fill="#0369a1">[FK] user_id</text><text x="955" y="116" fill="#64748b">BIGINT</text>
          <text x="792" y="138" fill="#1e293b">titulo</text><text x="955" y="138" fill="#64748b">VARCHAR(255)</text>
          <text x="792" y="160" fill="#1e293b">descripcion</text><text x="955" y="160" fill="#64748b">TEXT</text>
          <text x="792" y="182" fill="#64748b">requisitos</text><text x="955" y="182" fill="#64748b">TEXT</text>
          <text x="792" y="204" fill="#1e293b">lugar</text><text x="955" y="204" fill="#64748b">VARCHAR(255)</text>
          <text x="792" y="226" fill="#1e293b">tipo_trabajo</text><text x="955" y="226" fill="#64748b">VARCHAR(100)</text>
          <text x="792" y="248" fill="#64748b">salario</text><text x="955" y="248" fill="#64748b">DECIMAL(10,2)</text>
          <text x="792" y="270" fill="#64748b">fecha_limite</text><text x="955" y="270" fill="#64748b">DATE</text>
          <text x="792" y="292" font-weight="bold" fill="#d97706">estado</text><text x="955" y="292" fill="#64748b">VARCHAR(50)</text>
          <text x="792" y="314" fill="#64748b">timestamps</text><text x="955" y="314" fill="#64748b">DATETIME</text>
        </g>
      </g>

      <!-- TABLA 3: POSTULACIONES (ENTIDAD ASOCIATIVA) -->
      <g filter="url(#shadow)">
        <rect x="780" y="430" width="250" height="190" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <rect x="780" y="430" width="250" height="34" rx="8" fill="#0284c7"/>
        <text x="905" y="453" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">POSTULACIONES</text>

        <g font-size="10.5" font-family="monospace">
          <text x="792" y="484" font-weight="bold" fill="#92400e">[PK] id</text><text x="955" y="484" fill="#64748b">BIGINT</text>
          <text x="792" y="506" font-weight="bold" fill="#0369a1">[FK] oferta_id</text><text x="955" y="506" fill="#64748b">BIGINT</text>
          <text x="792" y="528" font-weight="bold" fill="#0369a1">[FK] user_id</text><text x="955" y="528" fill="#64748b">BIGINT</text>
          <text x="792" y="550" font-weight="bold" fill="#0284c7">estado</text><text x="955" y="550" fill="#64748b">VARCHAR(50)</text>
          <text x="792" y="572" fill="#64748b">mensaje</text><text x="955" y="572" fill="#64748b">TEXT</text>
          <text x="792" y="594" fill="#64748b">timestamps</text><text x="955" y="594" fill="#64748b">DATETIME</text>
        </g>
      </g>

      <!-- TABLA 4: PUBLICIDADES -->
      <g filter="url(#shadow)">
        <rect x="20" y="40" width="250" height="230" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
        <rect x="20" y="40" width="250" height="34" rx="8" fill="#d97706"/>
        <text x="145" y="63" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">PUBLICIDADES</text>

        <g font-size="10.5" font-family="monospace">
          <text x="32" y="94" font-weight="bold" fill="#92400e">[PK] id</text><text x="195" y="94" fill="#64748b">BIGINT</text>
          <text x="32" y="116" font-weight="bold" fill="#0369a1">[FK] user_id</text><text x="195" y="116" fill="#64748b">BIGINT</text>
          <text x="32" y="138" fill="#1e293b">titulo</text><text x="195" y="138" fill="#64748b">VARCHAR(255)</text>
          <text x="32" y="160" fill="#1e293b">descripcion</text><text x="195" y="160" fill="#64748b">TEXT</text>
          <text x="32" y="182" fill="#64748b">imagen</text><text x="195" y="182" fill="#64748b">VARCHAR(255)</text>
          <text x="32" y="204" fill="#64748b">fecha_inicio</text><text x="195" y="204" fill="#64748b">DATE</text>
          <text x="32" y="226" fill="#64748b">fecha_fin</text><text x="195" y="226" fill="#64748b">DATE</text>
          <text x="32" y="248" font-weight="bold" fill="#d97706">estado</text><text x="195" y="248" fill="#64748b">VARCHAR(50)</text>
        </g>
      </g>

      <!-- TABLA 5: OPORTUNIDADES (BECAS Y CURSOS) -->
      <g filter="url(#shadow)">
        <rect x="20" y="350" width="250" height="270" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
        <rect x="20" y="350" width="250" height="34" rx="8" fill="#16a34a"/>
        <text x="145" y="373" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">OPORTUNIDADES</text>

        <g font-size="10.5" font-family="monospace">
          <text x="32" y="404" font-weight="bold" fill="#92400e">[PK] id</text><text x="195" y="404" fill="#64748b">BIGINT</text>
          <text x="32" y="426" font-weight="bold" fill="#0369a1">[FK] user_id</text><text x="195" y="426" fill="#64748b">BIGINT</text>
          <text x="32" y="448" fill="#1e293b">titulo</text><text x="195" y="448" fill="#64748b">VARCHAR(255)</text>
          <text x="32" y="470" font-weight="bold" fill="#16a34a">tipo</text><text x="195" y="470" fill="#64748b">VARCHAR(50)</text>
          <text x="32" y="492" fill="#1e293b">descripcion</text><text x="195" y="492" fill="#64748b">TEXT</text>
          <text x="32" y="514" fill="#64748b">institucion</text><text x="195" y="514" fill="#64748b">VARCHAR(255)</text>
          <text x="32" y="536" fill="#64748b">fecha</text><text x="195" y="536" fill="#64748b">DATE</text>
          <text x="32" y="558" fill="#64748b">lugar</text><text x="195" y="558" fill="#64748b">VARCHAR(255)</text>
          <text x="32" y="580" fill="#64748b">enlace</text><text x="195" y="580" fill="#64748b">VARCHAR(255)</text>
          <text x="32" y="602" font-weight="bold" fill="#16a34a">estado</text><text x="195" y="602" fill="#64748b">VARCHAR(50)</text>
        </g>
      </g>

      <!-- TABLA 6: SESSIONS (SISTEMA) -->
      <g filter="url(#shadow)">
        <rect x="370" y="540" width="270" height="150" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
        <rect x="370" y="540" width="270" height="30" rx="8" fill="#64748b"/>
        <text x="505" y="560" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle">SESSIONS</text>

        <g font-size="10" font-family="monospace">
          <text x="382" y="590" font-weight="bold" fill="#92400e">[PK] id</text><text x="560" y="590" fill="#64748b">VARCHAR(255)</text>
          <text x="382" y="612" font-weight="bold" fill="#0369a1">[FK] user_id</text><text x="560" y="612" fill="#64748b">BIGINT</text>
          <text x="382" y="634" fill="#64748b">ip_address</text><text x="560" y="634" fill="#64748b">VARCHAR(45)</text>
          <text x="382" y="656" fill="#64748b">user_agent</text><text x="560" y="656" fill="#64748b">TEXT</text>
          <text x="382" y="678" fill="#64748b">last_activity</text><text x="560" y="678" fill="#64748b">INTEGER</text>
        </g>
      </g>
    </svg>
  </div>
</div>

<!-- 3. DICCIONARIO DE DATOS DETALLADO -->
<div class="page-break"></div>
<h1 class="section-header">2. Diccionario de Datos del Sistema</h1>

<p>
  A continuación se detalla la estructura física, restricciones de integridad y descripción funcional de cada una de las tablas del sistema <strong>Emplea Local</strong>:
</p>

<!-- TABLA USERS -->
<h2 class="section-header">2.1. Tabla: <code>users</code> (Usuarios y Perfiles)</h2>
<p style="font-size:9pt; color:#475569;">
  Almacena las cuentas maestras de acceso y los datos de perfil para los tres roles del sistema (Postulante, Empleador y Administrador).
</p>
<table class="data-table">
  <thead>
    <tr>
      <th style="width: 140px;">Campo</th>
      <th style="width: 110px;">Tipo de Dato</th>
      <th style="width: 65px;">Nulo</th>
      <th style="width: 65px;">Llave</th>
      <th>Descripción y Valores Permitidos</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-pk">PK</span></td>
      <td>Identificador único autoincremental del usuario.</td>
    </tr>
    <tr>
      <td><code>name</code></td>
      <td>VARCHAR(255)</td>
      <td>NO</td>
      <td>-</td>
      <td>Nombre completo visible o razón social corporativa.</td>
    </tr>
    <tr>
      <td><code>email</code></td>
      <td>VARCHAR(255)</td>
      <td>NO</td>
      <td><span class="badge-nn">UNIQUE</span></td>
      <td>Correo electrónico único de autenticación.</td>
    </tr>
    <tr>
      <td><code>email_verified_at</code></td>
      <td>TIMESTAMP</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Fecha y hora en que se verificó el correo (RF09/RF20).</td>
    </tr>
    <tr>
      <td><code>password</code></td>
      <td>VARCHAR(255)</td>
      <td>NO</td>
      <td>-</td>
      <td>Hash criptográfico de la contraseña (Bcrypt / Argon2).</td>
    </tr>
    <tr>
      <td><code>role</code></td>
      <td>VARCHAR(50)</td>
      <td>NO</td>
      <td>-</td>
      <td>Rol en la plataforma: <code>admin</code>, <code>empleador</code>, <code>postulante</code>.</td>
    </tr>
    <tr>
      <td><code>nombres</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Nombres propios del usuario.</td>
    </tr>
    <tr>
      <td><code>apellidos</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Apellidos paterno y materno.</td>
    </tr>
    <tr>
      <td><code>dni</code></td>
      <td>VARCHAR(20)</td>
      <td>SÍ</td>
      <td><span class="badge-nn">UNIQUE</span></td>
      <td>Documento Nacional de Identidad (Postulantes).</td>
    </tr>
    <tr>
      <td><code>telefono</code></td>
      <td>VARCHAR(20)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Número telefónico o celular de contacto directo.</td>
    </tr>
    <tr>
      <td><code>distrito</code></td>
      <td>VARCHAR(100)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Distrito de residencia en Parinacochas (Coracora, Chumpi, etc.).</td>
    </tr>
    <tr>
      <td><code>profesion</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Ocupación técnica o carrera profesional del postulante.</td>
    </tr>
    <tr>
      <td><code>experiencia</code></td>
      <td>TEXT</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Resumen curricular y años de trayectoria laboral.</td>
    </tr>
    <tr>
      <td><code>empresa</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Razón social o nombre comercial del empleador.</td>
    </tr>
    <tr>
      <td><code>descripcion</code></td>
      <td>TEXT</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Reseña descriptiva del negocio o presentación del candidato.</td>
    </tr>
    <tr>
      <td><code>created_at / updated_at</code></td>
      <td>TIMESTAMP</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Auditoría temporal de creación y modificación.</td>
    </tr>
  </tbody>
</table>

<!-- TABLA OFERTAS -->
<h2 class="section-header">2.2. Tabla: <code>ofertas</code> (Ofertas Laborales)</h2>
<p style="font-size:9pt; color:#475569;">
  Registra las convocatorias de empleo creadas por los empleadores y supervisadas por el administrador.
</p>
<table class="data-table">
  <thead>
    <tr>
      <th style="width: 140px;">Campo</th>
      <th style="width: 110px;">Tipo de Dato</th>
      <th style="width: 65px;">Nulo</th>
      <th style="width: 65px;">Llave</th>
      <th>Descripción y Valores Permitidos</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-pk">PK</span></td>
      <td>Identificador autoincremental de la vacante.</td>
    </tr>
    <tr>
      <td><code>user_id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-fk">FK</span></td>
      <td>Referencia al empleador publicador (<code>users.id</code> - Cascade Delete).</td>
    </tr>
    <tr>
      <td><code>titulo</code></td>
      <td>VARCHAR(255)</td>
      <td>NO</td>
      <td>-</td>
      <td>Puesto u ocupación solicitada (ej. Albañil, Administrador).</td>
    </tr>
    <tr>
      <td><code>descripcion</code></td>
      <td>TEXT</td>
      <td>NO</td>
      <td>-</td>
      <td>Detalle de tareas, funciones y responsabilidades del puesto.</td>
    </tr>
    <tr>
      <td><code>requisitos</code></td>
      <td>TEXT</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Años de experiencia requerida, títulos técnicos o certificados.</td>
    </tr>
    <tr>
      <td><code>lugar</code></td>
      <td>VARCHAR(255)</td>
      <td>NO</td>
      <td>-</td>
      <td>Distrito o localidad geográfica donde se ejecuta el trabajo.</td>
    </tr>
    <tr>
      <td><code>tipo_trabajo</code></td>
      <td>VARCHAR(100)</td>
      <td>NO</td>
      <td>-</td>
      <td>Modalidad: Tiempo completo, Medio tiempo, Por horas, Temporal.</td>
    </tr>
    <tr>
      <td><code>salario</code></td>
      <td>DECIMAL(10,2)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Remuneración estimada en Soles (S/.) o nulo si es a convenir.</td>
    </tr>
    <tr>
      <td><code>fecha_limite</code></td>
      <td>DATE</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Fecha de cierre de la convocatoria.</td>
    </tr>
    <tr>
      <td><code>estado</code></td>
      <td>VARCHAR(50)</td>
      <td>NO</td>
      <td>-</td>
      <td>Estado de moderación: <code>pendiente</code>, <code>aprobado</code>, <code>rechazado</code>.</td>
    </tr>
  </tbody>
</table>

<div class="page-break"></div>

<!-- TABLA POSTULACIONES -->
<h2 class="section-header">2.3. Tabla: <code>postulaciones</code> (Intermediación Laboral)</h2>
<p style="font-size:9pt; color:#475569;">
  Entidad asociativa que vincula a un postulante con una oferta laboral específica.
</p>
<table class="data-table">
  <thead>
    <tr>
      <th style="width: 140px;">Campo</th>
      <th style="width: 110px;">Tipo de Dato</th>
      <th style="width: 65px;">Nulo</th>
      <th style="width: 65px;">Llave</th>
      <th>Descripción y Valores Permitidos</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-pk">PK</span></td>
      <td>Identificador único de la postulación.</td>
    </tr>
    <tr>
      <td><code>oferta_id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-fk">FK</span></td>
      <td>Referencia a la vacante aplicada (<code>ofertas.id</code> - Cascade Delete).</td>
    </tr>
    <tr>
      <td><code>user_id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-fk">FK</span></td>
      <td>Referencia al candidato postulante (<code>users.id</code> - Cascade Delete).</td>
    </tr>
    <tr>
      <td><code>estado</code></td>
      <td>VARCHAR(50)</td>
      <td>NO</td>
      <td>-</td>
      <td>Fase de selección: <code>pendiente</code>, <code>revisada</code>, <code>aceptada</code>, <code>rechazada</code>.</td>
    </tr>
    <tr>
      <td><code>mensaje</code></td>
      <td>TEXT</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Carta o mensaje breve de motivación del candidato.</td>
    </tr>
  </tbody>
</table>
<div class="alert-box">
  <strong>Restricción de Integridad (RF10):</strong> <code>UNIQUE(oferta_id, user_id)</code> — Un usuario solo puede postular una vez a la misma vacante, evitando registros duplicados o spam.
</div>

<!-- TABLA OPORTUNIDADES -->
<h2 class="section-header">2.4. Tabla: <code>oportunidades</code> (Becas y Cursos)</h2>
<p style="font-size:9pt; color:#475569;">
  Programas de formación, becas técnicas, talleres y ferias de orientación vocacional.
</p>
<table class="data-table">
  <thead>
    <tr>
      <th style="width: 140px;">Campo</th>
      <th style="width: 110px;">Tipo de Dato</th>
      <th style="width: 65px;">Nulo</th>
      <th style="width: 65px;">Llave</th>
      <th>Descripción y Valores Permitidos</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-pk">PK</span></td>
      <td>Identificador de la oportunidad formativa.</td>
    </tr>
    <tr>
      <td><code>user_id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>SÍ</td>
      <td><span class="badge-fk">FK</span></td>
      <td>Administrador que registró la oportunidad (<code>users.id</code> - Null on Delete).</td>
    </tr>
    <tr>
      <td><code>titulo</code></td>
      <td>VARCHAR(255)</td>
      <td>NO</td>
      <td>-</td>
      <td>Nombre del curso, taller o beca de estudios.</td>
    </tr>
    <tr>
      <td><code>tipo</code></td>
      <td>VARCHAR(50)</td>
      <td>NO</td>
      <td>-</td>
      <td>Categoría: <code>beca</code>, <code>charla</code>, <code>capacitacion</code>, <code>curso</code>, <code>evento</code>.</td>
    </tr>
    <tr>
      <td><code>descripcion</code></td>
      <td>TEXT</td>
      <td>NO</td>
      <td>-</td>
      <td>Objetivos formativos y requisitos de acceso.</td>
    </tr>
    <tr>
      <td><code>institucion</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Entidad educativa u organismo gubernamental patrocinador.</td>
    </tr>
    <tr>
      <td><code>fecha</code></td>
      <td>DATE</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Fecha programada del evento o límite de postulación.</td>
    </tr>
    <tr>
      <td><code>lugar</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Distrito o modalidad (Virtual / Presencial).</td>
    </tr>
    <tr>
      <td><code>enlace</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Enlace web oficial para registro externo.</td>
    </tr>
    <tr>
      <td><code>imagen</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Ruta local del afiche promocional almacenado.</td>
    </tr>
    <tr>
      <td><code>estado</code></td>
      <td>VARCHAR(50)</td>
      <td>NO</td>
      <td>-</td>
      <td>Estado de visibilidad: <code>publicado</code>, <code>borrador</code>.</td>
    </tr>
  </tbody>
</table>

<!-- TABLA PUBLICIDADES -->
<h2 class="section-header">2.5. Tabla: <code>publicidades</code> (Anuncios Comerciales)</h2>
<p style="font-size:9pt; color:#475569;">
  Gestión de pauta comercial contratada por empresas para el carrusel de la portada.
</p>
<table class="data-table">
  <thead>
    <tr>
      <th style="width: 140px;">Campo</th>
      <th style="width: 110px;">Tipo de Dato</th>
      <th style="width: 65px;">Nulo</th>
      <th style="width: 65px;">Llave</th>
      <th>Descripción y Valores Permitidos</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-pk">PK</span></td>
      <td>Identificador del anuncio.</td>
    </tr>
    <tr>
      <td><code>user_id</code></td>
      <td>BIGINT UNSIGNED</td>
      <td>NO</td>
      <td><span class="badge-fk">FK</span></td>
      <td>Empleador anunciante (<code>users.id</code> - Cascade Delete).</td>
    </tr>
    <tr>
      <td><code>titulo</code></td>
      <td>VARCHAR(255)</td>
      <td>NO</td>
      <td>-</td>
      <td>Encabezado del anuncio o nombre de la promoción.</td>
    </tr>
    <tr>
      <td><code>descripcion</code></td>
      <td>TEXT</td>
      <td>NO</td>
      <td>-</td>
      <td>Texto publicitario explicativo.</td>
    </tr>
    <tr>
      <td><code>imagen</code></td>
      <td>VARCHAR(255)</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Ruta del banner gráfico publicitario en disco.</td>
    </tr>
    <tr>
      <td><code>fecha_inicio / fecha_fin</code></td>
      <td>DATE</td>
      <td>SÍ</td>
      <td>-</td>
      <td>Vigencia programada de la campaña comercial.</td>
    </tr>
    <tr>
      <td><code>estado</code></td>
      <td>VARCHAR(50)</td>
      <td>NO</td>
      <td>-</td>
      <td>Estado: <code>pendiente</code>, <code>aprobado</code>, <code>rechazado</code>, <code>finalizado</code>.</td>
    </tr>
  </tbody>
</table>

<!-- 4. MATRIZ DE CARDINALIDAD -->
<div class="page-break"></div>
<h1 class="section-header">3. Matriz de Relaciones y Cardinalidad</h1>

<table class="data-table">
  <thead>
    <tr>
      <th>Entidad Origen</th>
      <th>Entidad Destino</th>
      <th>Cardinalidad</th>
      <th>Llave Foránea</th>
      <th>Acción ON DELETE</th>
      <th>Significado de Negocio</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>users</code></td>
      <td><code>ofertas</code></td>
      <td>1 : 0..N</td>
      <td><code>ofertas.user_id</code></td>
      <td>CASCADE</td>
      <td>Un empleador puede registrar varias ofertas laborales. Si el usuario se elimina, sus ofertas se retiran.</td>
    </tr>
    <tr>
      <td><code>users</code></td>
      <td><code>postulaciones</code></td>
      <td>1 : 0..N</td>
      <td><code>postulaciones.user_id</code></td>
      <td>CASCADE</td>
      <td>Un postulante puede enviar múltiples solicitudes a distintas ofertas laborales.</td>
    </tr>
    <tr>
      <td><code>ofertas</code></td>
      <td><code>postulaciones</code></td>
      <td>1 : 0..N</td>
      <td><code>postulaciones.oferta_id</code></td>
      <td>CASCADE</td>
      <td>Una oferta laboral recibe las postulaciones de múltiples candidatos interesados.</td>
    </tr>
    <tr>
      <td><code>users</code></td>
      <td><code>publicidades</code></td>
      <td>1 : 0..N</td>
      <td><code>publicidades.user_id</code></td>
      <td>CASCADE</td>
      <td>Un empleador puede contratar varios banners promocionales para sus negocios.</td>
    </tr>
    <tr>
      <td><code>users</code></td>
      <td><code>oportunidades</code></td>
      <td>0..1 : 0..N</td>
      <td><code>oportunidades.user_id</code></td>
      <td>SET NULL</td>
      <td>El administrador da de alta becas y cursos. Si el admin causara baja, el registro histórico persiste.</td>
    </tr>
    <tr>
      <td><code>users</code></td>
      <td><code>sessions</code></td>
      <td>1 : 0..N</td>
      <td><code>sessions.user_id</code></td>
      <td>CASCADE</td>
      <td>Control de sesiones concurrentes activas del usuario en navegador.</td>
    </tr>
  </tbody>
</table>

<h1 class="section-header">4. Reglas de Integridad y Normalización</h1>
<div class="alert-box">
  <ul>
    <li><strong>Primera Forma Normal (1FN):</strong> Todos los atributos contienen valores atómicos indivisibles; no existen grupos repetitivos.</li>
    <li><strong>Segunda Forma Normal (2FN):</strong> Todas las tablas poseen una clave primaria explícita autoincremental (<code>id</code>), y cada columna no clave depende en su totalidad de la clave primaria.</li>
    <li><strong>Tercera Forma Normal (3FN):</strong> No existen dependencias funcionales transitivas entre columnas no clave; los datos foráneos se resuelven exclusivamente mediante relaciones ID.</li>
    <li><strong>Integridad Referencial en SQLite:</strong> La base de datos opera con <code>PRAGMA foreign_keys = ON;</code> garantizando que no existan registros huérfanos ni postulaciones sin oferta/usuario válido.</li>
  </ul>
</div>

<p style="text-align: center; color: #64748b; font-size: 8.5pt; margin-top: 40px;">
  Documento de especificación de base de datos para la plataforma <strong>Emplea Local</strong> (Parinacochas, Ayacucho) · Versión 1.0 (2026).
</p>

</body>
</html>`;
}

async function run() {
    console.log('Generando archivo HTML para el diagrama ERD...');
    const htmlContent = generateHtml();
    fs.writeFileSync(OUTPUT_HTML, htmlContent, 'utf8');
    console.log(`HTML generado en: ${OUTPUT_HTML}`);

    console.log('Compilando PDF con Microsoft Edge Headless...');
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
    const tempProfile = path.join(__dirname, '..', 'temp_erd_pdf_profile');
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
    console.error('Error generando PDF ERD:', err);
    process.exit(1);
});
