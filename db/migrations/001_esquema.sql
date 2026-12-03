-- Esquema completo del programa de lealtad (PostgreSQL / Supabase). 18 tablas.
-- Los ids de tablas propias son identity (los genera la base); clientes, pedidos y pagos conservan el id de la fuente.

-- Accesos del panel
create table roles (
  id bigint generated always as identity primary key,
  nombre text not null unique,
  es_sistema boolean not null default false
);

create table rol_permisos (
  rol_id bigint not null references roles(id) on delete cascade,
  permiso text not null,
  primary key (rol_id, permiso)
);

create table usuarios (
  id bigint generated always as identity primary key,
  nombre text not null,
  correo text not null unique,
  password_hash text not null,
  rol_id bigint not null references roles(id),
  activo boolean not null default true,
  intentos_fallidos integer not null default 0,
  bloqueado_hasta timestamptz,
  creado_en timestamptz not null default now()
);

-- Datos sincronizados desde la fuente externa
create table clientes (
  id bigint primary key,
  nombre text not null,
  correo text,
  telefono text,
  dob text,
  creado_origen_en timestamptz
);

create table pedidos (
  id bigint primary key,
  cliente_id bigint not null references clientes(id),
  estado text not null,
  estado_pago text,
  total numeric(14,2),
  creado_en timestamptz not null
);
create index pedidos_cliente_id_idx on pedidos (cliente_id);

-- Sin llave foránea a pedidos: la fuente trae pagos con pedido inexistente y solo se anotan.
create table pagos (
  id bigint primary key,
  cliente_id bigint not null references clientes(id),
  pedido_id bigint,
  monto numeric(14,2) not null,
  moneda text not null,
  estado text not null,
  pagado_en timestamptz,
  creado_en timestamptz not null
);
create index pagos_cliente_id_estado_idx on pagos (cliente_id, estado);

-- Resultado del cálculo de lealtad
create table fidelizacion_clientes (
  cliente_id bigint primary key references clientes(id),
  puntos_ganados integer not null,
  gasto_12m numeric(14,2) not null,
  nivel text not null check (nivel in ('Bronce', 'Plata', 'Oro')),
  en_riesgo boolean not null,
  dias_sin_actividad integer,
  calculado_en timestamptz not null default now()
);

-- El saldo disponible es la suma de estos movimientos; la restricción única evita duplicar puntos al volver a sincronizar.
create table movimientos_puntos (
  id bigint generated always as identity primary key,
  cliente_id bigint not null references clientes(id),
  fecha date not null,
  tipo text not null check (tipo in ('pago', 'reembolso', 'bono_orden_entregada', 'canje', 'devolucion')),
  referencia text not null,
  puntos integer not null,
  unique (cliente_id, tipo, referencia)
);
create index movimientos_puntos_cliente_id_fecha_idx on movimientos_puntos (cliente_id, fecha);

-- Recompensas y canjes
create table recompensas (
  id bigint generated always as identity primary key,
  tipo text not null check (tipo in ('producto', 'descuento')),
  nombre text not null,
  descripcion text,
  foto_url text,
  puntos integer not null check (puntos > 0),
  stock integer check (stock >= 0),
  nivel_minimo text not null default 'Bronce' check (nivel_minimo in ('Bronce', 'Plata', 'Oro')),
  limite_por_cliente integer check (limite_por_cliente > 0),
  activo boolean not null default true,
  descuento_tipo text check (descuento_tipo in ('porcentaje', 'monto_fijo')),
  descuento_valor numeric(12,2),
  compra_minima numeric(12,2),
  vigencia_dias integer,
  producto_origen_id bigint unique
);
create index recompensas_activo_idx on recompensas (activo);

create table canjes (
  id bigint generated always as identity primary key,
  cliente_id bigint not null references clientes(id),
  recompensa_id bigint not null references recompensas(id),
  puntos integer not null,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'entregado', 'cancelado')),
  creado_en timestamptz not null default now(),
  entregado_en timestamptz,
  cancelado_en timestamptz
);
create index canjes_cliente_id_idx on canjes (cliente_id);

create table cupones (
  id bigint generated always as identity primary key,
  canje_id bigint not null unique references canjes(id),
  codigo text not null unique,
  vence_en timestamptz not null,
  estado text not null default 'vigente' check (estado in ('vigente', 'usado', 'vencido', 'cancelado')),
  usado_en timestamptz
);

create table notificaciones (
  id bigint generated always as identity primary key,
  cliente_id bigint not null references clientes(id),
  tipo text not null,
  mensaje text not null,
  leida boolean not null default false,
  creada_en timestamptz not null default now()
);
create index notificaciones_cliente_id_leida_idx on notificaciones (cliente_id, leida);

-- Portal de clientes y sesiones
create table cuentas_portal (
  cliente_id bigint primary key references clientes(id),
  estado text not null default 'sin_acceso' check (estado in ('sin_acceso', 'pendiente_cambio', 'activa')),
  password_hash text,
  acceso_generado_en timestamptz,
  intentos_fallidos integer not null default 0,
  bloqueado_hasta timestamptz
);

-- Una sesión es de un usuario del panel o de un cliente del portal, nunca de ambos.
create table sesiones (
  id bigint generated always as identity primary key,
  token_hash text not null unique,
  tipo text not null check (tipo in ('usuario', 'cliente')),
  usuario_id bigint references usuarios(id) on delete cascade,
  cliente_id bigint references cuentas_portal(cliente_id) on delete cascade,
  expira_en timestamptz not null,
  check ((tipo = 'usuario' and usuario_id is not null) or (tipo = 'cliente' and cliente_id is not null))
);
create index sesiones_expira_en_idx on sesiones (expira_en);

-- Integración y control
create table api_tokens (
  id bigint generated always as identity primary key,
  nombre text not null,
  token_hash text not null unique,
  creado_por bigint references usuarios(id),
  creado_en timestamptz not null default now(),
  revocado_en timestamptz
);

create table sync_runs (
  id bigint generated always as identity primary key,
  inicio timestamptz not null default now(),
  fin timestamptz,
  requests integer not null default 0,
  estado text not null default 'en_curso' check (estado in ('en_curso', 'exitosa', 'fallida')),
  detalle text
);

create table inconsistencias (
  id bigint generated always as identity primary key,
  fuente text not null,
  referencia text not null,
  motivo text not null,
  detectado_en timestamptz not null default now()
);

create table auditoria (
  id bigint generated always as identity primary key,
  actor text not null,
  accion text not null,
  detalle text,
  creado_en timestamptz not null default now()
);

-- Seguridad por filas activada en todas las tablas. El backend entra por conexión directa y la Data API de Supabase está apagada.
do $$
declare tabla text;
begin
  for tabla in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table %I enable row level security', tabla);
  end loop;
end $$;
