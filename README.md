# autocommit-cli

> CLI de productividad para devs: detecta cambios, hace commit automático inteligente y push a GitHub.

[![npm version](https://badge.fury.io/js/autocommit-cli.svg)](https://www.npmjs.com/package/autocommit-cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js >=18](https://img.shields.io/badge/node-%3E%3D18-blue.svg)](https://nodejs.org/)

---

## ¿Qué hace?

`autocommit` vigila tu carpeta de trabajo por cambios y los commitea automáticamente en segundo plano. Olvidate de `git add . && git commit -m "..." && git push` todos los días.

### Features

- **Modo vigila** — corre en background, detecta cambios cada X ms
- **Modo una vez** — commit + push de un solo ciclo
- **Push automático** — configura si querés que pushee
- **Mensaje personalizado** — definí tu propio mensaje de commit
- **Intervalo configurable** — cada cuánto revisar cambios
- **Sin dependencias nativas** — puro Node.js + simple-git

---

## Instalación

```bash
npm install -g autocommit-cli
```

## Licencia / Compra

`autocommit-cli` es software de pago. Compra tu licencia para desbloquear todas las features:

👉 **[Comprar licencia — $49 USD](https://buy.stripe.com/5kQ28k15OgIM4el4Qg7g411)**

La licencia otorga uso ilimitado, actualizaciones gratuitas y soporte por email.

O clonar e instalar localmente:

```bash
git clone https://github.com/Automaton-Guille/autocommit-cli.git
cd autocommit-cli
npm install && npm run build
npm link
```

---

## Uso

### Modo vigila (recomendado)

```bash
# Vigila todo el tiempo y pushea automáticamente cada 5 segundos
autocommit watch

# Con intervalo personalizado
autocommit watch --interval 10000

# Sin push automático
autocommit watch --no-push
```

### Una sola vez

```bash
autocommit once
autocommit once --message "feat: nuevo feature X"
```

### Ver estado

```bash
autocommit status
```

### Configurar

```bash
autocommit config --set autoPush=true
autocommit config --set commitInterval=5000
```

---

## Configuración por defecto

| Key | Default | Descripción |
|-----|---------|-------------|
| `autoPush` | `true` | Pushear después de cada commit |
| `commitInterval` | `5000` | Intervalo en ms entre revisiones |
| `defaultMessage` | `autocommit: cambios detectados` | Mensaje de commit por defecto |
| `gitRemote` | `origin` | Remoto de git |
| `gitBranch` | `master` | Rama por defecto |

---

## ¿Cómo funciona?

1. Revisa `git status` para detectar cambios
2. Si hay archivos modificados/creados/borrados:
   - Hace `git add .`
   - Genera mensaje con la lista de archivos
   - Hace `git commit`
   - Si `autoPush=true`, hace `git push`
3. Si no hay cambios, espera el intervalo
4. Loop infinito hasta que lo pares (Ctrl+C)

---

## Requisitos

- Node.js >= 18
- Git instalado
- Un repositorio git inicializado

---

## Casos de uso

- **Devs que quieren backup automático** — cada cambio se guarda en git sin acordarte
- **Bootcamps / pair programming** — commit automático de cada experimento
- **Scripts largos / pipeline** — se guarda el progreso cada pocos minutos
- **Contenido markdown** — cada edición se registra automáticamente

---

## Roadmap

- [ ] Configurar `.autocommitrc` en la raíz del proyecto
- [ ] Soporte para `.gitignore` y paths específicos
- [ ] Integración con GitHub Actions
- [ ] Webhooks de notificación (Telegram/Discord/Slack)
- [ ] Historial en SQLite (sin depender de git siempre)

---

## Licencia

MIT © 2026 Automaton Mío / Guillermo Villalba

---

## Soporte

Issues en GitHub: https://github.com/Automaton-Guille/autocommit-cli/issues
