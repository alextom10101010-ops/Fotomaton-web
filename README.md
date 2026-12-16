# Fotomatón web con consentimiento explícito

## Publicar en Render
1. Sube el contenido de esta carpeta a un repositorio nuevo de GitHub.
2. En Render crea un **Web Service** conectado a ese repositorio.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Render asignará una URL HTTPS.

## Configuración de correo
En Render > Environment añade estas variables usando un proveedor SMTP legítimo:
- `SMTP_HOST`
- `SMTP_PORT` (587 normalmente)
- `SMTP_USER`
- `SMTP_PASS`
- `DESTINATION_EMAIL` (correo destinatario autorizado)

No guardes claves en GitHub ni las compartas por chat. La aplicación solicita permiso de cámara, permite revisar la foto y exige una casilla de consentimiento y un clic explícito para enviarla.
