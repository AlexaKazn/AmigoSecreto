# 🎄 Amigo Secreto Familiar

Lista de deseos compartida: cada persona escribe su nombre, 3 deseos y un "mejor no", y todos ven las listas de la familia. No necesita que nadie tenga cuenta; funciona con cualquier navegador.

- **Frontend:** `public/index.html`
- **Backend:** `server.js` (Node + Express)
- **Base de datos:** Postgres (pensado para [Neon](https://neon.tech))

## Desplegar

### 1. Base de datos en Neon
1. Entra a https://neon.tech y crea un proyecto (plan gratis).
2. En el panel copia la **Connection string** (algo como `postgresql://usuario:clave@...neon.tech/neondb?sslmode=require`).

### 2. App en Render
1. Entra a https://render.com → **New** → **Web Service**.
2. Conecta tu GitHub y elige el repo `AmigoSecreto`.
3. Render detecta Node. Confirma:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. En **Environment** agrega una variable:
   - **Key:** `DATABASE_URL`
   - **Value:** la connection string que copiaste de Neon.
5. **Create Web Service**. En unos minutos tendrás una URL pública (`https://amigo-secreto-xxxx.onrender.com`) para compartir por WhatsApp.

La tabla `wishes` se crea sola al arrancar.

> Nota: en el plan gratis de Render el servicio "duerme" tras un rato sin uso; la primera visita puede tardar ~30 s en despertar.

## Correr en local
```bash
npm install
DATABASE_URL="tu-cadena-de-neon" npm start
# abre http://localhost:3000
```
