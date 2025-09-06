# 🚀 Guia Completo de Deploy na Vercel

## Passo a Passo Detalhado

### 1. Preparar o Código para o GitHub

```bash
# Navegar para o diretório do projeto
cd whatsapp-profile-api

# Inicializar repositório Git
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit: WhatsApp Profile API"

# Definir branch principal
git branch -M main
```

### 2. Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em "New repository"
3. Nome: `whatsapp-profile-api`
4. Deixe público ou privado (sua escolha)
5. NÃO inicialize com README (já temos um)
6. Clique em "Create repository"

### 3. Conectar Local com GitHub

```bash
# Adicionar origem remota (substitua SEU_USUARIO pelo seu username do GitHub)
git remote add origin https://github.com/SEU_USUARIO/whatsapp-profile-api.git

# Fazer push do código
git push -u origin main
```

### 4. Deploy na Vercel

1. **Acesse [vercel.com](https://vercel.com)**
2. **Faça login** (pode usar conta do GitHub)
3. **Clique em "New Project"**
4. **Import Git Repository:**
   - Conecte sua conta do GitHub se ainda não conectou
   - Selecione o repositório `whatsapp-profile-api`
5. **Configure o projeto:**
   - Project Name: `whatsapp-profile-api` (ou outro nome de sua escolha)
   - Framework Preset: `Other` (a Vercel detectará automaticamente)
   - Root Directory: `./` (deixe padrão)
6. **Clique em "Deploy"**

### 5. Aguardar Deploy

- O processo leva cerca de 1-2 minutos
- A Vercel irá:
  - Instalar dependências (`npm install`)
  - Detectar que é uma aplicação Node.js
  - Configurar automaticamente baseado no `vercel.json`

### 6. Testar a API Deployada

Após o deploy, você receberá uma URL como:
```
https://whatsapp-profile-api-seu-usuario.vercel.app
```

**Teste os endpoints:**

```bash
# Endpoint principal
https://whatsapp-profile-api-seu-usuario.vercel.app/

# Verificar número específico
https://whatsapp-profile-api-seu-usuario.vercel.app/verificar/5591985828013

# Com query parameter
https://whatsapp-profile-api-seu-usuario.vercel.app/verificar?numero=5591985828013
```

## 🔧 Configurações Importantes

### Variáveis de Ambiente (Opcional)

Se precisar de configurações específicas:

1. No painel da Vercel, vá em **Settings > Environment Variables**
2. Adicione variáveis como:
   - `NODE_ENV=production`
   - `API_TIMEOUT=10000`

### Domínio Personalizado (Opcional)

1. No painel da Vercel, vá em **Settings > Domains**
2. Adicione seu domínio personalizado
3. Configure DNS conforme instruções

## 📊 Monitoramento

### Analytics
- Acesse **Analytics** no painel da Vercel
- Veja estatísticas de uso, performance, etc.

### Logs
- Acesse **Functions** no painel da Vercel
- Veja logs de execução em tempo real

## 🔄 Atualizações

Para atualizar a API:

```bash
# Fazer alterações no código
# Depois:
git add .
git commit -m "Descrição da atualização"
git push origin main
```

A Vercel fará deploy automático a cada push!

## ⚠️ Limitações da Vercel (Plano Gratuito)

- **Execução:** Máximo 10 segundos por função
- **Bandwidth:** 100GB/mês
- **Invocações:** 100GB-hours/mês
- **Builds:** 6 horas/mês

## 🆘 Solução de Problemas

### Erro de Build
```
Error: Cannot find module 'express'
```
**Solução:** Verificar se `package.json` está correto

### Timeout
```
Function execution timed out
```
**Solução:** Otimizar código ou usar plano pago

### CORS Error
**Solução:** Já configurado no código com `cors()`

## 📞 URLs de Exemplo

Substitua `SEU_PROJETO` pela URL real:

```
# Informações da API
GET https://SEU_PROJETO.vercel.app/

# Verificar número (path parameter)
GET https://SEU_PROJETO.vercel.app/verificar/5591985828013

# Verificar número (query parameter)  
GET https://SEU_PROJETO.vercel.app/verificar?numero=5591985828013

# Verificar múltiplos números
POST https://SEU_PROJETO.vercel.app/verificar-multiplos
Content-Type: application/json
{
  "numeros": ["5591985828013", "5511999999999"]
}
```

## ✅ Checklist Final

- [ ] Código no GitHub
- [ ] Deploy na Vercel realizado
- [ ] URL da API funcionando
- [ ] Endpoints testados
- [ ] Documentação atualizada

Pronto! Sua API está online e funcionando! 🎉

