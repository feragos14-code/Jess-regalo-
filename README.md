# Página de regalo a distancia

Una página web personalizada para regalar a alguien especial: fotos, videos, frases y marcos en un solo lugar.

## Cómo ver la página

1. Abre la carpeta del proyecto.
2. Haz doble clic en **index.html** para abrirlo en tu navegador.

O arrastra el archivo `index.html` a una ventana del navegador.

## Cómo personalizarla

### Textos y frases
- Abre **index.html** con un editor de texto (Bloc de notas, Cursor, etc.).
- Busca los textos entre las etiquetas `<p>`, `<h1>`, `<h2>` y cámbialos por tus mensajes.
- En la sección "Palabras para ti" y "Frases que te definen" puedes poner las frases o dedicatorias que quieras.

### Tus propias fotos
- Crea una carpeta llamada **imagenes** dentro de la carpeta del proyecto.
- Guarda ahí tus fotos (por ejemplo: `recuerdo1.jpg`, `recuerdo2.png`).
- En **index.html**, en la sección "Nuestros momentos", sustituye cada `src="..."` de las etiquetas `<img>` por la ruta de tu foto, por ejemplo:
  - `src="imagenes/recuerdo1.jpg"`
  - `src="imagenes/recuerdo2.png"`

### Videos
- **YouTube**: En YouTube, haz clic en "Compartir" → "Insertar" y copia la URL del iframe. Sustituye el `src` del primer `<iframe>` en la sección de videos por esa URL.
- **Video tuyo**: Crea una carpeta **videos** y guarda tu archivo (por ejemplo `mensaje.mp4`). En el segundo bloque de video, en `<source src="">`, escribe: `src="videos/mensaje.mp4"`.

### Compartir el regalo
- Puedes subir toda la carpeta a **GitHub Pages** (ver abajo), **Netlify** o **Vercel** y te darán un enlace para compartir.
- O comprime la carpeta en un .zip y envíala por correo o por WhatsApp; la otra persona solo tiene que descomprimir y abrir **index.html** en su navegador.

---

## Cómo montar la página en GitHub Pages

Así puedes publicar la página en internet y obtener un enlace (por ejemplo: `https://tu-usuario.github.io/nombre-repo/`).

### 1. Tener Git y cuenta en GitHub
- Si no tienes **Git**: descárgalo en [git-scm.com](https://git-scm.com/) e instálalo.
- Crea una cuenta en [github.com](https://github.com) si aún no tienes.

### 2. Crear un repositorio en GitHub
1. Entra en GitHub y haz clic en **"New"** (nuevo repositorio).
2. Pon un nombre al repositorio (ej: `regalo-jess` o `pagina-para-ti`).
3. Elige **Public**.
4. No marques "Add a README" (ya tienes archivos locales).
5. Clic en **Create repository**.

### 3. Subir tu carpeta del proyecto
Abre **PowerShell** o **Símbolo del sistema**, ve a la carpeta del proyecto y ejecuta:

```powershell
cd "C:\Users\Usuario\OneDrive\Escritorio\jess"
git init
git add .
git commit -m "Primera subida: página de regalo"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/NOMBRE-REPO.git
git push -u origin main
```

**Importante:** sustituye `TU-USUARIO` por tu usuario de GitHub y `NOMBRE-REPO` por el nombre del repositorio que creaste (ej: `regalo-jess`).

Si GitHub te pide usuario y contraseña, usa un **Personal Access Token** en lugar de la contraseña: en GitHub → Settings → Developer settings → Personal access tokens → crear uno con permiso `repo`.

### 4. Activar GitHub Pages
1. En tu repositorio en GitHub, ve a **Settings** (Configuración).
2. En el menú izquierdo, entra en **Pages**.
3. En **"Build and deployment"** → **Source**, elige **Deploy from a branch**.
4. En **Branch** elige **main** y carpeta **/ (root)**.
5. Guarda con **Save**.

En uno o dos minutos la página estará en:
**`https://TU-USUARIO.github.io/NOMBRE-REPO/`**

### Notas
- **Tamaño de archivos:** GitHub no permite archivos de más de 100 MB. Si tus videos pesan mucho, comprímelos o súbelos a YouTube/Vimeo y pon el enlace en la página.
- **Nombres con espacios:** Si alguna imagen o video no se ve, puede ser por los espacios en el nombre. Prueba a renombrar el archivo sin espacios (ej: `foto1.jpeg`).

## Estructura del proyecto

```
jess/
├── index.html    ← Página principal (textos, fotos, videos)
├── styles.css    ← Estilos y marcos
├── script.js     ← Pequeñas animaciones
├── README.md     ← Este archivo
├── imagenes/     ← (crear y poner aquí tus fotos)
└── videos/       ← (crear y poner aquí tus videos, si usas archivos locales)
```

¡Solo tienes que editar los textos y las rutas de imágenes/videos para hacerlo 100 % tuyo!
