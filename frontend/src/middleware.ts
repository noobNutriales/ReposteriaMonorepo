import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
    PUBLIC_ROUTES,
    PROTECTED_ROUTES,
    AUTH_ROUTES,
} from "@/routes";

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // 1. Verificar si la ruta es pública
    const isPublicRoute = PUBLIC_ROUTES.some(
        (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    // 2. Comprobar si existe la cookie de sesión emitida por el backend
    // Al estar en dominios localhost, el navegador comparte la cookie de forma automática si se configuró bien.
    const token = req.cookies.get("auth_token")?.value;
    const isLoggedIn = !!token;

    // 3. Proteger rutas privadas del usuario
    const isProtectedRoute = PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
    if (isProtectedRoute && !isLoggedIn) {
        const loginUrl = new URL("/auth/login", req.url);
        // Opcional: puedes guardar la ruta a la que intentaba ir para redirigirlo luego
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    // 4. Bloquear rutas de autenticación (/login, /register) si ya está logueado
    const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));
    if (isAuthRoute && isLoggedIn) {
        return NextResponse.redirect(new URL("/configuracion", req.url));
    }

    // 5. Permitir la navegación normal
    return NextResponse.next();
}

// Configuración del Matcher para ignorar archivos estáticos e imágenes de Next.js
export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|images).*)",
    ],
};