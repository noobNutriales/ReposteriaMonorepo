/**
 * Rutas que no requieren ninguna autenticación en la tienda.
 */
export const PUBLIC_ROUTES: string[] = [
    "/",
];

// Rutas de la tienda que exigen que el usuario haya iniciado sesión
export const PROTECTED_ROUTES = [
    "/history",
    "/orders",
    "/cart",
    "/configuracion"
];

// Rutas exclusivas para invitados (si ya está logueado, se le redirige fuera de aquí)
export const AUTH_ROUTES = [
    "/auth/login",
    "/auth/register",
    "/auth/forgot-password",
    "/auth/new-password",
];