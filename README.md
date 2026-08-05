# psitatipessoa.com.br — Tatiana Pessoa · Psicanalista ✨

Site completo (multi-página, estático, zero dependências/build) com a identidade oficial da marca:
Azul Profundo `#0C1B2E` · Azul Acinzentado `#1E2C44` · Dourado `#D4AF37` · Bege `#F5E9D6` · Areia `#E6D5B8` — Playfair Display + Montserrat + Cormorant Garamond.

## Estrutura

```
├── index.html                     Home
├── sobre.html                     Sobre a Tatiana
├── divorcio-e-terminos.html       Especialidade (SEO)
├── dependencia-emocional.html     Especialidade (SEO)
├── analise-comportamental.html    Especialidade (SEO)
├── atendimento.html               Como funciona / modalidades / valores
├── empresas.html                  B2B — NR-1 / PsicoRisco Solutions
├── blog.html                      Listagem do blog
├── blog/
│   ├── por-que-doi-tanto-soltar.html
│   ├── como-superar-um-divorcio.html
│   └── terapia-e-fe.html
├── guia.html                      Captação de leads (guia gratuito)
├── contato.html                   Contato + formulário
├── obrigado.html                  Pós-formulário
├── politica-de-privacidade.html   LGPD
├── 404.html                       Erro 404 on-brand
├── assets/
│   ├── css/style.css              Design system inteiro
│   ├── js/config.js               ⚙️ ÚNICO arquivo para editar contatos
│   └── js/main.js                 Comportamentos (não mexer)
├── CNAME · sitemap.xml · robots.txt · .nojekyll
└── _partials.html                 Referência de dev (nav/footer canônicos)
```

## ⚙️ Configuração (1 lugar só)

Tudo em **`assets/js/config.js`**: WhatsApp, e-mail dos formulários, Calendly (opcional), Instagram, LinkedIn.

- WhatsApp: `5561999296768` ✅ *(confirmado no material de vendas oficial)*
- E-mail dos formulários: `tatipessoa@psicanalise.com` ✅ *(do material oficial)*. **No 1º envio o FormSubmit manda um e-mail "Activate" para essa caixa — a Tatiana precisa clicar uma vez.**
- Fotos: salvar `foto-tati.jpg` (hero) e `foto-tati-2.jpg` (sobre) na **raiz**. Sem elas, aparece a marca dourada (não quebra).

## 💎 Produto: Análise de Perfil Comportamental (HMI)

Página `analise-de-perfil-comportamental.html` — primeira aba do menu. Metodologia HMI (base MBTI/Jung, 4 dimensões 0–100%), 5 etapas (acolhimento → pré-sessão → mapeamento on-line → devolutiva → plano de ação). **Preços publicados (do material oficial):** Análise Completa 12x R$ 50 · Pacote Mudança de Nível (+5 sessões) 12x R$ 100. Botões usam a mensagem própria `whatsappMsgPerfil` do config.js. Destaques também na home e na página de análise comportamental.

## 🚀 Publicar (repo já definido: Kaxcav/psitatipessoa)

No terminal, dentro desta pasta (`C:\sites\tatiaan`):

```bash
git init
git add .
git commit -m "Site Tatiana Pessoa — psitatipessoa.com.br"
git remote add origin https://github.com/Kaxcav/psitatipessoa.git
git branch -M main
git push -u origin main
```

Depois, no GitHub: **Settings → Pages → Branch `main` + `/ (root)` → Save**.
O arquivo `CNAME` já está incluído com `psitatipessoa.com.br` — o campo "Custom domain" vai preencher sozinho (se não, digite lá e Save).

## 🌐 DNS no Registro.br (domínio já comprado ✅)

No painel do [registro.br](https://registro.br) → seu domínio → **DNS → Editar zona**:

| Tipo | Nome | Valor |
|---|---|---|
| A | *(vazio / @)* | `185.199.108.153` |
| A | *(vazio / @)* | `185.199.109.153` |
| A | *(vazio / @)* | `185.199.110.153` |
| A | *(vazio / @)* | `185.199.111.153` |
| CNAME | `www` | `kaxcav.github.io.` |

Propagação: minutos a ~24 h (normalmente < 1 h). Depois, em **Settings → Pages**, marque **Enforce HTTPS**.

## 📈 Pós-lançamento

- Criar o **PDF do guia** "Por que dói tanto soltar?" (posso gerar) e configurar `_autoresponse` no FormSubmit.
- **Google Search Console** (verificação por DNS no Registro.br) + enviar `sitemap.xml`.
- **Google Business Profile** (Brasília).
- Novos artigos no blog: copiar um artigo existente de `blog/` e editar (o design system faz o resto).
- Site próprio da **PsicoRisco Solutions** (briefing separado já em mãos).

## ⚖️ Conteúdo

- Sem depoimentos de pacientes (ética CFP) e sem promessas de cura/prazo.
- Aviso de emergência (CVV 188) em todas as páginas.
- Linha de formação na página Sobre está marcada para personalizar com instituições/registros reais.
