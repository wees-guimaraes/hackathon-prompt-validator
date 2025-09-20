# Contador de Caracteres

Um aplicativo web simples para contagem de caracteres em tempo real com validação e armazenamento local.

## 📋 Funcionalidades

### ✅ Requisitos Implementados

- **Contagem em tempo real**: Contador de caracteres atualiza conforme você digita
- **Validação configurável**: Limite máximo personalizável (padrão: 300 caracteres)
- **Armazenamento local**: Todas as entradas válidas são salvas no localStorage
- **Interface responsiva**: Utiliza Bootstrap 5 para design moderno e responsivo
- **Gerenciamento de entradas**: Visualizar e excluir entradas salvas
- **Segurança**: Escape de HTML para prevenir XSS
- **Acessibilidade**: Labels apropriadas, aria-live regions, foco visível
- **Mensagens informativas**: Feedback visual para sucesso/erro

### 🎯 Características Principais

1. **Área de texto** com contador em tempo real
2. **Configuração dinâmica** do limite máximo (1-10000 caracteres)
3. **Validação visual** com cores indicativas:
   - Verde: OK (< 80% do limite)
   - Amarelo: Aviso (80-100% do limite)
   - Vermelho: Excedeu o limite
4. **Armazenamento persistente** com:
   - Conteúdo da entrada
   - Timestamp ISO
   - ID único
   - Contagem de caracteres
5. **Lista de entradas** ordenada por data (mais recente primeiro)
6. **Exclusão individual** de entradas
7. **Sanitização** automática do conteúdo exibido

## 🚀 Como Executar

### Método 1: Servidor Local Simples (Recomendado)

1. **Navegue até a pasta do projeto:**
   ```bash
   cd /Users/weguimaraes/desenv/personal/hackathon
   ```

2. **Inicie um servidor HTTP local:**
   
   **Python 3:**
   ```bash
   python3 -m http.server 8000
   ```
   
   **Python 2:**
   ```bash
   python -m SimpleHTTPServer 8000
   ```
   
   **Node.js (se tiver npx):**
   ```bash
   npx serve .
   ```
   
   **PHP:**
   ```bash
   php -S localhost:8000
   ```

3. **Acesse no navegador:**
   ```
   http://localhost:8000
   ```

### Método 2: Abrir Diretamente no Navegador

⚠️ **Nota**: Alguns navegadores podem ter restrições de CORS ao abrir arquivos localmente.

1. Abra o arquivo `index.html` diretamente no seu navegador
2. Ou arraste o arquivo para uma janela do navegador

## 📁 Estrutura do Projeto

```
hackathon/
├── index.html      # Estrutura HTML principal
├── styles.css      # Estilos customizados
├── script.js       # Lógica JavaScript
└── README.md       # Este arquivo
```

## 🎮 Como Usar

1. **Digite texto** na área de texto
2. **Visualize** o contador em tempo real
3. **Ajuste o limite** se necessário (campo "Limite máximo")
4. **Clique "Salvar Entrada"** quando estiver satisfeito
5. **Visualize entradas salvas** na seção inferior
6. **Exclua entradas** usando o botão "Excluir"

### ⌨️ Atalhos

- **Ctrl + Enter**: Salvar entrada rapidamente

## 🔧 Recursos Técnicos

### Tecnologias Utilizadas

- **HTML5** semântico
- **CSS3** com Flexbox e Grid
- **JavaScript ES6+** vanilla (sem frameworks)
- **Bootstrap 5** via CDN
- **localStorage** para persistência

### Compatibilidade

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Funcionalidades de Acessibilidade

- **Labels** apropriadas para todos os inputs
- **aria-live** regions para anúncios dinâmicos
- **Foco visível** em todos os elementos interativos
- **Estrutura semântica** com headings hierárquicos
- **Contraste** adequado para leitura

### Segurança

- **Escape de HTML** automático para prevenir XSS
- **Validação** tanto no frontend quanto na submissão
- **Sanitização** de todas as entradas antes da exibição

## 🐛 Debugging

### Limpar Dados Salvos

No console do navegador, execute:
```javascript
clearAllData()
```

### Inspecionar Dados

No console do navegador, execute:
```javascript
// Ver todas as entradas salvas
JSON.parse(localStorage.getItem('characterCounterEntries'))

// Limpar localStorage completamente
localStorage.clear()
```

## 📝 Notas de Desenvolvimento

### Estrutura do Código

- **Funções modulares** para fácil manutenção
- **Cache de elementos DOM** para melhor performance
- **Tratamento de erros** robusto
- **Comentários** explicativos em português

### Persistência de Dados

Os dados são armazenados no formato:
```javascript
{
  id: "entry_1234567890_abc123def",
  content: "Texto da entrada",
  timestamp: "2025-09-20T10:30:00.000Z",
  charCount: 123
}
```

### Validação

- **Limite mínimo**: 1 caractere
- **Limite máximo**: Configurável (1-10000)
- **Validação em tempo real** durante digitação
- **Bloqueio de submissão** quando inválido

## 🤝 Melhorias Futuras

- [ ] Exportar entradas (JSON/CSV)
- [ ] Importar entradas
- [ ] Busca/filtro nas entradas salvas
- [ ] Temas (modo escuro)
- [ ] Backup na nuvem
- [ ] Estatísticas de uso

---

**Desenvolvido com ❤️ em JavaScript Vanilla + Bootstrap**
