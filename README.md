# Painel de Performance CSM

Projeto local de dashboard para acompanhamento de indicadores de gestão de contas, onboarding, sucesso do cliente e produtividade.

## Como rodar

### Opção 1: Abrir localmente
- Abra `index.html` no navegador.

### Opção 2: Servidor local simples
- Se preferir, execute no terminal:
  - `python -m http.server 8000`
- Depois abra `http://localhost:8000`

### Opção 3: Live Server no VS Code
- Instale a extensão Live Server e abra `index.html`.

## O que está incluído
- `index.html`: dashboard visual com métricas e gráficos simples
- `styles.css`: layout e estilo objetivo
- `script.js`: dados de exemplo e cálculo dos indicadores
- `supabase.config.example.js`: exemplo de configuração Supabase
- `supabase.config.js`: arquivo de configuração Supabase local

## Uso
- Atualize o arquivo `supabase.config.js` com sua URL e chave do Supabase.
- Execute `python -m http.server 8000` e abra `http://localhost:8000`.
- O dashboard carrega os dados da tabela `clients` no Supabase.

## Como configurar o Supabase
1. Crie um projeto no Supabase.
2. Crie uma tabela `clients` com campos como:
   - `client`, `segment`, `owner`, `status`, `risk`, `phase`
   - `last_contact`, `next_follow_up`, `contacts_7d`, `meetings_7d`
   - `response_time`, `open_issues`, `resolved_issues`, `implementation_steps`
   - `impl_time_days`, `risk_reason`, `modules_contracted`, `modules_active`
   - `monthly_revenue`, `cancel_request`, `revenue_at_risk`, `nps`
   - `complaints`, `compliments`, `tasks_done`, `tasks_late`, `follow_ups_pending`, `priority`
3. Use a `anon public key` no `supabase.config.js`.
4. Acesse `http://localhost:8000` para ver o dashboard.
