# Donlee Assistencial – Contratação online

Formulário de contratação à distância. O cliente preenche os dados passo a passo pelo celular e, ao concluir, envia a proposta pelo WhatsApp para o consultor que mandou o link.

## Como usar

**Consultor:** abra o site sem nada depois do endereço, informe seu nome e seu WhatsApp e toque em *Gerar link*. Copie a mensagem pronta e envie ao cliente. O link é pessoal e pode ser usado sempre.

**Cliente:** abre o link, preenche Titular, Participantes, Endereço, Contato, Pagamento e Pet, revisa e toca em *Enviar pelo WhatsApp*. A mensagem vai preenchida direto para o consultor.

**Atendimento:** a mensagem recebida traz um link da proposta completa, no layout da Proposta de Adesão, com os botões *Baixar PDF* e *Imprimir*.

## Privacidade

Nenhum dado de cliente é salvo neste site ou neste repositório. Os dados ficam apenas no celular do cliente até o envio pelo WhatsApp. O link da proposta guarda os dados no próprio endereço, depois do `#`, e essa parte nunca é enviada ao servidor.

## Arquivos

- `index.html`: o formulário inteiro (telas, validações, mensagem e proposta).
- `logo.png`: logo da empresa.
- `vendor/html2pdf.bundle.min.js`: biblioteca que gera o PDF (html2pdf.js 0.10.3, licença MIT).
