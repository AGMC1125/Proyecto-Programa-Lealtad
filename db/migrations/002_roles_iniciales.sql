-- Roles de sistema y sus permisos fijos (12 permisos en total).
insert into roles (nombre, es_sistema) values ('Administrador', true), ('Gerente', true), ('Atención a clientes', true);

insert into rol_permisos (rol_id, permiso)
select r.id, p.permiso
from roles r
join (values
  ('Administrador', 'ver_resumen'), ('Administrador', 'buscar_cliente'), ('Administrador', 'ver_riesgo_cumpleanos'),
  ('Administrador', 'gestionar_canjes'), ('Administrador', 'gestionar_acceso_portal'), ('Administrador', 'ver_montos'),
  ('Administrador', 'exportar_reportes'), ('Administrador', 'gestionar_recompensas'), ('Administrador', 'ejecutar_sincronizacion'),
  ('Administrador', 'gestionar_tokens'), ('Administrador', 'gestionar_usuarios'), ('Administrador', 'gestionar_roles'),
  ('Gerente', 'ver_resumen'), ('Gerente', 'buscar_cliente'), ('Gerente', 'ver_riesgo_cumpleanos'),
  ('Gerente', 'gestionar_canjes'), ('Gerente', 'gestionar_acceso_portal'), ('Gerente', 'ver_montos'),
  ('Gerente', 'exportar_reportes'), ('Gerente', 'gestionar_recompensas'),
  ('Atención a clientes', 'ver_resumen'), ('Atención a clientes', 'buscar_cliente'), ('Atención a clientes', 'ver_riesgo_cumpleanos'),
  ('Atención a clientes', 'gestionar_canjes'), ('Atención a clientes', 'gestionar_acceso_portal')
) as p(rol, permiso) on p.rol = r.nombre;
