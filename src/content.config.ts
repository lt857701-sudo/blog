import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const categoriaBlogEnum = z.enum([
  'seo-marketing-digital',
  'links-redes-sociais',
  'tecnologia-desenvolvimento',
  'produtividade-digital',
  'inteligencia-artificial',
  'negocios-digitais',
  'marketing-digital',
]);

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string().min(5),
    seoTitle: z.string().min(5).max(70).optional(),
    resumo: z.string().min(20),
    categoria: categoriaBlogEnum,
    editoria: z.enum(['atualizacoes']).optional(),
    tags: z.array(z.string()).default([]),
    autor: z.string().min(2),
    dataPublicacao: z.coerce.date(),
    dataAtualizacao: z.coerce.date().optional(),
    imagem: z.string().startsWith('/img/'),
    imagemAlt: z.string().min(5),
    destaque: z.boolean().default(false),
    ordemDestaque: z.number().int().positive().optional(),
    rascunho: z.boolean().default(false),
    tipo: z.enum(['artigo', 'tutorial', 'guia', 'comparativo', 'analise', 'opiniao', 'atualizacao']).default('artigo'),
    patrocinado: z.boolean().default(false),
    patrocinador: z.string().optional(),
    patrocinadorLinks: z
      .array(
        z.object({
          label: z.string().min(1).max(40),
          url: z.string().url(),
          tipo: z
            .enum(['whatsapp', 'instagram', 'facebook', 'linkedin', 'youtube', 'tiktok', 'site', 'email', 'outro'])
            .default('outro'),
        })
      )
      .optional(),
    servicoRelacionado: z.string().optional(),
    fontes: z
      .array(
        z.object({
          nome: z.string().min(2),
          url: z.string().url(),
        })
      )
      .optional(),
    canonical: z.string().url().optional(),
  }),
});

const autores = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/autores' }),
  schema: z.object({
    nome: z.string().min(2),
    cargo: z.string().min(2),
    bio: z.string().min(10),
    avatar: z.string().startsWith('/img/').optional(),
    avatarAlt: z.string().optional(),
    responsavelEditorial: z.boolean().default(false),
    links: z
      .array(
        z.object({
          nome: z.string(),
          url: z.string().url(),
        })
      )
      .optional(),
    rascunho: z.boolean().default(false),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/paginas' }),
  schema: z.object({
    titulo: z.string().min(2),
    seoTitle: z.string().min(2).max(70).optional(),
    resumo: z.string().min(15),
    dataAtualizacao: z.coerce.date().optional(),
    noindex: z.boolean().default(false),
  }),
});

const servicos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/servicos' }),
  schema: z.object({
    titulo: z.string().min(3),
    seoTitle: z.string().min(5).max(70).optional(),
    resumo: z.string().min(20),
    imagem: z.string().startsWith('/img/').optional(),
    imagemAlt: z.string().min(5).optional(),
    ordem: z.number().int().positive(),
    problema: z.string().min(20),
    publico: z.string().min(20),
    escopo: z.array(z.string().min(3)),
    etapas: z.array(
      z.object({
        titulo: z.string().min(2),
        descricao: z.string().min(5),
      })
    ),
    faq: z
      .array(
        z.object({
          pergunta: z.string().min(5),
          resposta: z.string().min(10),
        })
      )
      .default([]),
    prazoCondicoes: z.string().optional(),
    artigosRelacionados: z.array(z.string()).default([]),
    rascunho: z.boolean().default(false),
  }),
});

const patrocinadorLinkSchema = z.object({
  label: z.string().min(1).max(40),
  url: z.string().url(),
  tipo: z
    .enum(['whatsapp', 'instagram', 'facebook', 'linkedin', 'youtube', 'tiktok', 'site', 'email', 'outro'])
    .default('outro'),
});

const patrocinadores = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/patrocinadores' }),
  schema: z.object({
    nome: z.string().min(2),
    titulo: z.string().min(5),
    seoTitle: z.string().min(5).max(70).optional(),
    resumo: z.string().min(20),
    segmento: z.string().optional(),
    imagem: z.string().startsWith('/img/'),
    imagemAlt: z.string().min(5),
    links: z.array(patrocinadorLinkSchema).default([]),
    ordem: z.number().int().positive().default(99),
    rascunho: z.boolean().default(false),
  }),
});

const ofertas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/ofertas' }),
  schema: z.object({
    titulo: z.string().min(3).max(90),
    seoTitle: z.string().min(5).max(70).optional(),
    resumo: z.string().min(20).max(220),
    descricaoSeo: z.string().min(70).max(160),
    categoria: z.string().min(2).max(40),
    link: z.string().url(),
    imagem: z.string().startsWith('/img/').optional(),
    imagemAlt: z.string().min(5).optional(),
    imagemLargura: z.number().int().positive().optional(),
    imagemAltura: z.number().int().positive().optional(),
    etiqueta: z.string().min(2).max(24).optional(),
    promocao: z.boolean().default(false),
    atualizadoEm: z.coerce.date().optional(),
    especificacoes: z
      .array(
        z.object({
          nome: z.string().min(2).max(40),
          valor: z.string().min(1).max(120),
        })
      )
      .default([]),
    pontosFortes: z.array(z.string().min(5).max(180)).default([]),
    pontosDeAtencao: z.array(z.string().min(5).max(180)).default([]),
    destaque: z.boolean().default(true),
    ordem: z.number().int().positive().default(99),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = {
  blog,
  autores,
  paginas,
  servicos,
  patrocinadores,
  ofertas,
};
