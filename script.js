/**
 * App de Contador de Caracteres
 * Funcionalidades: contagem em tempo real, validação, armazenamento local
 */

// Configurações globais
let maxCharacters = 300;
const STORAGE_KEY = 'characterCounterEntries';

// Elementos DOM principais
let elements = {};

/**
 * Inicialização do app
 */
function init() {
    // Cache dos elementos DOM
    cacheElements();
    
    // Event listeners
    setupEventListeners();
    
    // Carregar dados salvos
    loadSavedEntries();
    
    // Inicializar contador
    updateCharCounter();
    
    console.log('App inicializado com sucesso');
}

/**
 * Cache dos elementos DOM para melhor performance
 */
function cacheElements() {
    elements = {
        textInput: document.getElementById('textInput'),
        charCounter: document.getElementById('charCounter'),
        currentChars: document.getElementById('currentChars'),
        maxCharsDisplay: document.getElementById('maxCharsDisplay'),
        maxCharsInput: document.getElementById('maxChars'),
        submitBtn: document.getElementById('submitBtn'),
        messageArea: document.getElementById('messageArea'),
        savedEntries: document.getElementById('savedEntries')
    };
}

/**
 * Configuração dos event listeners
 */
function setupEventListeners() {
    // Input de texto - atualiza contador em tempo real
    elements.textInput.addEventListener('input', handleTextInput);
    
    // Configuração do limite máximo
    elements.maxCharsInput.addEventListener('input', handleMaxCharsChange);
    
    // Botão de submissão
    elements.submitBtn.addEventListener('click', handleSubmit);
    
    // Enter no textarea (Ctrl+Enter para submeter)
    elements.textInput.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            handleSubmit();
        }
    });
}

/**
 * Manipula entrada de texto e atualiza contador
 */
function handleTextInput() {
    const text = elements.textInput.value;
    const currentLength = text.length;
    
    updateCharCounter();
    validateInput(currentLength);
}

/**
 * Atualiza o contador de caracteres
 */
function updateCharCounter() {
    const currentLength = elements.textInput.value.length;
    elements.currentChars.textContent = currentLength;
    
    // Atualiza classes CSS baseado no limite
    updateCounterStyles(currentLength);
}

/**
 * Atualiza estilos visuais do contador baseado no número de caracteres
 */
function updateCounterStyles(currentLength) {
    const percentage = (currentLength / maxCharacters) * 100;
    
    // Remove classes anteriores
    elements.charCounter.classList.remove('char-count-ok', 'char-count-warning', 'char-count-danger');
    
    if (currentLength > maxCharacters) {
        elements.charCounter.classList.add('char-count-danger');
    } else if (percentage > 80) {
        elements.charCounter.classList.add('char-count-warning');
    } else {
        elements.charCounter.classList.add('char-count-ok');
    }
}

/**
 * Valida a entrada atual
 */
function validateInput(currentLength) {
    const isValid = currentLength <= maxCharacters && currentLength > 0;
    
    // Atualiza estado do textarea
    if (currentLength > maxCharacters) {
        elements.textInput.classList.add('is-invalid');
        elements.submitBtn.disabled = true;
    } else {
        elements.textInput.classList.remove('is-invalid');
        elements.submitBtn.disabled = currentLength === 0;
    }
    
    return isValid;
}

/**
 * Manipula mudança no limite máximo de caracteres
 */
function handleMaxCharsChange() {
    const newMax = parseInt(elements.maxCharsInput.value);
    
    if (newMax >= 1 && newMax <= 10000) {
        maxCharacters = newMax;
        elements.maxCharsDisplay.textContent = newMax;
        
        // Revalida entrada atual
        updateCharCounter();
        validateInput(elements.textInput.value.length);
    }
}

/**
 * Manipula submissão do formulário
 */
function handleSubmit() {
    const text = elements.textInput.value.trim();
    
    if (!text) {
        showMessage('Por favor, digite algum texto antes de salvar.', 'warning');
        return;
    }
    
    if (text.length > maxCharacters) {
        showMessage(`O texto excede o limite de ${maxCharacters} caracteres.`, 'danger');
        return;
    }
    
    // Salva a entrada
    const success = saveEntry(text);
    
    if (success) {
        // Limpa o campo
        elements.textInput.value = '';
        updateCharCounter();
        validateInput(0);
        
        // Atualiza a lista
        renderSavedEntries();
        
        showMessage('Entrada salva com sucesso!', 'success');
    } else {
        showMessage('Erro ao salvar entrada. Tente novamente.', 'danger');
    }
}

/**
 * Salva uma entrada no localStorage
 */
function saveEntry(content) {
    try {
        const entry = {
            id: generateId(),
            content: content,
            timestamp: new Date().toISOString(),
            charCount: content.length
        };
        
        const savedEntries = getSavedEntries();
        savedEntries.unshift(entry); // Adiciona no início (mais recente no topo)
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedEntries));
        return true;
    } catch (error) {
        console.error('Erro ao salvar entrada:', error);
        return false;
    }
}

/**
 * Gera um ID único baseado em timestamp
 */
function generateId() {
    return 'entry_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * Recupera entradas salvas do localStorage
 */
function getSavedEntries() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error('Erro ao carregar entradas salvas:', error);
        return [];
    }
}

/**
 * Carrega e renderiza entradas salvas na inicialização
 */
function loadSavedEntries() {
    renderSavedEntries();
}

/**
 * Renderiza lista de entradas salvas
 */
function renderSavedEntries() {
    const savedEntries = getSavedEntries();
    
    if (savedEntries.length === 0) {
        elements.savedEntries.innerHTML = '<p class="text-muted empty-state">Nenhuma entrada salva ainda.</p>';
        return;
    }
    
    const entriesHtml = savedEntries.map(entry => createEntryHtml(entry)).join('');
    elements.savedEntries.innerHTML = entriesHtml;
}

/**
 * Cria HTML para uma entrada individual
 */
function createEntryHtml(entry) {
    const formattedDate = formatDate(entry.timestamp);
    const escapedContent = escapeHtml(entry.content);
    
    return `
        <div class="saved-entry mb-3 p-3" data-entry-id="${entry.id}">
            <div class="entry-meta mb-2">
                <strong>Data:</strong> ${formattedDate}<br>
                <strong>Caracteres:</strong> ${entry.charCount}
            </div>
            <div class="entry-content p-2">${escapedContent}</div>
        </div>
    `;
}

/**
 * Escapa HTML para prevenir XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Formata data para exibição
 */
function formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleString('pt-BR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

/**
 * Exibe mensagem para o usuário
 */
function showMessage(message, type = 'info') {
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${escapeHtml(message)}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>
        </div>
    `;
    
    elements.messageArea.innerHTML = alertHtml;
    
    // Remove mensagem automaticamente após 5 segundos
    setTimeout(() => {
        const alert = elements.messageArea.querySelector('.alert');
        if (alert) {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }
    }, 5000);
}

/**
 * Utilitário para debug - limpar todo o localStorage
 */
function clearAllData() {
    if (confirm('ATENÇÃO: Isso irá apagar todos os dados salvos. Continuar?')) {
        localStorage.removeItem(STORAGE_KEY);
        renderSavedEntries();
        showMessage('Todos os dados foram limpos.', 'warning');
    }
}

// Inicializa o app quando DOM estiver carregado
document.addEventListener('DOMContentLoaded', init);

// Expõe função de limpeza para debug (opcional)
window.clearAllData = clearAllData;
