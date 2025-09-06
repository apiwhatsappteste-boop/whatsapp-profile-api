const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Função para extrair imagem de perfil usando uma abordagem alternativa
async function getWhatsAppProfilePicture(phoneNumber) {
  try {
    // Limpar o número de telefone (remover caracteres especiais)
    const cleanNumber = phoneNumber.replace(/[^\d]/g, '');
    
    // Verificar se o número tem o formato correto
    if (cleanNumber.length < 10) {
      throw new Error('Número de telefone inválido');
    }

    // Método 1: Tentar usar um serviço público (pode não funcionar sempre)
    try {
      const response = await axios.get(`https://web.whatsapp.com/pp?e=https://web.whatsapp.com/pp?t=s&u=${cleanNumber}@c.us&i=1640995200`, {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      if (response.status === 200 && response.headers['content-type']?.includes('image')) {
        return {
          success: true,
          profilePictureUrl: `https://web.whatsapp.com/pp?e=https://web.whatsapp.com/pp?t=s&u=${cleanNumber}@c.us&i=1640995200`,
          method: 'direct_url',
          phoneNumber: cleanNumber
        };
      }
    } catch (error) {
      console.log('Método direto falhou, tentando alternativa...');
    }

    // Método 2: Retornar URL padrão do WhatsApp (pode funcionar em alguns casos)
    const defaultUrl = `https://web.whatsapp.com/pp?e=https://web.whatsapp.com/pp?t=s&u=${cleanNumber}@c.us`;
    
    return {
      success: true,
      profilePictureUrl: defaultUrl,
      method: 'default_url',
      phoneNumber: cleanNumber,
      note: 'Esta URL pode ou não funcionar dependendo das configurações de privacidade do usuário'
    };

  } catch (error) {
    throw new Error(`Erro ao obter imagem de perfil: ${error.message}`);
  }
}

// Rota principal
app.get('/', (req, res) => {
  res.json({
    message: 'API de Extração de Imagem de Perfil do WhatsApp',
    version: '1.0.0',
    endpoints: {
      verificar: '/verificar/:numero',
      exemplo: '/verificar/5591985828013'
    },
    status: 'online'
  });
});

// Rota para verificar e obter imagem de perfil
app.get('/verificar/:numero', async (req, res) => {
  try {
    const { numero } = req.params;
    
    if (!numero) {
      return res.status(400).json({
        success: false,
        error: 'Número de telefone é obrigatório'
      });
    }

    const result = await getWhatsAppProfilePicture(numero);
    
    res.json(result);
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Rota alternativa com query parameter
app.get('/verificar', async (req, res) => {
  try {
    const { numero } = req.query;
    
    if (!numero) {
      return res.status(400).json({
        success: false,
        error: 'Parâmetro "numero" é obrigatório. Exemplo: /verificar?numero=5591985828013'
      });
    }

    const result = await getWhatsAppProfilePicture(numero);
    
    res.json(result);
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Rota para verificar múltiplos números
app.post('/verificar-multiplos', async (req, res) => {
  try {
    const { numeros } = req.body;
    
    if (!numeros || !Array.isArray(numeros)) {
      return res.status(400).json({
        success: false,
        error: 'Array de números é obrigatório no body da requisição'
      });
    }

    const results = [];
    
    for (const numero of numeros) {
      try {
        const result = await getWhatsAppProfilePicture(numero);
        results.push(result);
      } catch (error) {
        results.push({
          success: false,
          phoneNumber: numero,
          error: error.message
        });
      }
    }
    
    res.json({
      success: true,
      results: results
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Erro interno do servidor'
  });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 API rodando na porta ${PORT}`);
  console.log(`📱 Acesse: http://localhost:${PORT}`);
  console.log(`🔍 Exemplo: http://localhost:${PORT}/verificar/5591985828013`);
});

module.exports = app;

