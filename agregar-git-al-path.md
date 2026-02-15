# Cómo agregar Git al PATH (Windows)

Git está instalado en: **C:\Program Files\Git\bin**

---

## Solución inmediata (usar Git ya)

En la terminal de Cursor, en lugar de escribir `git`, usa la ruta completa. Por ejemplo:

```powershell
& "C:\Program Files\Git\bin\git.exe" --version
```

Para otros comandos (cuando subas a GitHub), sustituye `git` por esa ruta:

```powershell
& "C:\Program Files\Git\bin\git.exe" init
& "C:\Program Files\Git\bin\git.exe" add .
& "C:\Program Files\Git\bin\git.exe" commit -m "Primera subida"
```

---

## Agregar Git al PATH para siempre (manual)

1. Pulsa **Windows + R**.
2. Escribe **sysdm.cpl** y Enter.
3. Pestaña **Opciones avanzadas** → **Variables de entorno**.
4. En **Variables del usuario** (arriba), selecciona **Path** → **Editar**.
5. **Nuevo** → pega: **C:\Program Files\Git\bin**
6. **Aceptar** en todas las ventanas.
7. **Cierra Cursor por completo** y ábrelo de nuevo.
8. En una terminal nueva: **git --version**
