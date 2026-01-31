# SISTEMA-DKSOFT - Sistema de Gestão Integrado

Sistema moderno de gestão construído com Next.js 16, React 19 e Tailwind CSS. Pronto para personalização e extensão.

## 🚀 Tecnologias

- **Next.js 16.0.7** - Framework React moderno
- **React 19** - Biblioteca UI
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilização utility-first
- **shadcn/ui** - Componentes reutilizáveis
- **Radix UI** - Componentes sem estilo
- **Recharts** - Gráficos e visualizações
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas

## 📁 Estrutura de Pastas

```
├── app/                      # App Router (Next.js)
│   ├── layout.tsx           # Layout raiz
│   ├── page.tsx             # Página inicial
│   ├── globals.css          # Estilos globais
│   └── dashboard/           # Páginas do dashboard
│       ├── layout.tsx       # Layout do dashboard
│       ├── page.tsx         # Página inicial do dashboard
│       ├── analytics/       # Análises
│       ├── users/           # Gerenciamento de usuários
│       └── settings/        # Configurações
├── components/              # Componentes reutilizáveis
│   ├── ui/                  # Componentes do shadcn/ui
│   └── layout/              # Componentes de layout
├── lib/                     # Utilitários e helpers
│   └── utils.ts            # Funções auxiliares
├── public/                  # Arquivos estáticos
├── next.config.mjs         # Configuração do Next.js
├── tailwind.config.ts      # Configuração do Tailwind
├── tsconfig.json           # Configuração do TypeScript
└── postcss.config.mjs      # Configuração do PostCSS
```

## 🎨 Paleta de Cores

- **Primário**: Azul (#0969da)
- **Secundário**: Cinza Escuro (#1a1a1a)
- **Neutro**: Branco, Cinzas, Preto
- **Accent**: Cinza Claro (#f3f4f6)

## 🏃 Como Começar

1. **Clone o repositório**
   ```bash
   git clone <seu-repo>
   cd SISTEMA-DKSOFT
   ```

2. **Instale as dependências**
   ```bash
   pnpm install
   ```

3. **Execute o servidor de desenvolvimento**
   ```bash
   pnpm dev
   ```

4. **Acesse no navegador**
   ```
   http://localhost:3000
   ```

## 📄 Páginas Disponíveis

- `/` - Página inicial
- `/dashboard` - Dashboard principal
- `/dashboard/analytics` - Análises e relatórios
- `/dashboard/users` - Gerenciamento de usuários
- `/dashboard/settings` - Configurações do sistema

## 🎯 Próximos Passos

1. **Adicione um banco de dados**
   - Supabase
   - Neon PostgreSQL
   - Outro provedor

2. **Implemente autenticação**
   - Auth.js
   - Supabase Auth
   - Outra solução

3. **Crie suas funcionalidades**
   - Novas páginas
   - Componentes personalizados
   - Lógica de negócio

4. **Faça deploy**
   - Vercel (recomendado)
   - Outra plataforma

## 📚 Recursos Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [TypeScript](https://www.typescriptlang.org)

## 📝 Licença

MIT

---

**Desenvolvido com ❤️ para o SISTEMA-DKSOFT**
