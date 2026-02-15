# Cómo subir la página de Jess a internet (paso a paso muy detallado)

Vas a usar **GitHub** para poner la página en internet. No hace falta instalar nada ni usar la terminal: todo se hace desde el navegador.

Necesitas:
- Tu **carpeta jess** en el Escritorio (donde están index.html, las fotos, music.mp3, etc.)
- Una **cuenta en GitHub** (si no tienes, créala en https://github.com — es gratis)

---

## PARTE 1: Crear un “repositorio” (el sitio donde vivirán tus archivos)

1. Abre el navegador y entra a: **https://github.com**
2. Inicia sesión con tu usuario y contraseña de GitHub.
3. En la página principal de GitHub verás arriba a la **izquierda** un botón verde que dice **"New"** (o a veces un **"+"** con un menú; si es así, elige **"New repository"**).
   - Haz **clic** en ese botón.
4. Te llevará a una página que dice **"Create a new repository"**. Ahí verás varias cajas:
   - **Repository name:** en esa caja escribe un nombre para tu proyecto, por ejemplo: **regalo-jess** (todo junto, sin espacios; puede ser minúsculas).
   - **Description:** puedes dejarlo vacío o poner algo como "Página para Jess".
   - **Public** debe estar marcado (un círculo seleccionado).
   - **NO marques** la casilla que dice "Add a README file". Déjala sin marcar.
5. Abajo de todo verás un botón verde **"Create repository"**. Haz **clic** ahí.
6. Después de hacer clic, GitHub te mostrará una página nueva del repositorio. Verás algo como:
   - "Quick setup" y
   - Un enlace que dice **"uploading an existing file"** (subir un archivo existente).
   - **No cierres esta página.** La usarás en la Parte 2.

---

## PARTE 2: Subir todos los archivos de la carpeta jess

1. En esa misma página del repositorio (donde acabas de crear el repo), busca el texto **"uploading an existing file"**. Es un enlace (suele ser azul y subrayado). Haz **clic** en él.
2. Te llevará a una pantalla donde puedes **arrastrar archivos** o **elegir archivos**.
3. Abre el **Explorador de archivos** de Windows:
   - Puedes escribir en la barra de búsqueda de Windows: **Escritorio** y abrir la carpeta del Escritorio.
   - O ir a: **Este equipo → Escritorio** (o OneDrive → Escritorio si usas OneDrive).
4. Entra en la carpeta **jess** (doble clic en "jess").
5. Dentro de **jess** debes ver, entre otros:
   - index.html  
   - styles.css  
   - script.js  
   - music.mp3  
   - Varias fotos (.jpeg)  
   - Varios videos (.mp4)  
   - Y posiblemente más archivos (harry-inicio.png, etc.)
6. Para subir **todo** de una vez:
   - Dentro de la carpeta jess, pulsa **Ctrl + A** (selecciona todos los archivos y carpetas).
   - Con el ratón, **arrastra** todo lo seleccionado hacia la ventana del **navegador** (donde dice "Drag files here" o "arrastra archivos aquí").
   - Suelta el ratón. Verás cómo se van listando los archivos en GitHub.
7. Si no te deja arrastrar tantos a la vez, sube en dos o tres veces:
   - **Primera vez:** arrastra solo **index.html**, **styles.css**, **script.js** y **music.mp3**.
   - Abajo en la página de GitHub verás una caja que dice algo como "Add file" o "Commit changes". Escribe en el recuadro de abajo un comentario, por ejemplo: **Primera subida**. Luego haz clic en el botón verde **"Commit changes"**.
   - **Segunda vez:** vuelve a hacer clic en **"uploading an existing file"** (o "Add file" → "Upload files") y arrastra **todas las fotos** (.jpeg, .png, etc.). Abajo otra vez: comentario "Fotos" y **"Commit changes"**.
   - **Tercera vez:** igual, pero arrastra **todos los videos** (.mp4). Comentario "Videos" y **"Commit changes"**.
   - **Importante:** si algún video pesa **más de 100 MB**, GitHub no lo acepta. En ese caso no subas ese video o comprímelo antes.
8. Cuando hayas subido todo, en la página del repositorio deberías ver la lista de archivos: index.html, styles.css, script.js, music.mp3, las fotos, los videos, etc.

---

## PARTE 3: Activar GitHub Pages (para que la página sea visible en internet)

1. Sigue en la **misma página de tu repositorio** (donde ves la lista de archivos).
2. Arriba, en la barra del repositorio, verás varias pestañas: **Code**, **Issues**, **Pull requests**, etc. Al **lado derecho** de esas pestañas hay un enlace que dice **"Settings"** (Configuración). Haz **clic** en **Settings**.
3. En el menú de la **izquierda** verás una lista. Busca la opción **"Pages"** (puede estar dentro de "Code and automation" o en "General"). Haz **clic** en **Pages**.
4. En la parte de **"Build and deployment"**:
   - Donde dice **Source**, haz clic en el desplegable y elige **"Deploy from a branch"**.
   - Donde dice **Branch**, elige **main** (o "master" si solo ves esa) y en la carpeta elige **/ (root)**.
   - Si hay un botón **"Save"**, haz clic en **Save**.
5. Arriba de esa sección suele aparecer un recuadro que dice algo como: "Your site is live at **https://TU-USUARIO.github.io/regalo-jess/**". Esa es la dirección de tu página. Puede tardar **1 o 2 minutos** en estar lista la primera vez.

---

## PARTE 4: Ver tu página y compartirla

1. La dirección de tu página tiene esta forma:
   - **https://** + **tu-usuario-de-github** + **.github.io/** + **nombre-del-repositorio** + **/**
   - Ejemplo: si en GitHub tu usuario es **juanperez** y el repositorio lo llamaste **regalo-jess**, la dirección es:
   - **https://juanperez.github.io/regalo-jess/**
2. Copia esa dirección, ábrela en una pestaña nueva del navegador y comprueba que se ve la página de Jess (fotos, música, etc.).
3. Esa misma dirección puedes enviársela a Jess o a quien quieras para que la vean.

---

## Resumen rápido

| Paso | Qué hacer |
|------|-----------|
| 1 | GitHub.com → New → nombre "regalo-jess" → Create repository |
| 2 | Clic en "uploading an existing file" → arrastrar todo desde la carpeta jess (o subir por partes) → Commit changes |
| 3 | Settings → Pages → Source: Deploy from a branch → Branch: main → Save |
| 4 | Abrir la URL que te muestra (https://tu-usuario.github.io/regalo-jess/) |

Si en algún paso no ves exactamente lo que se describe (por ejemplo GitHub ha cambiado el diseño), dime en qué paso te quedaste y qué ves en pantalla y te digo qué hacer.
