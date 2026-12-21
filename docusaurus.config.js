// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const GITHUB = 'https://github.com/sercontri/nookmesh';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'NookMesh',
  tagline: 'La conexión que mantiene al grupo en ruta',
  titleDelimiter: '·',
  // ?v=2 obliga a los navegadores a olvidar el favicon antiguo del dominio (Squarespace).
  favicon: 'favicon.ico?v=2',

  url: 'https://www.nookmesh.com',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'sercontri',
  projectName: 'nookmesh-web',

  onBrokenLinks: 'throw',
  markdown: {
    // Los .md del repo se leen como Markdown normal (no MDX): admite JSON y < sin escapar.
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'warn'},
  },

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    localeConfigs: {
      es: {label: 'Español', htmlLang: 'es-ES'},
      en: {label: 'English', htmlLang: 'en-GB'},
    },
  },

  // Visitas anónimas con Umami (analytics.nookjunk.com): sin cookies, sin guardar la IP, respeta «No rastrear».
  // Umami sigue solo los cambios de página de Docusaurus (history API).
  scripts: [
    {
      src: 'https://analytics.nookjunk.com/cuenta.js',
      async: true,
      'data-website-id': 'eaabe4b6-4570-411c-b732-09856c03f1fc',
      'data-domains': 'www.nookmesh.com',
      'data-do-not-track': 'true',
    },
  ],

  headTags: [
    // Solo para el dueño: abrir la web con #no-contar (o #contar) hace que este navegador no cuente (o vuelva a contar)
    // sus visitas en Umami. No se ve en la web.
    {tagName: 'script', attributes: {}, innerHTML: "(function(){var f=function(){var h=location.hash;if(h!==\"#no-contar\"&&h!==\"#contar\")return;try{h===\"#no-contar\"?localStorage.setItem(\"umami.disabled\",\"1\"):localStorage.removeItem(\"umami.disabled\")}catch(e){}history.replaceState(null,\"\",location.pathname+location.search);var m=document.createElement(\"div\");m.textContent=h===\"#no-contar\"?\"Este navegador ya no cuenta sus visitas\":\"Este navegador vuelve a contar sus visitas\";m.style.cssText=\"position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;padding:10px 16px;border-radius:999px;background:#111;color:#fff;font:14px system-ui,sans-serif\";var poner=function(){document.body.appendChild(m);setTimeout(function(){m.remove()},2500)};document.body?poner():addEventListener(\"DOMContentLoaded\",poner)};f();addEventListener(\"hashchange\",f)})();"},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon-180.png?v=2'}},
    {tagName: 'link', attributes: {rel: 'manifest', href: '/site.webmanifest'}},
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#01000A'}},
    {
      tagName: 'link',
      attributes: {rel: 'preload', href: '/fonts/Archivo-Variable.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous'},
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: undefined,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
        sitemap: {changefreq: 'weekly', ignorePatterns: ['/search', '/en/search']},
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        language: ['es', 'en'],
        docsRouteBasePath: '/docs',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/og-nookmesh.png',
      metadata: [
        {name: 'description', content: 'Plataforma autoalojada y de código abierto para compartir ubicación en tiempo real en grupo, con OwnTracks, MQTT y Guru Maps.'},
      ],
      colorMode: {defaultMode: 'dark', respectPrefersColorScheme: false},
      navbar: {
        logo: {
          alt: 'NookMesh',
          src: 'img/nookmesh-horizontal-penumbra.svg',
          srcDark: 'img/nookmesh-horizontal-blanco.svg',
          width: 150,
          height: 27,
        },
        items: [
          {to: '/#como-funciona', label: 'Cómo funciona', position: 'left', activeBaseRegex: '^$', className: 'nav-ancla'},
          {to: '/#casos', label: 'Casos de uso', position: 'left', activeBaseRegex: '^$', className: 'nav-ancla'},
          {to: '/#hoja-de-ruta', label: 'Hoja de ruta', position: 'left', activeBaseRegex: '^$', className: 'nav-ancla'},
          {type: 'docSidebar', sidebarId: 'docs', label: 'Documentación', position: 'left'},
          {type: 'localeDropdown', position: 'right'},
          {href: 'https://buymeacoffee.com/nookmesh', position: 'right', className: 'header-coffee-link', 'aria-label': 'Buy Me a Coffee'},
          {href: GITHUB, position: 'right', className: 'header-github-link', 'aria-label': 'GitHub'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Proyecto',
            items: [
              {label: 'Documentación', to: '/docs'},
              {label: 'Inicio rápido', to: '/docs/getting-started/quickstart'},
              {label: 'Cambios', to: '/docs/changelog'},
              {label: 'Hoja de ruta', to: '/docs/roadmap/hybrid-location-roadmap'},
            ],
          },
          {
            title: 'Código abierto',
            items: [
              {label: 'GitHub', href: GITHUB},
              {label: 'Política de seguridad', href: `${GITHUB}/blob/main/.github/SECURITY.md`},
              {label: 'Licencia AGPLv3', href: `${GITHUB}/blob/main/LICENSE`},
              {label: 'Informar de un error', href: `${GITHUB}/issues`},
            ],
          },
          {
            title: 'Apoyo',
            items: [
              {label: 'GitHub Sponsors', href: 'https://github.com/sponsors/sercontri'},
              {label: 'Buy Me a Coffee', href: 'https://buymeacoffee.com/nookmesh'},
              {label: 'NookJunk', href: 'https://www.nookjunk.com'},
            ],
          },
        ],
        copyright:
          process.env.DOCUSAURUS_CURRENT_LOCALE === 'en'
            ? `NookMesh · a NookJunk project · ${new Date().getFullYear()}`
            : `NookMesh · un proyecto de NookJunk · ${new Date().getFullYear()}`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'json', 'yaml', 'ini'],
      },
      docs: {sidebar: {hideable: true}},
    }),
};

export default config;
