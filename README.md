# Saúde Mais 60 — Aplicativo Móvel de Saúde e Autonomia para a Pessoa Idosa

> **Projeto Integrador 2026** — Instituto Federal do Piauí (IFPI)  
> *Uma solução digital acessível, integrada e centrada nas necessidades físicas, sensoriais e cognitivas da pessoa idosa.*

---

## 📌 Sobre o Projeto & Contexto

O envelhecimento populacional é uma realidade demográfica global acelerada. No Brasil, dados do Instituto Brasileiro de Geografia e Estatística (IBGE) apontam que a população com 60 anos ou mais ultrapassa 15% do total nacional, com projeção de crescer significativamente nas próximas décadas. Contudo, a transformação digital em saúde (*mHealth*) enfrenta o chamado **abismo de usabilidade** (*usability divide*).

A maioria das aplicações móveis atuais é projetada sem considerar as alterações fisiológicas e neurológicas decorrentes da senescência — tais como redução da acuidade visual, declínio da motricidade fina, menor sensibilidade ao contraste e menor retenção na memória de curto prazo. Além disso, as soluções disponíveis no mercado são dispersas e descentralizadas, exigindo uma aptidão tecnológica elevada para alternar entre múltiplos aplicativos de medicação, agendas e mapas.

O **Saúde Mais 60** foi idealizado para reunir as funcionalidades vitais em um ecossistema único. Trata-se de uma plataforma móvel unificada que promove a autogestão da saúde, o combate aos riscos da polifarmácia e o estímulo ao envelhecimento ativo, garantindo autonomia, independência e segurança no uso diário.

---

## 👥 Equipe de Desenvolvimento

Projeto desenvolvido no âmbito do **Projeto Integrador 2026** pelos seguintes integrantes:

* **Brayan de Morais do Vale**
* **Cicilia Lorena dos Santos Andrade**
* **Francisco Gabriel Garcez da Silva**
* **Francisco Guilherme Campos Maceno**
* **Gustavo Manoel Araujo de Carvalho**
* **Sarah Jubileu Sousa Vanderlei**

---

## 🚀 Funcionalidades Principais

O aplicativo **Saúde Mais 60** reúne cinco módulos essenciais em uma interface clara e intuitiva:

| Módulo | Descrição e Recursos de Acessibilidade |
| :--- | :--- |
| 💊 **Lembrete de Remédios** | Organização cronológica da medicação com metáfora visual da caixa de remédios. Exibe nome do medicamento, dosagem, horário, cor/formato da pílula e instruções de consumo. Inclui confirmação simplificada com feedback visual/sonoro instantâneo e acionamento de rede de apoio/cuidador. |
| 📅 **Agenda de Consultas** | Lista linear de compromissos médicos organizada por dia (evitando grades de calendário complexas). Apresenta o nome do profissional, especialidade, endereço e selos visuais de acessibilidade do local (*Piso plano, rampa e elevador*). |
| 📖 **Stories de Saúde** | Cartões educativos curtos ("Dicas do Dia") com orientações sobre hidratação, bem-estar e cuidados na rotina. Conta com leitor de áudio integrado via **Web Speech API** (*Text-to-Speech*). |
| 📍 **Lugares Acessíveis Próximos** | Localizador por palavras-chave (**Praças**, **Academias da Saúde**, **Farmácias**, **Postos de Saúde**), exibindo distância e selos de acessibilidade (*Bancos para descanso*, *Banheiro adaptado*). |
| 🎙️ **Ajuda por Voz e Suporte** | Botão destacado no cabeçalho para comando e auxílio por voz, facilitando a navegação de idosos com limitações de digitação ou tremores motores. |

---

## 🎨 Diretrizes de Design & Acessibilidade (Gerontecnologia)

O design system do projeto segue rigorosamente os princípios da Engenharia Dirigida por Modelos (MDE), do Design Universal e das recomendações da **WCAG 2.1 AAA**:

1. **Ergonomia e Lei de Fitts**:
   - Alvos de toque ampliados com tamanho mínimo de **56x56 dp** (`min-h-[56px]`), mitigando erros decorrentes de tremores ou perda de destreza motora.
   - Navegação exclusiva por **toque único** (*single-tap*), sem gestos complexos (como pinçar, arrastar ou duplo clique).
2. **Tipografia & Legibilidade**:
   - Fontes sem serifa legíveis (*Inter / Roboto*): texto de corpo com no mínimo **18px** (`text-lg`) e títulos entre **24px e 32px**.
   - Alinhamento de texto estritamente à esquerda (sem texto justificado), prevenindo desorientação visual durante a leitura.
   - Rótulos de texto explícitos ao lado de todos os ícones da interface.
3. **Cores & Contraste Visual**:
   - Razão de contraste superior a **7:1** para atendimento de usuários com baixa visão ou catarata.
   - Fundo claro suave (`bg-slate-50`), texto escuro (`text-slate-900`), ações primárias em verde esmeralda (`bg-emerald-700`), alertas em âmbar (`bg-amber-600`) e cabeçalho em azul escuro (`bg-indigo-900`).
4. **Animação Reduzida & Carga Cognitiva**:
   - Ausência de transições rápidas ou efeitos de rolagem exagerados (*parallax*), reduzindo o risco de tontura, desorientação e fadiga cognitiva.
   - Feedback claro, tátil e imediato após cada interatividade.

---

## 📁 Estrutura do Repositório (`garcezifpi/pi2026`)

- `public/assets/aistudio/`: Artefatos visuais e prints de referência do protótipo
- `src/`: Código-fonte e componentes estruturais da aplicação
- `index.html`: Protótipo navegável em arquivo único (HTML5 + Tailwind CSS + Vanilla JS)
- `metadata.json`: Metadados e configurações da aplicação
- `package.json`: Dependências de scripts e ferramentas de build
- `tsconfig.json`: Configuração do TypeScript
- `vite.config.ts`: Configuração do empacotador Vite

---

## 💻 Como Executar o Projeto

### Opção 1: Execução Direta do Protótipo (Navegador)

1. Abra o arquivo `index.html` diretamente em seu navegador web (Google Chrome, Firefox, Edge, Safari).
2. Para visualizar a interface na proporção de dispositivo móvel, abra o *DevTools* (F12) e ative a visualização mobile (ex: Pixel 7 ou iPhone 14).

### Opção 2: Servidor Local via Node.js / Vite

1. Clone o repositório `garcezifpi/pi2026` no GitHub.
2. Acesse a pasta do projeto e instale as dependências com `npm install`.
3. Inicie o servidor local de desenvolvimento com `npm run dev`.
4. Abra a URL `http://localhost:5173` em seu navegador.

---

## 📚 Fundamentação Teórica e Normativa

O desenvolvimento da plataforma apoia-se nas diretrizes públicas e literaturas científicas de Gerontecnologia e Saúde Pública:

- **Política Nacional de Saúde da Pessoa Idosa (PNSPI - Portaria Nº 2.528/2006)**: Foco na preservação da autonomia e capacidade funcional.
- **Caderneta de Saúde da Pessoa Idosa (Ministério da Saúde)**: Parâmetros para acompanhamento integral da saúde do idoso.
- **Web Content Accessibility Guidelines (WCAG 2.1 AAA - W3C)**: Normas internacionais de acessibilidade digital e legibilidade visual.
- **Estudos Acadêmicos de Usabilidade em mHealth**: Diretrizes para redução da carga cognitiva, prevenção de quedas no lar, gestão da polifarmácia e ergonomia de interfaces adaptativas.

---

## 📄 Licença

Este projeto é disponibilizado sob a **Licença MIT**. Para mais detalhes, consulte o arquivo de licença no repositório.
