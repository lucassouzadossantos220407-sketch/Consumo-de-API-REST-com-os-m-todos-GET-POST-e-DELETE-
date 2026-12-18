# Cadastro de Clientes com CrudCrud

Aplicação web simples para **cadastrar, listar e excluir clientes**, consumindo uma API REST (CrudCrud) com a Fetch API. O projeto foi feito para praticar o fluxo básico de um CRUD parcial no front-end: enviar dados para uma API, buscar os registros salvos e renderizá-los dinamicamente na tela.

## Funcionalidades

- Cadastro de cliente com nome e e-mail (`POST`)
- Listagem de todos os clientes cadastrados (`GET`)
- Exclusão de qualquer cliente da lista (`DELETE`)
- Mensagens de sucesso e erro para o usuário
- Atualização automática da lista após cada operação

## Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+), com `async/await` e Fetch API
- [CrudCrud](https://crudcrud.com), API REST gratuita para testes

## Estrutura do projeto

```
.
├── index.html   # Interface: formulário e área de listagem
├── scripts.js   # Lógica de integração com a API
├── styles.css   # Estilos básicos
└── README.md
```

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
   ```
2. Acesse [crudcrud.com](https://crudcrud.com) e copie o seu endpoint único.
3. No arquivo `scripts.js`, substitua o valor de `API_URL` pelo seu endpoint:
   ```js
   const API_URL = "https://crudcrud.com/api/SEU_ENDPOINT/clientes";
   ```
4. Abra o `index.html` no navegador (ou use a extensão Live Server do VS Code).

> **Atenção:** os endpoints gratuitos do CrudCrud expiram após 24 horas e aceitam um número limitado de requisições. Se a aplicação parar de responder, gere um novo endpoint e atualize o `API_URL`.

## Como a API é utilizada

| Ação      | Método   | Rota              | Descrição                          |
|-----------|----------|-------------------|------------------------------------|
| Listar    | `GET`    | `/clientes`       | Retorna todos os clientes          |
| Cadastrar | `POST`   | `/clientes`       | Salva um cliente (`nome`, `email`) |
| Excluir   | `DELETE` | `/clientes/{_id}` | Remove o cliente pelo `_id`        |

Exemplo de corpo da requisição `POST`:

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com"
}
```

## Observação sobre o CrudCrud

Durante o desenvolvimento, o site do CrudCrud apresentou instabilidade e retornou erro `404 Not Found`, o que me impediu de validar o fluxo completo (cadastrar, listar e excluir) contra a API real. Por isso, o código das três requisições está implementado conforme a documentação do serviço, mas não pôde ser totalmente testado de ponta a ponta no meu ambiente.

Para executar o projeto, basta gerar um novo endpoint no CrudCrud quando o serviço estiver disponível e colocá-lo na constante `API_URL` do `scripts.js`.

## Boas práticas aplicadas

- Funções separadas por responsabilidade: uma para cada requisição e outra para renderizar a lista
- Tratamento de erros com `try/catch` e verificação de `resposta.ok`
- Elementos criados com `textContent`, evitando injeção de HTML com dados vindos da API
- Uso de `console.log()` para depuração

## Aprendizados

- Consumo de API REST com os métodos `GET`, `POST` e `DELETE`
- Manipulação assíncrona com `async/await`
- Renderização dinâmica de dados no DOM
- Tratamento de erros quando a API está indisponível

## Ferramentas de apoio ao aprendizado

Utilizei o Claude (IA da Anthropic) como ferramenta de apoio nos estudos: para tirar dúvidas sobre como funcionam os endpoints e os métodos HTTP, entender o fluxo de requisições com a Fetch API e revisar a organização do código.
