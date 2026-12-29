# Prompt completo para Codex — site demonstrativo Petikee

Você está trabalhando no repositório `ca-tech-petikee`, um monorepo criado para a CA TECH desenvolver uma demonstração comercial personalizada para a Petikee Pet Shop, em Guaíra-SP.

## CONTEXTO DO PROJETO

A estrutura inicial já existe:

- `apps/web`: Next.js, TypeScript, Tailwind CSS, App Router e `src/`.
- `apps/api`: NestJS separado.
- Git e GitHub já estão configurados.
- O frontend deve ser publicado futuramente na Vercel usando `apps/web` como Root Directory.
- O backend NestJS não é necessário para a primeira versão demonstrativa.

Antes de alterar arquivos:

1. Leia `AGENTS.md` se existir e respeite as instruções existentes.
2. Leia `docs/petikee/IDENTIDADE_VISUAL.md` e `docs/petikee/FONTES_E_ASSETS.md`.
3. Analise a estrutura real de `apps/web`, os scripts do `package.json`, as dependências e a versão do Next.js/Tailwind já instaladas.
4. Não recrie a estrutura do zero, não substitua configurações existentes sem necessidade e não altere `apps/api`.
5. Apresente um resumo breve do que encontrou e depois implemente a primeira versão frontend completa, mantendo as decisões dentro deste escopo.

## OBJETIVO COMERCIAL

Criar uma demonstração de site para a Petikee que a CA TECH possa apresentar ao proprietário como uma proposta visual e funcional. O site deve transmitir confiança, carinho, organização e facilitar que moradores de Guaíra encontrem informações e iniciem contato pelo WhatsApp.

É uma demonstração independente, ainda não autorizada pela Petikee. Não fingir que o site já é o canal oficial da empresa. Incluir um aviso discreto, por exemplo: “Prévia demonstrativa desenvolvida pela CA TECH”. Não inserir esse aviso de forma agressiva no hero.

## FATOS PÚBLICOS E LIMITES DE CONTEÚDO

As informações foram encontradas em publicações públicas antigas reproduzidas em uma página de referência. O Instagram direto bloqueou a leitura automatizada; as publicações que conseguimos consultar são de 2024. Por isso, tratar os dados abaixo como preliminares e organizar todo conteúdo comercial em um único arquivo editável.

Informações encontradas:

- Nome: Petikee Pet Shop.
- Instagram indicado: https://www.instagram.com/petikeepetshop/
- Slogan publicado: “O cuidado que aquece o coração do seu pet”.
- WhatsApp publicado em 29/10/2024: (17) 99971-5252, link https://wa.me/5517999715252.
- Endereço publicado: Rua A entre a 13B e 14B do Tônico Garcia, nº 104, Guaíra-SP.
- Publicações antigas mencionam rações/alimentação, petiscos, produtos de higiene e alimentação para pássaros. A descrição de diretório também menciona acessórios.
- Uma publicação de 29/10/2024 anunciava entrega; não afirmar que delivery ainda existe sem confirmação.
- Uma publicação de 15/10/2024 descreve a intenção da loja de oferecer qualidade e atendimento diferenciado. Não inventar história adicional.

Não inventar, nem mesmo como texto de preenchimento:

- preços, descontos, promoções, marcas ou produtos específicos;
- estoque, disponibilidade, condições de entrega ou taxa de entrega;
- serviços veterinários, banho e tosa, consultas ou agendamento;
- avaliações, depoimentos, notas, quantidade de clientes ou anos de experiência;
- horários definitivos (as fontes consultadas divergem);
- garantias de economia, saúde ou resultados.

Onde uma informação comercial não estiver confirmada, use texto genérico seguro como “Consulte disponibilidade pelo WhatsApp”, ou mantenha o dado fora da interface. Não mostre campos vazios ou placeholders como `[INSERIR TELEFONE]` no design final.

## IDENTIDADE VISUAL

A leitura visual está documentada em `docs/petikee/IDENTIDADE_VISUAL.md`. Use a seguinte paleta aproximada, não oficial:

- Roxo principal: `#7200E8`.
- Roxo profundo: `#4B1590`.
- Laranja de acento: `#F0783C`.
- Lavanda: `#F0E6FF`.
- Branco quente: `#FFFCFF`.
- Grafite arroxeado: `#30283A`.

Roxo deve ser a cor de reconhecimento; laranja, somente para pequenos acentos e estados de ação. Usar fundos claros e áreas de respiro para que o site não fique saturado.

A comunicação da marca aparenta ser acolhedora, afetiva, positiva e familiar. O slogan publicado é “O cuidado que aquece o coração do seu pet”.

### Logo — regra inegociável

NÃO criar, desenhar, reconstruir, vetorizar, redesenhar, estilizar ou gerar uma logo para a Petikee. NÃO usar IA para criar uma versão aproximada. NÃO substituir por um símbolo genérico de pata/coração/animal.

O arquivo original isolado da logo não foi obtido. As imagens de redes sociais disponíveis mostram a logo aplicada em peças gráficas, não um asset limpo. Se não existir logo oficial em `apps/web/public/images/petikee/`, usar temporariamente apenas o texto simples “Petikee” + “Pet Shop” como wordmark tipográfico neutro, sem ícone ou símbolo proprietário. Manter o componente `BrandLogo` preparado para trocar facilmente esse texto por um arquivo oficial PNG/SVG quando a empresa fornecer.

### Imagens locais incluídas

Use somente as imagens geradas em:

- `/images/petikee/generated/hero-pets.webp`
- `/images/petikee/generated/pet-products-still-life.webp`
- `/images/petikee/generated/pet-care-closeup.webp`
  e tbbm uitilize a logo oficial deles

Elas são imagens genéricas geradas por IA para a demonstração, não fotos da loja, clientes, produtos ou animais reais da Petikee. Não apresentá-las como fotografias autênticas do estabelecimento. Não usar imagens externas aleatórias ou links quebrados. Não incluir imagens baixadas de posts antigos no site público sem autorização.

## DIREÇÃO DE DESIGN E UX

Criar um site visualmente muito bem acabado, com qualidade de agência profissional, mas sem excesso de efeitos. Mobile-first, rápido, acessível e claramente orientado a conversão.

Direção:

- estética pet shop premium, alegre e acolhedora;
- hierarquia tipográfica forte e clara;
- superfícies claras, cartões com cantos suavemente arredondados;
- grandes áreas de respiro;
- roxo em CTA principal, navegação/áreas de marca e pequenos detalhes;
- laranja como acento pontual;
- uso criterioso de sombras leves e bordas discretas;
- microinterações suaves, sem animações exageradas;
- não parecer template genérico de ecommerce SaaS;
- evitar gradientes em todos os blocos, ícones de pata em excesso e ilustrações infantis.

Use a fonte já instalada/configurada no projeto, a menos que haja uma razão concreta para alterá-la. Não adicionar bibliotecas grandes desnecessariamente. Se ícones forem necessários, reutilize a biblioteca já instalada; não instale pacote se o projeto já tiver solução.

## ESTRUTURA DA PÁGINA

Construa uma homepage one-page com navegação por âncoras:

1. **Header**
   - wordmark temporário “Petikee Pet Shop”, sem inventar símbolo de logo;
   - navegação: Início, Produtos, Sobre, Contato;
   - CTA “Falar no WhatsApp”;
   - menu mobile acessível.

2. **Hero**
   - mensagem emocional alinhada ao slogan publicado;
   - título curto e memorável, sem alegar serviços ou estoque não confirmados;
   - subtítulo sobre encontrar produtos e conversar com a loja;
   - CTA primário para consultar produtos pelo WhatsApp;
   - CTA secundário para explorar categorias;
   - imagem local `hero-pets.webp` com crop bem composto;
   - mostrar que a página é uma prévia demonstrativa da CA TECH de forma discreta.

3. **Faixa de benefícios / proposta de valor**
   - usar somente mensagens genéricas compatíveis com a comunicação pública, por exemplo: “Cuidado em cada escolha”, “Produtos para a rotina do seu pet”, “Atendimento próximo”. Não afirmar benefício comercial específico sem confirmação.

4. **Categorias**
   - Rações e alimentação;
   - Petiscos;
   - Higiene e cuidados;
   - Acessórios;
   - Alimentação para aves.
   - Tratar como categorias mencionadas nas fontes, sem garantir disponibilidade atual. Cada card pode usar imagem genérica e botão “Consultar”. Não inventar marcas ou produtos individuais.

5. **Bloco afetivo / institucional**
   - aproveitar o posicionamento e o slogan publicados;
   - não criar narrativa fictícia, biografia ou história não encontrada;
   - pode mencionar “mais do que produtos, cuidado e atenção” como síntese de uma publicação de 2024, sem afirmar que o proprietário aprovou este texto.
   - usar `pet-care-closeup.webp`.

6. **Bloco visual de produtos**
   - usar `pet-products-still-life.webp` como ambientação visual genérica;
   - não exibir preço, estoque, rótulos ou marcas;
   - CTA “Consulte opções disponíveis”.

7. **Contato / localização**
   - apresentar WhatsApp e Instagram encontrados, mas manter esses dados em arquivo central de configuração com comentários `RECONFIRMAR COM A EMPRESA ANTES DA PUBLICAÇÃO`;
   - endereço pode aparecer em texto com discrição, também com comentário de reconfirmação;
   - não publicar horário de funcionamento;
   - evitar mapa embed pesado; incluir link “Como chegar” somente se possível usar uma URL de pesquisa genérica do Google Maps, sem alegar coordenadas precisas.

8. **Footer**
   - nome da loja em texto;
   - link do Instagram;
   - link WhatsApp;
   - aviso “Prévia demonstrativa desenvolvida pela CA TECH” ou equivalente.

## FUNCIONALIDADE DO WHATSAPP

Criar uma função helper reutilizável que monta um link `https://wa.me/5517999715252?text=...` com mensagem URL-encoded. Diferenciar mensagem de consulta de produtos e mensagem geral. Não enviar mensagens automaticamente; apenas abrir o WhatsApp quando o usuário clicar.

O número está documentado em post de 2024 e precisa ser confirmado. Centralizar número, Instagram, endereço e slogan em um arquivo como `src/lib/petikee-config.ts`, com comentário explícito para reconfirmar antes da publicação final.

## SEO, PRIVACIDADE E STATUS DE DEMONSTRAÇÃO

- Definir metadata em português (pt-BR), title e description sem prometer resultados.
- Configurar `robots: { index: false, follow: false }` e/ou `noindex,nofollow` porque esta é uma prévia não autorizada e não deve competir nos resultados de pesquisa.
- Não criar formulários que armazenem dados pessoais.
- Não adicionar analytics/pixels sem autorização.
- Não criar dados estruturados de horário, avaliações ou serviços não confirmados.
- Usar alt text descritivo nas imagens geradas, sem sugerir que são fotos reais da loja.

## REQUISITOS TÉCNICOS

- Trabalhar somente em `apps/web` para esta primeira versão.
- Preservar NestJS em `apps/api`; não criar banco de dados ou endpoints sem necessidade.
- Usar componentes React reutilizáveis, nomes claros e TypeScript estrito conforme o padrão do repositório.
- Seguir o App Router existente.
- Utilizar Tailwind CSS já configurado e a versão instalada; não migrar configuração desnecessariamente.
- Usar `next/image` para imagens locais quando apropriado.
- Manter a página responsiva em 360px, 390px, 768px, 1024px e telas grandes.
- Garantir contraste, foco visível, navegação por teclado e menu mobile acessível.
- Evitar `any`, código duplicado e componentes excessivamente grandes.
- Não adicionar dependências sem explicar a necessidade.
- Não alterar secrets, `.env` ou configuração de GitHub/Vercel.

## VALIDAÇÃO OBRIGATÓRIA

Ao implementar:

1. Inspecione os scripts existentes e use-os em vez de presumir comandos.
2. Execute lint e build do frontend.
3. Corrija erros causados pelas suas alterações.
4. Verifique referências e caminhos de todas as imagens locais.
5. Revise os links `wa.me`, Instagram e navegação por âncoras.
6. Informe claramente qualquer teste que não conseguiu executar.
7. Não faça commit nem push automaticamente.

## ENTREGA ESPERADA

Ao final, apresente:

- resumo visual e técnico do que foi implementado;
- arquivos criados/alterados;
- como executar localmente;
- resultado de lint/build;
- lista dos dados que precisam de confirmação da Petikee;
- observação de que a logo original ainda precisa ser fornecida pela empresa;
- próximos ajustes recomendados para a revisão visual.

Comece lendo os arquivos de contexto e inspecionando o repositório. Depois implemente a homepage demonstrativa descrita acima, sem tocar no backend NestJS.
