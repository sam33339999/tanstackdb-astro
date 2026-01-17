// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  server: {
      host: true,
      port: 4321,
	},

  integrations: [
      starlight({
          title: 'TanStack DB 文檔',
          description: 'TanStack DB 是響應式的 API 客戶端資料存儲',
          logo: {
              src: './src/assets/logo.svg',
          },
          social: [
              { icon: 'github', label: 'GitHub', href: 'https://github.com/TanStack/db' },
              { icon: 'discord', label: 'Discord', href: 'https://discord.gg/DwCjzSWUEP' },
          ],
          sidebar: [
              {
                  label: '開始使用',
                  items: [
                      { label: '概觀', slug: 'getting-started/overview' },
                      { label: '快速開始', slug: 'getting-started/quick-start' },
                      { label: '安裝', slug: 'getting-started/installation' },
                  ],
              },
              {
                  label: '指南',
                  items: [
                      { label: 'Live Queries', slug: 'guides/live-queries' },
                      { label: '變更 (Mutations)', slug: 'guides/mutations' },
                      { label: 'Schema 驗證', slug: 'guides/schemas' },
                      { label: '錯誤處理', slug: 'guides/error-handling' },
                      { label: 'Collection Options Creators', slug: 'guides/collection-creators' },
                  ],
              },
              {
                  label: 'Collections',
                  items: [
                      { label: 'Query Collection', slug: 'collections/query-collection' },
                      { label: 'Electric Collection', slug: 'collections/electric-collection' },
                      { label: 'TrailBase Collection', slug: 'collections/trailbase-collection' },
                      { label: 'RxDB Collection', slug: 'collections/rxdb-collection' },
                      { label: 'PowerSync Collection', slug: 'collections/powersync-collection' },
                      { label: 'LocalStorage Collection', slug: 'collections/localstorage-collection' },
                      { label: 'LocalOnly Collection', slug: 'collections/localonly-collection' },
                  ],
              },
              {
                  label: '框架整合',
                  items: [
                      { label: 'React', slug: 'frameworks/react' },
                      { label: 'Vue', slug: 'frameworks/vue' },
                      { label: 'Angular', slug: 'frameworks/angular' },
                      { label: 'Solid', slug: 'frameworks/solid' },
                      { label: 'Svelte', slug: 'frameworks/svelte' },
                  ],
              },
              {
                  label: 'API 參考',
                  items: [
                      { label: '核心 API', slug: 'reference/core-api' },
                      { label: 'Collection', slug: 'reference/collection' },
                      { label: 'createCollection', slug: 'reference/create-collection' },
                      { label: 'liveQueryCollectionOptions', slug: 'reference/live-query-collection-options' },
                      { label: 'createLiveQueryCollection', slug: 'reference/create-live-query-collection' },
                      { label: 'createOptimisticAction', slug: 'reference/create-optimistic-action' },
                      { label: 'createTransaction', slug: 'reference/create-transaction' },
                      { label: 'React Hooks', slug: 'reference/react-hooks' },
                  ],
              },
          ],
      }),
	],

  adapter: cloudflare(),
});