![architecute of application](image.png)
Layer 1 — Clients. React Native mobile app and a React web app. Both talk via REST for normal API calls and WebSocket for real-time chat.

Layer 2 — NGINX. Single entry point. Routes /api/auth/* → Auth Service, /api/chat/* → Chat Service, /api/users/* → User Service. Also handles rate limiting and SSL.

Layer 3 — 3 Node.js services each in their own Docker container. Auth handles register/login/JWT. Chat handles sending and reading messages. User handles profiles and friend lists. The WebSocket Server sits under Chat Service and handles real-time delivery.

Layer 4 — Kafka. When a message is sent, Chat Service publishes to message.sent. Three workers consume: fan-out delivers to the recipient's socket, notification sends a push/email if offline, read-receipt marks the message as delivered.

Layer 5 — Databases. MongoDB for users and messages (flexible schema, easy to start). Redis for sessions, JWT blacklist, and online/offline status. PostgreSQL for auth records (reliable for login data).

Layer 6 — AWS. Docker Compose to run everything locally. AWS EC2 to host the containers in production. AWS S3 for image/media uploads. GitHub Actions to auto-deploy on every push to main.

Build order — start with Auth Service + PostgreSQL + JWT, then Chat Service + MongoDB + WebSocket, then wire up NGINX, then add Kafka + workers last. You'll have a working app before you ever touch Kafka.
