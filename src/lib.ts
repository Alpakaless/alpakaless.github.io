import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

/** "pt/risotto" -> "risotto" */
export const slug = (id: string) => id.split('/').slice(1).join('/');

export const getProjetos = async (lang: Lang) =>
  (await getCollection('projetos', (p) => p.id.startsWith(`${lang}/`))).sort((a, b) => a.data.ordem - b.data.ordem);

export const getPosts = async (lang: Lang) =>
  (await getCollection('blog', (p) => p.id.startsWith(`${lang}/`) && (import.meta.env.DEV || !p.data.rascunho)))
    .sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
