// DOM 元素
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const targetLanguage = document.getElementById('targetLanguage');
const translateBtn = document.getElementById('translateBtn');
const errorMessage = document.getElementById('errorMessage');

// Settings elements
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const apiKeySettingsBtn = document.getElementById('apiKeySettingsBtn');

// API Key Modal elements
const apiKeyModal = document.getElementById('apiKeyModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalApiKeyInput = document.getElementById('modalApiKey');
const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');

// 全局变量跟踪 Tauri API 可用性
let isTauriAvailable = false;

// 获取 Tauri invoke 函数（兼容不同版本/导出方式）
function getTauriInvoke() {
  const t = window.__TAURI__;
  return t?.invoke || t?.core?.invoke;
}

// 页面加载完成后检查并初始化 Tauri
function initApp() {
  console.log('Checking Tauri API...');
  console.log('window.__TAURI__:', window.__TAURI__);

  const invoke = getTauriInvoke();
  if (invoke) {
    console.log('Tauri API found successfully');
    isTauriAvailable = true;
    loadApiKey();
    inputText.focus();
    console.log('Tauri app initialized successfully');
  } else {
    console.error('Tauri API not found');
    isTauriAvailable = false;
    errorMessage.textContent = '⚠️ Tauri API未找到，请检查应用配置';
    errorMessage.style.display = 'flex';
  }
}

document.addEventListener('DOMContentLoaded', initApp);



// Load API Key from local storage
function loadApiKey() {
    const savedKey = localStorage.getItem('openai_api_key');
    if (savedKey) {
        // Load API Key into modal input when it's opened
        // This will be handled in openApiKeyModal function
    }
}

// Save API Key to local storage
function saveApiKey(key) {
    if (key && key.trim()) {
        localStorage.setItem('openai_api_key', key.trim());
    }
}

// Detect language of input text
function detectLanguage(text) {
    // Simple Chinese detection: check if it contains Chinese characters
    const chineseRegex = /[\u4e00-\u9fa5]/;
    return chineseRegex.test(text) ? 'chinese' : 'other';
}

// Auto select target language
function autoSelectTargetLanguage(text) {
    const selectedValue = targetLanguage.value;

    // If user has manually selected a specific language, use that
    if (selectedValue !== 'auto') {
        return selectedValue;
    }

    // Auto detect: translate Chinese to English, other languages to Chinese
    const detectedLang = detectLanguage(text);
    return detectedLang === 'chinese' ? '英语' : '中文';
}

// Show error message
function showError(message) {
    errorMessage.textContent = `⚠️ ${message}`;
    errorMessage.style.display = 'flex';
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}

// Show loading state
function showLoading() {
    outputText.className = 'output-content loading';
    outputText.innerHTML = `
        <div class="loading-spinner"></div>
        <span>Translating...</span>
    `;
}

// Show translation result
function showResult(result) {
    outputText.className = 'output-content';
    outputText.textContent = result;
}

// Show empty state
function showEmpty() {
    outputText.className = 'output-content empty';
    outputText.textContent = 'Translation result will appear here';
}

// Perform translation
async function performTranslation() {
    const text = inputText.value.trim();

    // Validate input
    if (!text) {
        showError('Please enter text to translate');
        return;
    }

    // Validate API Key
    const apiKey = localStorage.getItem('openai_api_key');
    if (!apiKey) {
        showError('Please enter OpenAI API Key in settings');
        return;
    }

    // Determine target language
    const targetLang = autoSelectTargetLanguage(text);

    // Hide error message
    hideError();

    // Show loading state
    showLoading();
    translateBtn.disabled = true;

    try {
        // 获取 Tauri invoke 函数
        const invoke = getTauriInvoke();
        if (!invoke) {
            console.error('Tauri API not available when trying to translate');
            console.log('isTauriAvailable:', isTauriAvailable);
            console.log('window.__TAURI__:', window.__TAURI__);
            throw new Error('Tauri API not available');
        }

        // Call Tauri backend for translation
        console.log('Calling Tauri translate_text command...');
        console.log('Translation params:', { text, targetLanguage: targetLang, apiKey });

        const result = await invoke('translate_text', {
            text,
            targetLanguage: targetLang,
            apiKey
        });

        console.log('Translation result:', result);
        showResult(result);
    } catch (error) {
        console.error('Translation error:', error);
        showError(`Translation failed: ${error.message}`);
        showEmpty();
    } finally {
        translateBtn.disabled = false;
    }
}

// Button click event
translateBtn.addEventListener('click', performTranslation);

// Enter key event
inputText.addEventListener('keydown', (e) => {
    // Detect Enter key (excluding Shift+Enter, which allows new lines)
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        performTranslation();
    }
});



// Listen for language selection changes
targetLanguage.addEventListener('change', () => {
    // If there's input and existing translation, could consider auto-retranslating
    // Not implementing auto-retranslation for now
});


// Settings panel functionality

// Toggle settings panel visibility
function toggleSettingsPanel() {
    settingsPanel.classList.toggle('show');
}

// Close settings panel
function closeSettingsPanel() {
    settingsPanel.classList.remove('show');
}

// Open API Key modal
function openApiKeyModal() {
    // Load current API key into modal
    modalApiKeyInput.value = localStorage.getItem('openai_api_key') || '';
    apiKeyModal.style.display = 'flex';
    // Focus on the API key input
    setTimeout(() => {
        modalApiKeyInput.focus();
    }, 100);
    // Close settings panel when opening modal
    closeSettingsPanel();
}

// Close API Key modal
function closeApiKeyModal() {
    apiKeyModal.style.display = 'none';
}

// Save API Key from modal
function saveApiKeyFromModal() {
    const key = modalApiKeyInput.value.trim();
    saveApiKey(key);
    closeApiKeyModal();
}

// Event listeners for settings
settingsBtn.addEventListener('click', toggleSettingsPanel);

// Close settings panel when clicking outside
window.addEventListener('click', (event) => {
    if (!settingsBtn.contains(event.target) && !settingsPanel.contains(event.target)) {
        closeSettingsPanel();
    }
});

// Open API Key modal when clicking the settings item
apiKeySettingsBtn.addEventListener('click', openApiKeyModal);

// Event listeners for API Key modal
closeModalBtn.addEventListener('click', closeApiKeyModal);

// Close modal when clicking outside
apiKeyModal.addEventListener('click', (event) => {
    if (event.target === apiKeyModal) {
        closeApiKeyModal();
    }
});

// Save API Key when clicking save button
saveApiKeyBtn.addEventListener('click', saveApiKeyFromModal);

// Save API Key when pressing Enter in modal
modalApiKeyInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        saveApiKeyFromModal();
    }
});

// Close modal when pressing Escape
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && apiKeyModal.style.display === 'flex') {
        closeApiKeyModal();
    }
});
