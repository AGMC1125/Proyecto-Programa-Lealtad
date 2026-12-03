# Programa de lealtad para tienda en línea

Sistema que sincroniza clientes, pedidos y pagos desde una API externa, calcula puntos, niveles (Bronce, Plata, Oro), riesgo de abandono y cumpleaños, y los ofrece en dos aplicaciones: un **panel interno** con roles y permisos, y un **portal de clientes** donde cada cliente consulta sus puntos y canjea recompensas. Está hecho con Next.js, Supabase (PostgreSQL y Storage) y Vercel.

## Accesos

Hay **dos entradas de inicio de sesión independientes**, con cuentas y sesiones distintas:

| Para quién | Ruta | Qué ve |
|---|---|---|
| Equipo interno (administrador, gerente, atención a clientes) | `/login` | Panel: resumen, clientes, riesgo, cumpleaños, canjes, recompensas, sincronización, usuarios, roles, tokens de API y auditoría, según sus permisos |
| Clientes | `/portal/login` | Portal: puntos, nivel, historial, catálogo, canjes, cupones y avisos |
| Sistemas externos | `/api/fidelizacion/*` | API de validación, con token de tipo Bearer |

Cada pantalla de login tiene un enlace para pasar a la otra. Las credenciales de prueba no están en el repositorio: se entregan por correo.

## Tecnologías

- **Next.js 16** (App Router, TypeScript, Tailwind CSS 4), con carpeta `src/`.
- **Supabase PostgreSQL**, consultado directo con la librería `postgres` a través del pooler de conexiones.
- **Supabase Storage** para las fotos de recompensas (bucket público `recompensas`, máximo 2 MB, JPG, PNG o WebP).
- **Vercel** para el despliegue y el cron diario.
- `bcryptjs` para contraseñas, `zod` para validar entradas, `lucide-react` para iconos y `vitest` para pruebas.

## Cómo correrlo en local

Requisitos: Node.js 22 o superior, un proyecto de Supabase (plan gratuito) y una API key de fakeapi.dev.

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear el archivo de variables a partir del ejemplo y llenarlo (ver la sección siguiente):
   ```bash
   cp .env.example .env.local
   ```
3. Crear las tablas en Supabase ejecutando, en orden, los dos archivos de `db/migrations/` desde el editor SQL del proyecto:
   - `001_esquema.sql`: las 18 tablas, restricciones e índices.
   - `002_roles_iniciales.sql`: los tres roles de sistema con sus permisos.
4. Crear en Supabase Storage un bucket público llamado `recompensas`.
5. Crear los usuarios de prueba (muestra sus contraseñas una sola vez, guárdalas fuera del repositorio):
   ```bash
   npm run sembrar
   ```
6. Levantar el servidor y entrar a `http://localhost:3000/login`:
   ```bash
   npm run dev
   ```
7. Con un administrador, abrir **Sincronización** y ejecutar la primera sincronización. Ahí se cargan los datos y se calculan puntos y niveles.

Otros comandos: `npm run lint`, `npm test` y `npm run build`.

## Variables de entorno

| Variable | Para qué sirve |
|---|---|
| `FAKEAPI_KEY` | Llave de fakeapi.dev. Solo la usa el servidor durante la sincronización; nunca llega al navegador |
| `FAKEAPI_BASE_URL` | Dirección base de la API externa (`https://fakeapi.dev/api/v1`) |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Llave pública de Supabase (opcional: el código no depende de ella) |
| `SUPABASE_SERVICE_ROLE_KEY` | Llave de servicio, solo para subir y borrar fotos en Storage desde el servidor |
| `DATABASE_URL` | Cadena de conexión del pooler de Supabase (puerto 6543, modo transacción) |
| `CRON_SECRET` | Secreto que protege la ruta del cron; Vercel lo envía como `Authorization: Bearer` |
| `TEST_DATABASE_URL` | Opcional. Base para la prueba de canjes simultáneos; debe ser una base de pruebas o de desarrollo |

`.env.local` está en `.gitignore`; el repositorio solo contiene `.env.example`, sin valores.

## Despliegue

El proyecto se despliega en Vercel con las mismas variables de entorno (sin `TEST_DATABASE_URL`). `vercel.json` programa un cron diario a las 09:00 UTC que llama a `/api/cron/sincronizar`. Las rutas de sincronización declaran `maxDuration = 300` segundos; una sincronización completa tarda cerca de 35.

## Arquitectura

```mermaid
flowchart LR
  Equipo[Equipo interno] --> Panel
  Cliente[Cliente] --> Portal
  Evaluador[Sistema externo] -->|Bearer token| Val[API /api/fidelizacion]
  subgraph Vercel
    Panel[Panel interno]
    Portal[Portal de clientes]
    Val
    Sync[Sincronizacion]
  end
  Cron[Vercel Cron] -->|CRON_SECRET| Sync
  Sync -->|API key| Fake[fakeapi.dev]
  Panel --> DB[(Supabase PostgreSQL)]
  Portal --> DB
  Val --> DB
  Sync --> DB
  Panel --> Storage[(Supabase Storage)]
```

El panel, el portal y la API de validación **nunca consultan la fuente externa**: solo leen la base. Únicamente la sincronización habla con fakeapi.dev.

### Capas del código

```
src/
  app/             páginas y rutas de API: reciben la petición, validan permiso y llaman a un caso de uso
  components/      componentes reutilizables (ui/) y de cada pantalla
  application/     casos de uso: sincronizar, canjear, cancelar canje, generar acceso, etc.
  domain/          reglas de negocio puras (puntos, nivel, riesgo, cumpleaños, moneda, fechas), con pruebas
  infrastructure/  conexión a PostgreSQL, repositorios (SQL), cliente de fakeapi.dev y Storage
  lib/             permisos, sesiones, errores, respuestas HTTP y peticiones del navegador
```

La dependencia va en un solo sentido: `app` usa `application`, que usa `domain`; `infrastructure` implementa lo que `application` necesita y `domain` no importa de ninguna otra capa. Los repositorios reciben la conexión como parámetro, lo que permite usar una transacción cuando hace falta.

## Modelo de datos

```mermaid
erDiagram
  roles ||--o{ usuarios : tiene
  roles ||--o{ rol_permisos : define
  usuarios ||--o{ sesiones : abre
  usuarios ||--o{ api_tokens : crea
  clientes ||--|| cuentas_portal : tiene
  cuentas_portal ||--o{ sesiones : abre
  clientes ||--o{ pedidos : realiza
  clientes ||--o{ pagos : paga
  pedidos ||..o{ pagos : cubre
  clientes ||--o{ movimientos_puntos : acumula
  clientes ||--|| fidelizacion_clientes : resume
  clientes ||--o{ canjes : solicita
  recompensas ||--o{ canjes : origina
  canjes ||--o| cupones : genera
  clientes ||--o{ notificaciones : recibe

  roles {
    bigint id PK
    text nombre
    bool es_sistema
  }
  rol_permisos {
    bigint rol_id PK
    text permiso PK
  }
  usuarios {
    bigint id PK
    text correo
    text password_hash
    bigint rol_id FK
    bool activo
    int intentos_fallidos
    timestamptz bloqueado_hasta
  }
  sesiones {
    bigint id PK
    text token_hash
    text tipo
    bigint usuario_id FK
    bigint cliente_id FK
    timestamptz expira_en
  }
  api_tokens {
    bigint id PK
    text nombre
    text token_hash
    timestamptz revocado_en
  }
  clientes {
    bigint id PK
    text nombre
    text correo
    text dob
  }
  cuentas_portal {
    bigint cliente_id PK
    text estado
    text password_hash
    int intentos_fallidos
  }
  pedidos {
    bigint id PK
    bigint cliente_id FK
    text estado
    text estado_pago
  }
  pagos {
    bigint id PK
    bigint cliente_id FK
    bigint pedido_id
    numeric monto
    text moneda
    text estado
  }
  movimientos_puntos {
    bigint id PK
    bigint cliente_id FK
    date fecha
    text tipo
    text referencia
    int puntos
  }
  fidelizacion_clientes {
    bigint cliente_id PK
    int puntos_ganados
    numeric gasto_12m
    text nivel
    bool en_riesgo
    int dias_sin_actividad
  }
  recompensas {
    bigint id PK
    text tipo
    text nombre
    int puntos
    int stock
    text nivel_minimo
    bool activo
    bigint producto_origen_id
  }
  canjes {
    bigint id PK
    bigint cliente_id FK
    bigint recompensa_id FK
    int puntos
    text estado
  }
  cupones {
    bigint id PK
    bigint canje_id FK
    text codigo
    timestamptz vence_en
    text estado
  }
  notificaciones {
    bigint id PK
    bigint cliente_id FK
    text tipo
    bool leida
  }
  sync_runs {
    bigint id PK
    timestamptz inicio
    timestamptz fin
    int requests
    text estado
  }
  inconsistencias {
    bigint id PK
    text fuente
    text referencia
    text motivo
  }
  auditoria {
    bigint id PK
    text actor
    text accion
    timestamptz creado_en
  }
```

Las 18 tablas están en `db/migrations/001_esquema.sql`. La línea punteada entre `pedidos` y `pagos` indica una relación lógica sin llave foránea: la fuente trae pagos que apuntan a pedidos inexistentes y esos pagos solo se anotan.

## Decisiones y por qué

1. **PostgreSQL directo con el pooler de Supabase.** El canje necesita una transacción real con bloqueo de fila, y las funciones serverless abren muchas conexiones; el pooler en modo transacción las agrupa.
2. **Login propio con bcrypt y sesiones en base de datos.** Se guarda solo el hash del token de sesión; la cookie es `httpOnly` y la sesión expira. Así los roles son editables, el cliente es una cuenta distinta del equipo, la contraseña temporal obliga a cambiarla y los tokens de API se guardan con hash.
3. **Permisos como lista fija en código** (`src/lib/permisos.ts`, 12 permisos). La tabla solo dice qué permisos tiene cada rol. Cada ruta valida con una sola función: sin sesión responde 401 y sin permiso responde 403; las páginas muestran una pantalla de "sin permiso".
4. **Los puntos son un historial de movimientos.** El saldo siempre se calcula sumando movimientos. Los de origen externo (pago, reembolso, bono) se recalculan por cliente en cada sincronización; los de canje y devolución nunca se tocan, por eso resincronizar no altera los canjes.
5. **Sincronización idempotente.** Cada movimiento tiene clave única (cliente, tipo, referencia) y pedidos, pagos y clientes se guardan con upsert por su id de origen.
6. **Canje todo o nada.** Una transacción bloquea la recompensa y al cliente, valida las reglas, descuenta stock, registra el movimiento negativo y crea el canje o el cupón. Dos canjes simultáneos de la última unidad se serializan y solo uno gana; el saldo nunca queda negativo.
7. **Fecha de corte fija (2026-04-30)** como constante del dominio, nunca la fecha del sistema. Las fechas de la fuente se convierten de UTC a México (UTC-6 fijo) antes de usarlas.
8. **Dinero con `numeric` y redondeo a centavos**, para evitar errores de coma flotante.
9. **Una sola ruta de datos hacia la pantalla.** Panel, portal y API leen resultados ya calculados (`fidelizacion_clientes`), no recalculan en cada visita.

## Reglas de negocio

- **Puntos por pago:** pagos `succeeded`, `floor(monto en MXN / 10)`. Un pago `refunded` genera sus puntos y luego un movimiento negativo igual. Otros estados no dan puntos.
- **Bono:** +250 por pedido `delivered` con pago `paid`.
- **Conversión a MXN:** USD 18.50, EUR 20.00, GBP 23.50, CAD 13.50, AUD 12.00, redondeado a centavos; un pago en otra moneda se ignora.
- **Nivel** según el gasto de los últimos 12 meses: Bronce menos de 150,000; Plata de 150,000 a 400,000; Oro más de 400,000.
- **En riesgo:** al menos un pago exitoso y 90 días o más sin actividad.
- **Cumpleaños próximos:** los que caen entre el corte y 7 días después, incluyendo el 29 de febrero.
- **Canje:** exige recompensa activa, stock, nivel suficiente, límite por cliente y puntos suficientes. Cancelar devuelve puntos y stock; un cupón vencido no devuelve puntos.

## Sincronización y datos reales de la fuente

- Se pagina de 100 en 100: una sincronización completa son **76 peticiones** (10 de clientes, 31 de pedidos y 35 de pagos), muy por debajo del límite por hora.
- Cada petición espera hasta 12 segundos y se reintenta hasta 4 veces; ante un 429 espera el tiempo que indica la fuente.
- Cada corrida queda registrada en `sync_runs` (inicio, fin, requests y resultado), y no se ejecutan dos a la vez.
- Los datos de la fuente no son ideales y se normalizan: montos enteros o decimales, totales de pedido como texto, 485 pagos sin fecha de pago y 2,715 pagos con un pedido inexistente. Lo que no se puede usar se descarta o se anota, y todo queda en `inconsistencias`, visible en la pantalla **Sincronización** del panel.

## API de validación

Todas las rutas piden `Authorization: Bearer <token>` (401 sin token), responden con CORS abierto (`Access-Control-Allow-Origin: *`) y aceptan `OPTIONS`. El administrador genera y revoca los tokens desde el panel; solo se guarda su hash.

- `GET /api/fidelizacion/clientes/{id}`: `cliente_id`, `puntos`, `puntos_disponibles`, `nivel`, `gasto_12m`, `en_riesgo`, `dias_sin_actividad` y `movimientos`.
- `GET /api/fidelizacion/riesgo`: lista completa de `{ cliente_id, dias_sin_actividad }`.
- `GET /api/fidelizacion/cumpleanos`: lista completa de `{ cliente_id, fecha_cumpleanos }`.

## Seguridad

- Nada es accesible sin iniciar sesión.
- Contraseñas con bcrypt; bloqueo temporal tras 5 intentos fallidos (30 segundos).
- No se puede desactivar al último administrador activo.
- El cliente solo ve y canjea lo suyo: su identidad sale de la sesión, nunca de la URL ni del cuerpo de la petición.
- La contraseña temporal del portal es aleatoria, se muestra una sola vez y obliga a crear una nueva en el primer ingreso.
- La llave de fakeapi.dev vive solo en variables de entorno del servidor.
- Las tablas tienen RLS (seguridad por filas) activado desde la migración, la Data API de Supabase está apagada y el backend entra por conexión directa.

## Pruebas

`npm test` ejecuta 65 pruebas en 15 archivos: reglas de puntos, niveles, riesgo y cumpleaños; conversión de moneda y fechas; validaciones del canje; el cliente de la API externa (reintentos y 429); contraseñas, bloqueo y mensajes. La prueba de **canjes simultáneos** corre contra una base real y requiere `TEST_DATABASE_URL`.

## Funciones adicionales

Pruebas automatizadas, reporte de datos inconsistentes, bitácora de auditoría, bloqueo tras intentos fallidos, importación de `/products` como base del catálogo, mensaje sugerido con cupón para clientes en riesgo o con cumpleaños, avisos dentro del portal, reportes CSV, modo claro y oscuro, y pantallas de carga con esqueleto.
