# PIX API com Black Cat Pagamentos

Este é um exemplo de servidor Node.js para integrar pagamentos PIX usando a API da Black Cat Pagamentos.

## Configuração

1. Instale as dependências:
   ```
   npm install
   ```

2. Copie o arquivo `env.example` para `.env`:
   ```
   cp env.example .env
   ```

3. Edite o arquivo `.env` e substitua `YOUR_PUBLIC_KEY` e `YOUR_SECRET_KEY` pelas suas chaves da Black Cat.

## Executando o Servidor

```
npm start
```

O servidor será executado na porta 3000 (ou a definida em `PORT` no .env).

## Endpoints

- `POST /create-pix`: Cria uma transação PIX. Envie um JSON com `amount` (em centavos, ex: 100 para R$1,00).

- `POST /webhook`: Recebe notificações de webhook da Black Cat.

## Exemplo de Uso

Para criar um PIX:

```bash
curl -X POST http://localhost:3000/create-pix \
  -H "Content-Type: application/json" \
  -d '{"amount": 100}'
```

## Webhook

Configure o webhook na Black Cat para apontar para `http://seusite.com/webhook`.

## Troubleshooting

- Verifique se as chaves estão corretas no .env.
- Certifique-se de que o servidor está rodando e acessível.