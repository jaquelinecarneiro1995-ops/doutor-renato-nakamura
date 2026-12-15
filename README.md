[README.md](https://github.com/user-attachments/files/36378502/README.md)
# Dr. Renato Nakamura — Otorrinolaringologia Clínica

Landing Page institucional, suíte de logotipo vetorial e materiais de apoio editorial para o médico otorrinolaringologista **Dr. Renato Nakamura** (atendimento clínico adulto e infantil).

Projeto desenvolvido em **HTML5, CSS3 e JavaScript puro**, com identidade visual **Luminous Tide 2027**, responsivo (*mobile-first*) e estruturado em conformidade com as diretrizes informativas do Conselho Federal de Medicina (CFM).

---

## Estrutura da Pasta

```text
doutor-renato-nakamura/
├── index.html                              # Landing Page principal (8 seções + favicon + logotipo)
├── style.css                               # Estilos, paleta Luminous Tide 2027, glassmorphism e scroll reveal
├── script.js                               # Menu mobile, IntersectionObserver, FAQ acordeão e pré-visualização de mídias
├── dr-renato-nakamura.jpg                  # Retrato utilizado exclusivamente na seção Formação (#formacao)
├── coleta-informacoes-landing-page.html    # Formulário A4 interativo/imprimível (3 páginas) para coleta dos dados finais
├── README.md                               # Documentação do projeto
└── identidade-visual/
    ├── logo-principal-claro.svg            # Logotipo horizontal para fundos claros
    ├── logo-principal-escuro.svg           # Logotipo horizontal negativo para fundos escuros
    ├── logo-vertical.svg                   # Logotipo empilhado/vertical
    ├── monograma-rn.svg                    # Símbolo isolado RN (usado como favicon/miniatura do site)
    ├── manual-identidade-visual.html       # Manual de Identidade Visual A4 (6 páginas) pronto para exportar em PDF
    └── exportar-logos-png.html             # Exportador em alta resolução dos 4 logotipos em PNG transparente
```

---

## Como Visualizar Localmente

Suba um servidor HTTP estático na raiz da pasta:

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Com o servidor ativo, acesse no navegador:

- **Landing Page:** `http://127.0.0.1:8080/`
- **Manual de Identidade Visual (A4 / PDF):** `http://127.0.0.1:8080/identidade-visual/manual-identidade-visual.html`
- **Exportador de Logotipos (PNG Transparente):** `http://127.0.0.1:8080/identidade-visual/exportar-logos-png.html`
- **Formulário de Coleta de Informações (A4 / PDF):** `http://127.0.0.1:8080/coleta-informacoes-landing-page.html`

---

## Exportação de PDF e PNG Transparente

- **Exportar o Manual Visual ou o Briefing de Coleta para PDF:**
  1. Abra `manual-identidade-visual.html` ou `coleta-informacoes-landing-page.html` pelo servidor local.
  2. Clique em **"Salvar / Exportar em PDF"** no topo da página.
  3. No diálogo de impressão do navegador, escolha **Salvar como PDF** (tamanho **A4**, margens **Nenhuma/Padrão mínimo**) e deixe marcada a opção **Gráficos de segundo plano** para preservar fundos, gradientes e arabescos.
- **Exportar Logotipos em PNG com Fundo Transparente:**
  1. Abra `identidade-visual/exportar-logos-png.html`.
  2. Clique em **"Baixar PNG"** em qualquer variação desejada ou em **"Baixar Todos os PNGs"** (`logo-principal-claro.png`, `logo-principal-escuro.png`, `logo-vertical.png` e `monograma-rn.png`).

---

## Identidade Visual ("Luminous Tide 2027")

### Paleta de Cores
| Token CSS | Cor | Hexadecimal | Uso Principal |
| :--- | :--- | :--- | :--- |
| `--bg-saline` | Branco Salino | `#F6F8F8` | Fundo principal claro |
| `--bg-mineral` | Areia Mineral | `#EFE4D6` | Seções alternadas e cards suaves |
| `--ocean-deep` | Azul Oceano Profundo | `#135D74` | Títulos principais, ícones e bordas de destaque |
| `--abyssal-night` | Abissal Noturno | `#092D3E` | Textos corridos, contraste de botões e base escura |
| `--luminous-teal` | Azul Luminoso / Turquesa | `#289FB8` | Botões principais de CTA e destaques ativos |
| `--botanical-green` | Verde Botânico Suave | `#A8C982` | Selos, tags de especialidade e detalhes orgânicos |
| `--border-subtle` | Névoa Costeira | `#C5DCE1` | Bordas `1px` e divisores sutis |

### Tipografia (Google Fonts)
- **Títulos e assinaturas:** `Cormorant Garamond` (`600` e `700`)
- **Textos, navegação e botões:** `Plus Jakarta Sans` (`400`, `500` e `600`)

### Logotipo e Miniatura (Favicon)
- O cabeçalho e o rodapé da Landing Page exibem o logotipo oficial em SVG inline (`Cormorant Garamond` + `Plus Jakarta Sans` + monograma `RN`).
- A miniatura/ícone da aba do navegador utiliza `identidade-visual/monograma-rn.svg`.

---

## Regras Editoriais e de Mídia

1. **Foto exclusiva da formação:** `dr-renato-nakamura.jpg` deve ser utilizada **exclusivamente** na seção **Sobre a Formação** (`#formacao`).
2. **Sem bancos de imagem ou avatares genéricos:** O Hero é 100% tipográfico; os espaços de vídeo (`#video`) e de fotos do consultório (`#consultorio`, 3 molduras `4:3`) permanecem como quadros vazios estilizados com seletores locais (`<input type="file">`) para pré-visualização antes da inserção das mídias definitivas.
3. **Foco exclusivamente clínico (CFM):** Todo o conteúdo aborda investigação diagnóstica, prevenção e acompanhamento clínico em otorrinolaringologia (adulto e infantil), sem menção a cirurgias.

---

## Checklist Antes de Publicar

Substitua os marcadores provisórios em `index.html` usando os dados coletados via `coleta-informacoes-landing-page.html`:

- [ ] Atualizar `CRM/SP [Número]` e `RQE [Número]` (seção `#formacao` e rodapé ético).
- [ ] Atualizar os links do WhatsApp (`https://wa.me/5500000000000...`) nos botões da Navbar, Hero, Formação e Contato.
- [ ] Preencher os dados acadêmicos em `#formacao` (Graduação, Residência Médica, ano do título ABORL-CCF e aprimoramentos).
- [ ] Preencher endereço completo, horários e modalidades de atendimento nos cards de `#contato`.
- [ ] Adicionar o arquivo `video-apresentacao.mp4` na raiz (ou atualizar o `<source>` em `#video`).
- [ ] Inserir as 3 fotografias reais do consultório na seção `#consultorio` (`Foto 01 · Atendimento Clínico`, `Foto 02 · Exames no Consultório` e `Foto 03 · Ambiente de Consulta`).
