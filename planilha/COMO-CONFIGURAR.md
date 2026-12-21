# Como ligar a Planilha Google (link curto)

Leva uns 10 minutos e é feito uma única vez. Use a conta Google da empresa, que vai ser a dona da planilha.

## 1. Criar a planilha

1. Abra **https://sheets.new** (cria uma planilha em branco).
2. Clique no título "Planilha sem título" e renomeie para **Donlee – Propostas online**.

## 2. Colar o código

1. Na planilha, vá em **Extensões → Apps Script**. Abre uma nova aba.
2. Apague tudo o que estiver escrito no editor (`function myFunction() {...}`).
3. Abra o arquivo [`Codigo.gs`](https://github.com/lucasfranca-dot/donlee-contratacao/blob/main/planilha/Codigo.gs), clique no botão **Copy raw file** (ícone de copiar, no canto direito) e cole no editor.
4. Clique no ícone de **disquete (Salvar)**.
5. No alto, troque o nome "Projeto sem título" para **Donlee contratação**.

## 3. Publicar (implantar)

1. Clique no botão azul **Implantar → Nova implantação**.
2. Na engrenagem ao lado de "Selecionar tipo", escolha **App da Web**.
3. Preencha:
   - **Descrição:** Contratação online
   - **Executar como:** **Eu** (seu e-mail)
   - **Quem pode acessar:** **Qualquer pessoa**
4. Clique em **Implantar**.
5. O Google vai pedir autorização. Clique em **Autorizar acesso**, escolha sua conta e, se aparecer *"O Google não verificou este app"*, clique em **Avançado → Acessar Donlee contratação (não seguro) → Permitir**. Esse aviso é normal: o "app" é o seu próprio código.
6. Copie a **URL do app da Web** (começa com `https://script.google.com/macros/s/` e termina em `/exec`).

## 4. Testar e enviar

1. Cole a URL no navegador. Deve aparecer: `{"ok":true,"servico":"Donlee Assistencial – contratação"}`.
2. Envie essa URL para o Claude colocar no formulário.

## Como fica

- Cada proposta enviada vira uma linha na aba **Propostas**: código, data e hora, consultor, titular, CPF, contatos, cidade, pagamento e o link da proposta.
- A coluna **Status** começa como "Nova". A equipe pode trocar para "Cadastrada", "Pendente" etc.
- A última coluna (escondida) guarda os dados completos. **Não edite nem apague essa coluna**, senão o link da proposta para de abrir.

## Cuidados (LGPD)

- A planilha tem dados pessoais (CPF, endereço, telefone). **Compartilhe só com quem faz o cadastro.** Nunca use "Qualquer pessoa com o link" na planilha.
- O "Qualquer pessoa" do passo 3 vale só para o formulário conseguir enviar e abrir propostas pelo código, e não dá acesso à planilha.

## Se precisar atualizar o código no futuro

Cole o código novo, salve e vá em **Implantar → Gerenciar implantações → lápis (editar) → Versão: Nova versão → Implantar**. A URL continua a mesma.
