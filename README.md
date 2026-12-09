# Kadiz API (`kadiz-api`)

Backend central del ecosistema **Kadiz** para la gestión integral de un centro de odontología (citas médicas, expedientes clínicos de pacientes, catálogos operativos, facturación y usuarios).

> **Rol en la solución:** Única fuente de verdad de la lógica de negocio, validaciones, autenticación/autorización, acceso a base de datos (Prisma + PostgreSQL) y servicios externos (correos, almacenamiento de archivos/radiografías). Tanto `kadiz-web` como `kadiz-app` consumen esta API.

---

## Stack técnico actual

- **Runtime & Lenguaje:** Node.js + TypeScript (`tsx`, `esbuild`)
- **Framework HTTP:** Express 4
- **ORM & Base de datos:** Prisma (`@prisma/client` v6) + PostgreSQL (`docker-compose.yml` con Postgres 17.5)
- **Validación:** Zod
- **Autenticación & Seguridad:** JWT (`jsonwebtoken`, `passport-jwt`), `bcrypt`, `helmet`, `cors`, `express-rate-limit`
- **Observabilidad & Docs:** `pino`, `pino-http`, `swagger-jsdoc`, `swagger-ui-express`
- **Servicios auxiliares:** `resend` + `@react-email/components` (correos), `@aws-sdk/client-s3` (archivos en R2/S3)
- **Testing & Calidad:** Vitest, Supertest, ESLint, Prettier, Husky (`yarn`)

---

## Alcance funcional por features (Roadmap)

### Fase 1 — Núcleo y Back-office base (Prioridad inicial con `kadiz-web`)
1. **Infraestructura base y Auth (`/auth`, `/health`)**
   - Healthcheck, manejo centralizado de errores, documentación OpenAPI/Swagger (`/docs`).
   - Registro/login con JWT (access + refresh token), recuperación de contraseña.
   - Control de acceso por roles (RBAC): `ADMIN`, `DOCTOR` (odontólogo), `RECEPTIONIST`, `PATIENT`.
2. **Catálogos y Configuración del Centro (`/catalogs`, `/clinic`)**
   - Sedes / consultorios (sillones dentales).
   - Especialidades odontológicas (ortodoncia, endodoncia, periodoncia, etc.).
   - Catálogo de servicios/tratamientos (código, duración estimada en minutos, precio base, categoría).
   - Horarios de atención del centro y disponibilidad por odontólogo.
3. **Gestión de Personal y Odontólogos (`/staff`, `/doctors`)**
   - Perfil profesional, cédula, especialidades asignadas, bloques de horario laboral y ausencias/vacaciones.
4. **Pacientes y Expediente Clínico (`/patients`, `/records`)**
   - Ficha de paciente (datos personales, contacto de emergencia, alergias, antecedentes médicos).
   - Historia clínica odontológica y notas de evolución por consulta.
   - Odontograma (estado por pieza dental / caras y registro histórico de hallazgos y tratamientos).
   - Adjuntos clínicos (radiografías, fotografías, consentimientos informados firmados) en S3/R2.

### Fase 2 — Agenda y Operación Clínica
5. **Citas Médicas (`/appointments`)**
   - Cálculo de slots disponibles por odontólogo, consultorio y duración del tratamiento.
   - Creación, reprogramación, cancelación y control de estados (`PENDING`, `CONFIRMED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`, `NO_SHOW`).
   - Prevención de traslapes (doble reserva de odontólogo o sillón).
   - Recordatorios automáticos por correo (Resend).
6. **Planes de Tratamiento y Presupuestos (`/treatment-plans`)**
   - Presupuestos por paciente con desglose de procedimientos, aprobación y seguimiento de avance por sesiones.

### Fase 3 — Cobranza, Reportes y Soporte Móvil
7. **Pagos y Facturación (`/payments`, `/invoices`)**
   - Registro de abonos/pagos parciales por tratamiento o cita, métodos de pago y recibos.
8. **Notificaciones y Auditoría (`/notifications`, `/audit`)**
   - Notificaciones push (para `kadiz-app`) y bitácora de cambios críticos en expedientes.

---

## Estructura actual del proyecto

```text
kadiz-api/
├── docker-compose.yml       # PostgreSQL local para desarrollo/tests (puerto 5433)
├── prisma.config.ts         # Configuración de Prisma (schema, migrations, seed)
└── src/
    ├── config/              # Variables de entorno validadas con Zod y CORS
    ├── lib/                 # Logger (Pino), cliente Prisma, singleton
    ├── modules/             # Módulos de dominio por feature (auth, patients, etc.)
    ├── routes/              # Enrutadores base (health)
    └── shared/              # Middleware, tipos y utilidades compartidas
```

> **Convención sugerida por feature:** dentro de `src/modules/<feature>/` agrupar `*.routes.ts`, `*.controller.ts`, `*.service.ts`, `*.schema.ts` (Zod) y `*.test.ts`.

---

## Comandos principales

```bash
# Levantar base de datos de desarrollo/tests
docker compose up -d

# Desarrollo (hot reload)
yarn dev

# Validación de código
yarn check            # format:check + lint + type-check
yarn test             # Vitest

# Prisma
yarn prisma:generate
yarn db:migrate
yarn db:seed
yarn prisma:studio
```
