# Kayroma Café — modernización Next.js

Proyecto multipágina que conserva la estructura y contenido visible del sitio original, con diseño responsive y las imágenes/logotipo compartidos por el usuario.

## Ejecutar
```bash
npm install
npm run dev
```
Abrir http://localhost:3000

## Rutas
- `/` Inicio
- `/ubicaciones` Costa Azul y Condesa con mapas de Google incrustados
- `/menu` selector de sucursal
- `/menu/costa-azul` menús oficiales publicados en el sitio de Kayroma
- `/menu/condesa` página preparada para el menú de Condesa
- `/tienda` accesos a categorías actuales de tienda online
- `/blog` listado de las siete publicaciones solicitadas
- `/blog/[slug]` ficha individual y enlace a la publicación original completa
- `/nosotros`
- `/contacto`

## Nota de contenido
Los artículos conservan títulos, categorías, autores y extractos proporcionados. Los enlaces “Leer más” llevan a una página individual y desde ahí se puede abrir el artículo original completo. El contenido específico del menú de Condesa no fue proporcionado; la página queda preparada sin inventar platillos ni precios.
