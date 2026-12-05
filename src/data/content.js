// Textos de la portada en español e inglés.
// Todo lo que aparece como disponible está implementado en github.com/sercontri/nookmesh.
// Lo que no existe todavía va solo en «roadmap.next», rotulado como no implementado.

const content = {
  es: {
    meta: {
      title: 'Ubicación en tiempo real para grupos, en tu propio servidor',
      description:
        'NookMesh es una plataforma autoalojada y de código abierto para compartir ubicación en tiempo real en grupo, con OwnTracks, MQTT y Guru Maps.',
    },
    hero: {
      eyebrow: 'Código abierto · Autoalojado',
      title: 'La conexión que mantiene al grupo en ruta',
      lead:
        'NookMesh comparte la posición de tu grupo en tiempo real desde tu propio servidor. Cada persona publica con OwnTracks y ve al resto en Guru Maps, sin pasar por la nube de nadie.',
      primary: 'Empezar',
      secondary: 'Ver en GitHub',
      meta: ['OwnTracks', 'MQTT', 'Docker', 'Guru Maps', 'AGPLv3'],
      version: 'Versión',
      caption: 'Captura real de NookMesh en Guru Maps',
    },
    features: {
      kicker: 'Qué ofrece',
      title: 'Todo lo necesario para seguir al grupo, nada que no controles',
      items: [
        {icon: 'senal', title: 'Tiempo real', text: 'Las ubicaciones llegan desde OwnTracks por MQTT y se publican al momento como GeoJSON.'},
        {icon: 'servidor', title: '100 % autoalojado', text: 'Funciona en un NAS, un mini PC, un VPS o cualquier Linux con Docker. Tus datos no salen de ahí.'},
        {icon: 'capas', title: 'Directo en Guru Maps', text: 'Cada persona añade una capa a Guru Maps y ve al grupo sobre sus mapas, también sin conexión.'},
        {icon: 'llave', title: 'Credenciales por persona', text: 'Usuario MQTT y token de API individuales, con ACL generadas automáticamente.'},
        {icon: 'visible', title: 'Visibilidad por grupos', text: 'Decides quién ve a quién. Cada usuario recibe solo las posiciones que tiene permitidas.'},
        {icon: 'dispositivo', title: 'Varios dispositivos', text: 'Un usuario puede publicar desde el móvil, la moto o el coche con identidades separadas.'},
        {icon: 'usuarios', title: 'Altas y caducidades', text: 'Usuarios activos, desactivados o caducados, con renovaciones automáticas para clubes y grupos.'},
        {icon: 'privacidad', title: 'Cifrado en tránsito', text: 'MQTT sobre TLS y HTTPS recomendados para producción. Sin dependencias cloud obligatorias.'},
      ],
    },
    how: {
      kicker: 'Cómo funciona',
      title: 'De tu móvil al mapa del grupo, sin intermediarios',
      lead:
        'Cada pieza es un contenedor Docker con una sola responsabilidad. La autenticación, los permisos y el filtrado ocurren dentro de tu infraestructura.',
      steps: [
        {icon: 'dispositivo', name: 'OwnTracks', role: 'Captura', text: 'La app del móvil publica la posición.'},
        {icon: 'senal', name: 'Mosquitto', role: 'Transporte', text: 'Broker MQTT con usuario y ACL por persona.'},
        {icon: 'grabar', name: 'Recorder', role: 'Persistencia', text: 'OwnTracks Recorder guarda la última posición.'},
        {icon: 'ruta', name: 'Worker', role: 'Transformación', text: 'Genera el GeoJSON con estado y rumbo.'},
        {icon: 'llave', name: 'API', role: 'Acceso', text: 'FastAPI filtra lo que cada token puede ver.'},
        {icon: 'capas', name: 'Guru Maps', role: 'Visualización', text: 'Muestra al grupo sobre el mapa.'},
      ],
      provisioning:
        'Un generador (auth/generate.sh) crea credenciales, ACL, tokens y reglas de visibilidad a partir de un único users.json. El servicio de suscripciones lo ejecuta de forma programada para aplicar caducidades y renovaciones.',
      more: 'Arquitectura en detalle',
    },
    map: {
      kicker: 'En el mapa',
      title: 'De un vistazo: quién va, por dónde y desde cuándo',
      lead:
        'Cada integrante aparece como un círculo con sus iniciales. El borde indica la antigüedad de su última posición, el relleno su rol y una marca negra muestra el rumbo cuando lo hay.',
      states: [
        {stroke: 'green', label: 'Al momento', detail: 'menos de 5 min'},
        {stroke: 'orange', label: 'Con retraso', detail: 'de 5 a 29 min'},
        {stroke: 'red', label: 'Antigua', detail: 'de 30 a 60 min'},
      ],
      statesTitle: 'Borde: antigüedad de la posición',
      rolesTitle: 'Relleno: rol',
      roles: [
        {rol: 'usuario', label: 'Integrante'},
        {rol: 'staff', label: 'Staff'},
      ],
      hidden: 'Pasado el tiempo máximo configurado, la posición deja de mostrarse.',
      today: 'Detalle de una ruta real en Guru Maps',
    },
    cases: {
      kicker: 'Casos de uso',
      title: 'Nació para rodar en moto entre amigos',
      lead: 'Su arquitectura modular sirve para cualquier grupo que quiera saber dónde está cada uno sin ceder sus datos.',
      items: [
        {icon: 'moto', title: 'Rutas en moto', text: 'Ve la posición de tus compañeros durante la ruta o en viajes largos, directamente en Guru Maps.'},
        {icon: 'grupo', title: 'Familia y amigos', text: 'Comparte ubicación solo con personas de confianza y con reglas de visibilidad a medida.'},
        {icon: 'a-pie', title: 'Outdoor', text: 'Senderismo, bici, 4x4 o cualquier actividad donde coordinar posiciones sea útil.'},
        {icon: 'usuarios', title: 'Clubes y asociaciones', text: 'Acceso temporal para socios con caducidades y renovaciones automáticas, sin servicios externos.'},
        {icon: 'servidor', title: 'Self-hosters', text: 'Para quien quiere controlar la infraestructura, el almacenamiento y la autenticación.'},
      ],
    },
    privacy: {
      kicker: 'Privacidad',
      title: 'Tus ubicaciones se quedan en tu casa',
      lead: 'NookMesh está pensado para quien valora la privacidad, el control y poder auditar lo que pasa con sus datos.',
      points: [
        'Las posiciones se guardan en tu infraestructura, no en la nube de un tercero.',
        'Cada persona tiene sus propias credenciales MQTT y su propio token de API.',
        'Las reglas de visibilidad deciden qué ve cada usuario.',
        'Caducidades y renovaciones se gestionan en local.',
        'Código abierto bajo AGPLv3: puedes revisar cada línea.',
      ],
    },
    install: {
      kicker: 'Instalación',
      title: 'En marcha en cinco pasos',
      lead: 'Necesitas un host Linux o NAS con Docker y Docker Compose v2, jq y openssl. Recomendado: dominio propio y certificados TLS.',
      steps: [
        {title: 'Clona el repositorio', code: 'git clone https://github.com/sercontri/nookmesh.git\ncd nookmesh'},
        {
          title: 'Copia la configuración de ejemplo',
          code: 'cp config/users.example.json config/users.json\ncp config/filtros.example.env config/filtros.env\ncp config/recorder.example.env config/recorder.env',
        },
        {title: 'Genera credenciales y permisos', code: './auth/generate.sh'},
        {
          title: 'Arranca los servicios',
          code:
            'docker compose -f mqtt/docker-compose.yml up -d\ndocker compose -f recorder/docker-compose.yml up -d\ndocker compose -f worker/docker-compose.yml up -d\ndocker compose -f api/docker-compose.yml up -d\ndocker compose -f subscriptions/docker-compose.yml up -d',
        },
        {title: 'Conecta OwnTracks y Guru Maps', text: 'Configura la app OwnTracks de cada persona y añade la capa GeoJSON en Guru Maps. El repo incluye un overlay de ejemplo para importarlo directamente.'},
      ],
      cta: 'Guía de instalación completa',
    },
    roadmap: {
      kicker: 'Hoja de ruta',
      title: 'Lo que hay y lo que viene',
      todayTitle: 'Disponible hoy',
      today: [
        'OwnTracks + MQTT + Recorder',
        'API GeoJSON protegida por token',
        'Visibilidad por grupos',
        'Multiusuario y multidispositivo',
        'Caducidades y suscripciones',
        'Integración con Guru Maps y MapCSS',
      ],
      nextTitle: 'En el horizonte',
      nextBadge: 'No implementado todavía',
      next: [
        'Redes mesh con Meshtastic para zonas sin cobertura',
        'Despliegues híbridos LTE + mesh',
        'Panel de administración web',
        'Más clientes GeoJSON compatibles',
        'Mejor observabilidad y despliegue más sencillo',
      ],
      more: 'Leer la hoja de ruta híbrida',
    },
    support: {
      kicker: 'Código abierto',
      title: 'Un proyecto independiente, abierto a quien quiera sumar',
      lead:
        'NookMesh se desarrolla en tiempo personal y se publica bajo licencia AGPLv3: puedes usarlo, modificarlo y desplegarlo libremente.',
      ways: [
        {label: 'Dar una estrella en GitHub', href: 'https://github.com/sercontri/nookmesh'},
        {label: 'Informar de un error o proponer mejoras', href: 'https://github.com/sercontri/nookmesh/issues'},
        {label: 'Apoyar en GitHub Sponsors', href: 'https://github.com/sponsors/sercontri'},
        {label: 'Invítame a un café (Buy Me a Coffee)', href: 'https://buymeacoffee.com/nookmesh'},
      ],
    },
  },

  en: {
    meta: {
      title: 'Real-time location for groups, on your own server',
      description:
        'NookMesh is a self-hosted, open-source platform for sharing real-time location within a group, built on OwnTracks, MQTT and Guru Maps.',
    },
    hero: {
      eyebrow: 'Open source · Self-hosted',
      title: 'The connection that keeps the group on route',
      lead:
        'NookMesh shares your group’s position in real time from your own server. Everyone publishes with OwnTracks and sees the rest in Guru Maps, without going through anyone else’s cloud.',
      primary: 'Get started',
      secondary: 'View on GitHub',
      meta: ['OwnTracks', 'MQTT', 'Docker', 'Guru Maps', 'AGPLv3'],
      version: 'Version',
      caption: 'Real screenshot of NookMesh in Guru Maps',
    },
    features: {
      kicker: 'What it offers',
      title: 'Everything needed to follow the group, nothing you don’t control',
      items: [
        {icon: 'senal', title: 'Real time', text: 'Locations arrive from OwnTracks over MQTT and are published instantly as GeoJSON.'},
        {icon: 'servidor', title: '100% self-hosted', text: 'Runs on a NAS, a mini PC, a VPS or any Linux host with Docker. Your data stays there.'},
        {icon: 'capas', title: 'Straight into Guru Maps', text: 'Everyone adds one layer to Guru Maps and sees the group on their maps, offline maps included.'},
        {icon: 'llave', title: 'Per-person credentials', text: 'Individual MQTT users and API tokens, with ACLs generated automatically.'},
        {icon: 'visible', title: 'Group visibility', text: 'You decide who sees whom. Each user only receives the positions they are allowed to see.'},
        {icon: 'dispositivo', title: 'Multiple devices', text: 'One user can publish from their phone, motorbike or car with separate identities.'},
        {icon: 'usuarios', title: 'Accounts and expiry', text: 'Active, disabled or expired users, with automatic renewals for clubs and groups.'},
        {icon: 'privacidad', title: 'Encrypted in transit', text: 'MQTT over TLS and HTTPS recommended for production. No mandatory cloud dependencies.'},
      ],
    },
    how: {
      kicker: 'How it works',
      title: 'From your phone to the group map, with no middlemen',
      lead:
        'Each piece is a Docker container with a single job. Authentication, permissions and filtering all happen inside your infrastructure.',
      steps: [
        {icon: 'dispositivo', name: 'OwnTracks', role: 'Capture', text: 'The phone app publishes the position.'},
        {icon: 'senal', name: 'Mosquitto', role: 'Transport', text: 'MQTT broker with per-person users and ACLs.'},
        {icon: 'grabar', name: 'Recorder', role: 'Storage', text: 'OwnTracks Recorder keeps the latest position.'},
        {icon: 'ruta', name: 'Worker', role: 'Transform', text: 'Builds the GeoJSON with status and heading.'},
        {icon: 'llave', name: 'API', role: 'Access', text: 'FastAPI filters what each token can see.'},
        {icon: 'capas', name: 'Guru Maps', role: 'Display', text: 'Shows the group on the map.'},
      ],
      provisioning:
        'A generator (auth/generate.sh) creates credentials, ACLs, tokens and visibility rules from a single users.json. The subscriptions service runs it on a schedule to apply expiries and renewals.',
      more: 'Architecture in depth',
    },
    map: {
      kicker: 'On the map',
      title: 'At a glance: who is riding, where, and since when',
      lead:
        'Each member appears as a circle with their initials. The border shows how old their last position is, the fill shows their role, and a black mark shows the heading when available.',
      states: [
        {stroke: 'green', label: 'Live', detail: 'under 5 min'},
        {stroke: 'orange', label: 'Delayed', detail: '5 to 29 min'},
        {stroke: 'red', label: 'Old', detail: '30 to 60 min'},
      ],
      statesTitle: 'Border: age of the position',
      rolesTitle: 'Fill: role',
      roles: [
        {rol: 'usuario', label: 'Member'},
        {rol: 'staff', label: 'Staff'},
      ],
      hidden: 'Once the configured maximum age is reached, the position is no longer shown.',
      today: 'Close-up of a real ride in Guru Maps',
    },
    cases: {
      kicker: 'Use cases',
      title: 'Born for motorbike rides with friends',
      lead: 'Its modular architecture suits any group that wants to know where everyone is without giving away their data.',
      items: [
        {icon: 'moto', title: 'Motorbike routes', text: 'See your companions during the ride or on long trips, right in Guru Maps.'},
        {icon: 'grupo', title: 'Family and friends', text: 'Share your location only with people you trust, with tailored visibility rules.'},
        {icon: 'a-pie', title: 'Outdoors', text: 'Hiking, cycling, 4x4 or any activity where coordinating positions helps.'},
        {icon: 'usuarios', title: 'Clubs and associations', text: 'Temporary member access with automatic expiry and renewals, no external services.'},
        {icon: 'servidor', title: 'Self-hosters', text: 'For anyone who wants full control of infrastructure, storage and authentication.'},
      ],
    },
    privacy: {
      kicker: 'Privacy',
      title: 'Your locations stay at home',
      lead: 'NookMesh is built for people who value privacy, control and being able to audit what happens to their data.',
      points: [
        'Positions are stored on your infrastructure, not in a third-party cloud.',
        'Everyone has their own MQTT credentials and API token.',
        'Visibility rules decide what each user can see.',
        'Expiry and renewals are handled locally.',
        'Open source under AGPLv3: you can review every line.',
      ],
    },
    install: {
      kicker: 'Installation',
      title: 'Up and running in five steps',
      lead: 'You need a Linux host or NAS with Docker and Docker Compose v2, jq and openssl. Recommended: your own domain and TLS certificates.',
      steps: [
        {title: 'Clone the repository', code: 'git clone https://github.com/sercontri/nookmesh.git\ncd nookmesh'},
        {
          title: 'Copy the example configuration',
          code: 'cp config/users.example.json config/users.json\ncp config/filtros.example.env config/filtros.env\ncp config/recorder.example.env config/recorder.env',
        },
        {title: 'Generate credentials and permissions', code: './auth/generate.sh'},
        {
          title: 'Start the services',
          code:
            'docker compose -f mqtt/docker-compose.yml up -d\ndocker compose -f recorder/docker-compose.yml up -d\ndocker compose -f worker/docker-compose.yml up -d\ndocker compose -f api/docker-compose.yml up -d\ndocker compose -f subscriptions/docker-compose.yml up -d',
        },
        {title: 'Connect OwnTracks and Guru Maps', text: 'Set up each person’s OwnTracks app and add the GeoJSON layer in Guru Maps. The repo includes an example overlay you can import directly.'},
      ],
      cta: 'Full installation guide',
    },
    roadmap: {
      kicker: 'Roadmap',
      title: 'What’s here and what’s coming',
      todayTitle: 'Available today',
      today: [
        'OwnTracks + MQTT + Recorder',
        'Token-protected GeoJSON API',
        'Group visibility',
        'Multi-user and multi-device',
        'Expiry and subscriptions',
        'Guru Maps and MapCSS integration',
      ],
      nextTitle: 'On the horizon',
      nextBadge: 'Not implemented yet',
      next: [
        'Mesh networks with Meshtastic for areas without coverage',
        'Hybrid LTE + mesh deployments',
        'Web admin panel',
        'More compatible GeoJSON clients',
        'Better observability and simpler deployment',
      ],
      more: 'Read the hybrid roadmap',
    },
    support: {
      kicker: 'Open source',
      title: 'An independent project, open to anyone who wants to help',
      lead:
        'NookMesh is built in spare time and released under the AGPLv3 licence: you are free to use, modify and deploy it.',
      ways: [
        {label: 'Star it on GitHub', href: 'https://github.com/sercontri/nookmesh'},
        {label: 'Report a bug or suggest improvements', href: 'https://github.com/sercontri/nookmesh/issues'},
        {label: 'Support on GitHub Sponsors', href: 'https://github.com/sponsors/sercontri'},
        {label: 'Buy me a coffee', href: 'https://buymeacoffee.com/nookmesh'},
      ],
    },
  },
};

export default content;
