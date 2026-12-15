import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const categoriaBlogEnum = z.enum([
  'seo-marketing-digital',
  'links-redes-sociais',
  'tecnologia-desenvolvimento',
  'produtividade-digital',
  'inteligencia-artificial',
  'negocios-digitais',
]);

const grupoFerramentaEnum = z.enum([
  'verificadores',
  'texto',
  'conversores',
  'geradores',
  'desenvolvimento',
  'imagens',
  'data-hora',
  'outros',
]);

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string().min(5),
    resumo: z.string().min(20),
    categoria: categoriaBlogEnum,
    tags: z.array(z.string()).default([]),
    autor: z.string().min(2),
    dataPublicacao: z.coerce.date(),
    dataAtualizacao: z.coerce.date().optional(),
    imagem: z.string().startsWith('/img/'),
    imagemAlt: z.string().min(5),
    destaque: z.boolean().default(false),
    ordemDestaque: z.number().int().positive().optional(),
    rascunho: z.boolean().default(false),
    tipo: z.enum(['artigo', 'tutorial', 'guia', 'comparativo', 'analise', 'opiniao']).default('artigo'),
    patrocinado: z.boolean().default(false),
    patrocinador: z.string().optional(),
    ferramentaRelacionada: z.string().optional(),
    solucaoRelacionada: z.string().optional(),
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

const novidades = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/novidades' }),
  schema: z.object({
    titulo: z.string().min(5),
    resumo: z.string().min(20),
    categoria: categoriaBlogEnum,
    tipo: z.enum(['noticia', 'analise', 'opiniao', 'patrocinado']).default('noticia'),
    dataPublicacao: z.coerce.date(),
    dataAtualizacao: z.coerce.date().optional(),
    hora: z.string().optional(),
    fonteNome: z.string().min(2),
    fonteUrl: z.string().url(),
    autor: z.string().min(2),
    imagem: z.string().startsWith('/img/'),
    imagemAlt: z.string().min(5),
    patrocinado: z.boolean().default(false),
    patrocinador: z.string().optional(),
    rascunho: z.boolean().default(false),
  }),
});

const ferramentas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/ferramentas' }),
  schema: z.object({
    titulo: z.string().min(3),
    resumo: z.string().min(15),
    grupo: grupoFerramentaEnum,
    componente: z.enum([
      'QrCode',
      'GeradorSenha',
      'LinkWhatsApp',
      'GeradorUtm',
      'FormatadorJson',
      'CompressorImagem',
      'PngParaWebp',
      'MeuIp',
      'EmBreve',
    ]),
    status: z.enum(['ativa', 'em-breve']),
    prioridade: z.number().int().positive().default(99),
    processamento: z.enum(['navegador', 'servidor']),
    limites: z.string().min(10),
    privacidade: z.string().min(10),
    relacionadas: z.array(z.string()).default([]),
    faq: z
      .array(
        z.object({
          pergunta: z.string().min(5),
          resposta: z.string().min(10),
        })
      )
      .default([]),
    rascunho: z.boolean().default(false),
  }),
});

const solucoes = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/solucoes' }),
  schema: z.object({
    titulo: z.string().min(3),
    resumo: z.string().min(15),
    ordem: z.number().int().positive(),
    problema: z.string().min(15),
    publico: z.string().min(10),
    escopo: z.array(z.string().min(4)).min(3),
    etapas: z
      .array(
        z.object({
          titulo: z.string().min(3),
          descricao: z.string().min(10),
        })
      )
      .min(3),
    faq: z
      .array(
        z.object({
          pergunta: z.string().min(5),
          resposta: z.string().min(10),
        })
      )
      .default([]),
    prazoCondicoes: z.string().optional(),
    rascunho: z.boolean().default(false),
  }),
});

const parceiros = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/parceiros' }),
  schema: z.object({
    nome: z.string().min(2),
    descricao: z.string().min(15),
    segmento: z.string().min(2),
    regiao: z.string().optional(),
    siteOficial: z.string().url(),
    contatoPublico: z.string().min(4),
    logo: z.string().startsWith('/img/'),
    logoAlt: z.string().min(4),
    dataAtualizacao: z.coerce.date(),
    autorizado: z.boolean(),
    tipoRelacao: z.enum(['parceria', 'patrocinio', 'anuncio']),
    patrocinado: z.boolean().default(false),
    destaqueSemana: z.boolean().default(false),
    rascunho: z.boolean().default(false),
  }),
});

const campanhas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/campanhas' }),
  schema: z.object({
    titulo: z.string().min(3),
    anunciante: z.string().min(2),
    formato: z.enum(['banner-home', 'banner-categoria', 'banner-ferramentas', 'banner-sidebar']),
    categoriaAlvo: z.string().optional(),
    imagem: z.string().startsWith('/img/'),
    imagemAlt: z.string().min(4),
    urlDestino: z.string().url(),
    dataInicio: z.coerce.date(),
    dataFim: z.coerce.date(),
    ativa: z.boolean().default(true),
    rascunho: z.boolean().default(false),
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
    resumo: z.string().min(15),
    dataAtualizacao: z.coerce.date().optional(),
    noindex: z.boolean().default(false),
  }),
});

export const collections = {
  blog,
  novidades,
  ferramentas,
  solucoes,
  parceiros,
  campanhas,
  autores,
  paginas,
};
