# ============================================================
# Dockerfile — Portafolio Daniel Nolberto (sitio estático, Nginx)
# Listo para producción, Docker/Coolify y Google Cloud Run.
# ============================================================

FROM nginx:1.27-alpine

# Metadatos
LABEL maintainer="Daniel Nolberto"
LABEL description="Portafolio personal de Daniel Nolberto servido con Nginx"

# Elimina el sitio default de nginx
RUN rm -rf /usr/share/nginx/html/*

# Copia la configuracion personalizada de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia el sitio estatico (html, js, img)
COPY index.html /usr/share/nginx/html/
COPY js/ /usr/share/nginx/html/js/
COPY img/ /usr/share/nginx/html/img/

# Cloud Run inyecta la variable PORT (por defecto 8080).
# Coolify / Docker local puede usar 80. Este valor se sustituye
# en tiempo de arranque por el CMD de abajo.
ENV PORT=8080
EXPOSE 8080

# Verificacion de salud del contenedor
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1:${PORT}/ || exit 1

# Sustituye el puerto en la config de nginx segun la variable PORT
# y arranca nginx en primer plano.
CMD ["/bin/sh", "-c", "sed -i \"s/listen 8080;/listen ${PORT};/\" /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]

# ============================================================
# USO LOCAL:
#   docker build -t portafolio-nolberto:latest .
#   docker run --rm -p 8080:8080 portafolio-nolberto:latest
#   Abrir: http://localhost:8080
#
# CON DOCKER COMPOSE (ver docker-compose.yml):
#   docker compose up --build
#
# DESPLIEGUE EN COOLIFY:
#   1. Crea un nuevo recurso "Application" -> Build Pack "Dockerfile"
#      o "Docker Compose" (NO Nixpacks), apuntando a este repositorio.
#   2. Coolify detecta el Dockerfile automaticamente y construye
#      la imagen.
#   3. Define el puerto interno del contenedor: 8080.
#   4. (Opcional) Configura tu dominio y activa HTTPS automatico
#      desde el panel de Coolify.
#   5. Despliega. Coolify reconstruira la imagen en cada push
#      si conectas el repositorio con auto-deploy.
# ============================================================
