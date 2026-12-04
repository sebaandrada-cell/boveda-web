# Página de presentación de Bóveda (`web/`)

Página estática en español (`index.html`) e inglés (`en/index.html`) para dar a conocer la app y
conseguir testers. No usa fuentes externas, analítica, cookies ni formularios: no recoge datos.
La ilustración del móvil está dibujada con CSS (las capturas de `/` son maquetas con la marca antigua).

Textos: no promete que «ni el servidor puede ver tus fotos». Esa frase no se puede usar hasta que
estén arreglados S1 (reparto de la clave) y S2 (clave privada respaldada con la contraseña).
La sección «Lo que todavía estoy arreglando» se quita cuando salga la versión con esos arreglos.

## Dónde publicarla gratis

Este repo es privado. GitHub Pages solo es gratis en repos públicos (en privados exige GitHub Pro),
y hacer público este repo expondría todo el código. Por eso la opción recomendada es un repo público
aparte que solo contenga esta carpeta:

1. Crear el repo en https://github.com/new con nombre `boveda-web`, visibilidad **Public**, sin README.
2. Copiar el contenido de `web/` a la raíz de ese repo (lo puede hacer Claude cuando exista el repo).
3. En https://github.com/sebaandrada-cell/boveda-web/settings/pages → «Build and deployment» →
   Source «Deploy from a branch» → Branch `main`, carpeta `/ (root)` → Save.
4. A los 1–2 minutos queda en https://sebaandrada-cell.github.io/boveda-web/

## Lo que tiene que estar listo para que los botones funcionen

El paso 1 de la página manda a la gente al grupo `boveda-app-parejas@googlegroups.com`. Para que
quien entre en el grupo pueda aceptar la prueba sin que Sebastián tenga que añadir su correo a mano:

1. https://groups.google.com/g/boveda-app-parejas/settings → «Quién puede unirse al grupo»:
   **Cualquier usuario de la Web puede unirse**. «Quién puede publicar»: **Propietarios del grupo**.
   «Quién puede ver los miembros»: **Propietarios del grupo**.
2. Play Console → Probar y lanzar → Pruebas → Prueba cerrada → Alpha → pestaña Testers →
   añadir el grupo `boveda-app-parejas@googlegroups.com` (la lista «Hermanos» se mantiene).
3. Comprobar con una cuenta que no esté en «Hermanos» que el enlace
   https://play.google.com/apps/testing/com.boveda.app.apk deja aceptar la prueba.
