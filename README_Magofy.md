Passos para rodar o servidor de exemplo (Magofy)

1) Instalar dependências

```bash
npm install
```

2) Criar arquivo `.env` (baseado em `env.example`) com as variáveis:

- `MAGOFY_API_URL` - URL base da API Magofy (ex: https://api.magofy.com)
- `MAGOFY_API_KEY` - sua chave secreta (não comite isso em repositório)
- `SUCCESS_URL` - URL de retorno em caso de sucesso
- `CANCEL_URL` - URL de cancelamento
- `PORT` - porta do servidor (opcional)

3) Rodar

```bash
npm start
```

4) Testar (exemplo usando curl)

```bash
curl -X POST http://localhost:3000/create-magofy-session \
  -H "Content-Type: application/json" \
  -d '{"item":"Doacao","amount":490}'
```

Resposta esperada: JSON com `checkout_url` que deve redirecionar o usuário para o pagamento.

5) Integração cliente (exemplo)

Cole o seguinte snippet HTML/JS na página onde quer ativar o checkout (ex.: ao lado do botão "Doar Agora"):

```html
<!-- botão não substitui CTAs existentes -->
<button id="magofyPayBtn">Pagar com Magofy</button>
<script>
document.getElementById('magofyPayBtn').addEventListener('click', async function(){
  try{
    const res = await fetch('/create-magofy-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ item: 'Doação', amount: 490 })
    });
    const j = await res.json();
    if(j.checkout_url) window.location.href = j.checkout_url;
    else alert('Resposta inválida do servidor.');
  }catch(e){
    alert('Erro ao iniciar pagamento.');
    console.error(e);
  }
});
</script>
```

Notas de segurança
- Nunca exponha `MAGOFY_API_KEY` no cliente.
- Use HTTPS em produção.
- Valide webhooks no endpoint `/webhook-magofy` usando segredo fornecido pela Magofy.

Adaptações
- O endpoint e os nomes de campos usados no `server.js` são genéricos (placeholders). Ajuste conforme a documentação oficial da Magofy (nome do caminho, campos retornados como `checkout_url` ou `init_point`).
