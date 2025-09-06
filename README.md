# API de Extração de Imagem de Perfil do WhatsApp

Esta API permite extrair a URL da imagem de perfil de contatos do WhatsApp de forma simples e gratuita.

## 🚀 Deploy na Vercel

### Pré-requisitos
- Conta no GitHub
- Conta na Vercel

### Passos para Deploy

1. **Criar repositório no GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/whatsapp-profile-api.git
   git push -u origin main
   ```

2. **Deploy na Vercel:**
   - Acesse [vercel.com](https://vercel.com)
   - Conecte sua conta do GitHub
   - Importe o repositório
   - A Vercel detectará automaticamente as configurações

## 📋 Endpoints

### GET `/`
Informações da API
```
https://seu-projeto.vercel.app/
```

### GET `/verificar/:numero`
Obter imagem de perfil de um número específico
```
https://seu-projeto.vercel.app/verificar/5591985828013
```

### GET `/verificar?numero=NUMERO`
Alternativa com query parameter
```
https://seu-projeto.vercel.app/verificar?numero=5591985828013
```

### POST `/verificar-multiplos`
Verificar múltiplos números de uma vez
```json
{
  "numeros": ["5591985828013", "5511999999999"]
}
```

## 📝 Exemplos de Resposta

### Sucesso
```json
{
  "success": true,
  "profilePictureUrl": "https://web.whatsapp.com/pp?e=https://web.whatsapp.com/pp?t=s&u=5591985828013@c.us",
  "method": "default_url",
  "phoneNumber": "5591985828013",
  "note": "Esta URL pode ou não funcionar dependendo das configurações de privacidade do usuário"
}
```

### Erro
```json
{
  "success": false,
  "error": "Número de telefone inválido"
}
```

## ⚠️ Limitações e Avisos

1. **Privacidade:** A API só consegue obter imagens de perfil de usuários que têm suas fotos públicas
2. **Rate Limiting:** O WhatsApp pode bloquear muitas requisições seguidas
3. **Não Oficial:** Esta é uma solução não oficial e pode parar de funcionar se o WhatsApp alterar suas políticas
4. **Uso Responsável:** Use apenas para fins legítimos e respeitando a privacidade dos usuários

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# A API estará disponível em http://localhost:3000
```

## 📦 Tecnologias Utilizadas

- Node.js
- Express.js
- Axios
- CORS
- Vercel (para deploy)

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## ⚡ Alternativas Mais Robustas

Para uso em produção, considere:

1. **WhatsApp Business API (Oficial):** Mais estável, mas requer aprovação e pode ter custos
2. **Evolution API:** API não oficial mais completa, mas requer servidor próprio
3. **Serviços Terceirizados:** Como Twilio, que oferecem APIs oficiais do WhatsApp

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório do GitHub.

