# Kit CA TECH — demonstração Petikee

Este pacote foi preparado para ser extraído na raiz do repositório `ca-tech-petikee`.

## O que está incluído

- `CODEX_PROMPT.md`: prompt completo para orientar o Codex na implementação da demonstração.
- `docs/petikee/IDENTIDADE_VISUAL.md`: leitura da identidade visual a partir de publicações públicas encontradas.
- `docs/petikee/FONTES_E_ASSETS.md`: links diretos para as imagens públicas de referência e observações sobre a logo.
- `apps/web/public/images/petikee/generated/`: três imagens de apoio geradas por IA, sem logotipo, texto ou marca de terceiros.
- `scripts/download-petikee-originals.ps1`: script opcional para tentar baixar as imagens originais públicas usadas como referência.
- `GITIGNORE_SNIPPET.txt`: regra para manter os arquivos originais de referência fora do Git.

## Como usar

1. Extraia o conteúdo deste ZIP dentro da pasta raiz `ca-tech-petikee`, mesclando as pastas.
2. Abra `CODEX_PROMPT.md` e copie o prompt completo para o Codex.
3. As imagens geradas já estarão no caminho esperado pelo site: `apps/web/public/images/petikee/generated/`.
4. Para tentar baixar imagens públicas antigas da Petikee, abra PowerShell na raiz do repositório e execute:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\download-petikee-originals.ps1
   ```

5. Se o script baixar imagens, mantenha-as em `private-assets/petikee-originals/` como referência local. Não as publique no site nem as envie ao GitHub sem autorização da Petikee.

## Limitação importante sobre a logo

A página pública do Instagram não permitiu leitura automatizada direta. Foi possível consultar uma página que reproduz publicações antigas atribuídas ao perfil da Petikee. O pacote **não contém um arquivo de logo original isolado em alta resolução**, pois as imagens públicas encontradas mostram a marca aplicada em peças gráficas ou em uma foto. O script tenta baixar o avatar público e algumas dessas peças para referência. Para a versão final, solicite à empresa o arquivo oficial da logo em PNG transparente ou SVG.

A logo não foi gerada nem redesenhada. As imagens geradas por IA são somente fotos ilustrativas de pets e produtos genéricos.

## Dados que precisam de confirmação antes de publicar como site oficial

- Número de WhatsApp: publicado como `(17) 99971-5252` em post de outubro de 2024.
- Endereço: publicado como Rua A entre a 13B e 14B do Tônico Garcia, nº 104, Guaíra-SP.
- Horários: há divergência entre diretórios; não publicar sem confirmação.
- Delivery: uma publicação de outubro de 2024 anunciava entrega; confirmar se continua disponível.
- Catálogo, marcas, produtos, preços, estoque e serviços atuais: não foram verificados; não inventar.

A demonstração deve permanecer `noindex` e deixar claro, de forma discreta, que é uma prévia desenvolvida pela CA TECH, não um site oficial já autorizado.
