# Donlee Assistencial – Contratação online

Formulário de contratação à distância. O cliente preenche os dados passo a passo pelo celular e, ao concluir, envia a proposta pelo WhatsApp para o consultor que mandou o link.

## Como usar

**Consultor:** abra o site sem nada depois do endereço, informe seu nome e seu WhatsApp e toque em *Gerar link*. Copie a mensagem pronta e envie ao cliente. O link é pessoal e pode ser usado sempre.

**Cliente:** abre o link, preenche Titular, Participantes, Seguro de vida (com declaração de saúde e beneficiários), Endereço, Contato, Pagamento (com o valor da cotação) e Pet, revisa e toca em *Enviar pelo WhatsApp*. A mensagem vai preenchida direto para o consultor.

**Atendimento:** a mensagem recebida traz um link da proposta completa, no layout da Proposta de Adesão, com os botões *Baixar PDF* e *Imprimir*.

## Planilha Google e link curto

Com a planilha ligada (veja [`planilha/COMO-CONFIGURAR.md`](planilha/COMO-CONFIGURAR.md)), cada proposta enviada é guardada numa Planilha Google da empresa e a mensagem leva um link curto, como `.../#A1B2C3D4E5F6`. O endereço da planilha fica na constante `API`, no início do script de `index.html`.

Sem a planilha (`API` vazio), ou se ela falhar, os dados vão dentro do próprio link (link longo), sem ficar guardados em lugar nenhum.

## Privacidade

Nenhum dado de cliente é salvo neste site ou neste repositório. Com a planilha ligada, os dados ficam guardados só na Planilha Google da empresa, que deve ser compartilhada apenas com quem faz o cadastro.

## Arquivos

- `index.html`: o formulário inteiro (telas, validações, mensagem e proposta).
- `logo.png`: logo da empresa.
- `planilha/`: código da Planilha Google e o passo a passo para configurar.
- `vendor/html2pdf.bundle.min.js`: biblioteca que gera o PDF (html2pdf.js 0.10.3, licença MIT).
