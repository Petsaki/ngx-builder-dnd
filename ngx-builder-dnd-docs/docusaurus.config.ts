import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Pragmatic drag-and-drop for Angular',
  tagline:
    'ngx-builder-dnd offers a directive-driven drag-and-drop engine. With the ease and familiarity of the Angular ecosystem, you can create editors, nested builders, and intricate layouts with complete control, extensibility, and reactive events.',
  favicon: 'img/ngx_builder_dnd_favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://petsaki.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/ngx-builder-dnd',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'Petsaki', // Usually your GitHub org/user name.
  projectName: 'ngx-builder-dnd', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  customFields: {
    heroTitle: ['Pragmatic', 'drag-and-drop', 'for Angular'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'ngx-builder-dnd',
      logo: {
        alt: 'ngx builder dnd logo',
        src: 'img/ngx_builder_dnd_logo.svg',
        className: 'ngx-builder-dnd--logo',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://github.com/Petsaki/ngx-builder-dnd',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/docs/intro',
            },
            {
              label: 'Examples',
              to: '/docs/example',
            },
            {
              label: 'API',
              to: '/docs/apis/directives/drop-list',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'StackBlitz Demo',
              href: 'https://stackblitz.com/fork/github/Petsaki/ngx-builder-dnd',
            },
            {
              label: 'Pragmatic DnD',
              href: 'https://atlassian.design/components/pragmatic-drag-and-drop/about',
            },
          ],
        },
        {
          title: 'Help',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Petsaki/ngx-builder-dnd',
            },
            {
              label: 'Report an Issue',
              href: 'https://github.com/Petsaki/ngx-builder-dnd/issues',
            },
          ],
        },
        {
          title: 'Profiles',
          items: [
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/marios-giatsidis-789b19250/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Giatsidis Marios, Inc. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
