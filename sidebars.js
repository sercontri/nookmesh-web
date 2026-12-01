// Orden de la documentación, igual que docs/INDEX del repo nookmesh.
// Las etiquetas en inglés están en i18n/en/docusaurus-plugin-content-docs/current.json

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'index',
    {
      type: 'category',
      label: 'Primeros pasos',
      collapsed: false,
      items: ['getting-started/requirements', 'getting-started/installation', 'getting-started/quickstart'],
    },
    {
      type: 'category',
      label: 'Arquitectura',
      items: ['architecture/overview', 'architecture/components', 'architecture/data-flow', 'architecture/persistence'],
    },
    {
      type: 'category',
      label: 'Configuración',
      items: [
        'configuration/users',
        'configuration/subscriptions',
        'configuration/auth-generator',
        'configuration/filters',
        'configuration/visibility',
        'configuration/multi-device',
        'configuration/mqtt',
        'configuration/tls',
      ],
    },
    {
      type: 'category',
      label: 'Integraciones',
      items: ['integrations/owntracks', 'integrations/gurumaps', 'integrations/mapcss'],
    },
    {
      type: 'category',
      label: 'API',
      items: ['api/authentication', 'api/geojson-endpoints'],
    },
    {
      type: 'category',
      label: 'Resolución de problemas',
      items: ['troubleshooting/common-issues'],
    },
    {
      type: 'category',
      label: 'Hoja de ruta',
      items: ['roadmap/hybrid-location-roadmap'],
    },
    'changelog',
  ],
};

export default sidebars;
