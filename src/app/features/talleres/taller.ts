/** GET /talleres y respuesta de POST /talleres (TallerResponse en el backend). */
export interface Taller {
  id: number;
  nombre: string;
  activo: boolean;
}

/** Datos de acceso del dueño del taller (NuevoUsuarioRequest en el backend). */
export interface NuevoUsuario {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
}

/** POST /talleres: el taller se crea junto con su primer ADMIN (NuevoTallerRequest). */
export interface NuevoTaller {
  nombre: string;
  admin: NuevoUsuario;
}
