// Функция для определения ширины текста в пикселях
function getTextWidth(text, font) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  context.font = font || getComputedStyle(document.body).font;
  return context.measureText(text).width;
}

// Функция для определения ширины имени команды с учетом CSS стилей
function getCommandNameWidth(commandName, prefix = "") {
  const fullName = prefix + commandName;
  
  // Создаем временный элемент для измерения
  const tempElement = document.createElement('code');
  tempElement.className = 'command-name';
  tempElement.style.visibility = 'hidden';
  tempElement.style.position = 'absolute';
  tempElement.style.top = '-9999px';
  tempElement.textContent = fullName;
  
  document.body.appendChild(tempElement);
  
  try {
    const computedStyle = getComputedStyle(tempElement);
    const fontFamily = computedStyle.fontFamily;
    const fontSize = computedStyle.fontSize;
    const fontWeight = computedStyle.fontWeight;
    const font = `${fontWeight} ${fontSize} ${fontFamily}`;
    
    const width = getTextWidth(fullName, font);
    return width;
  } finally {
    document.body.removeChild(tempElement);
  }
}

// Функция для получения максимальной ширины среди всех команд
function getMaxCommandNameWidth(entries) {
  let maxWidth = 0;
  
  for (const entry of entries) {
    let prefix = "";
    if (entry.type === "command" && !/^[\/+\-]/.test(entry.name)) {
      prefix = "/";
    }
    
    const width = getCommandNameWidth(entry.name, prefix);
    if (width > maxWidth) {
      maxWidth = width;
    }
  }
  
  return maxWidth;
}

async function loadConfig() {
  // Определяем язык по URL
  const isRussian = window.location.pathname.includes('/ru/');
  const filename = isRussian ? "/assets/OSP2.cfg" : "/assets/OSP2English.cfg";

  // Проверяем, является ли устройство мобильным
  const isMobile = window.innerWidth <= 768;
  

  const response = await fetch(filename + "?v=" + Date.now());
  const text = await response.text();

  const lines = text.split("\n");

  const entries = [];
  let current = null;

  // Пропускаем первые 14 строк (заголовок с ASCII-артом)
  for (let i = 14; i < lines.length; i++) {
    const rawLine = lines[i];
    let line = rawLine.trim();

    if (line === "") continue;

    // --- Закомментированная CVar ---
    const commentedCvarMatch = line.match(/^\/\/\s*seta\s+(\S+)\s+"([^"]*)"\s*\/\/(.*)$/);
    if (commentedCvarMatch) {
      const [, name, value, desc] = commentedCvarMatch;
      current = {
        type: "cvar",
        name,
        value,
        description: desc.trim(),
      };
      entries.push(current);
      continue;
    }

    // --- Активная CVar ---
    const activeCvarMatch = line.match(/^seta\s+(\S+)\s+"([^"]*)"\s*\/\/(.*)$/);
    if (activeCvarMatch) {
      const [, name, value, desc] = activeCvarMatch;
      current = {
        type: "cvar",
        name,
        value,
        description: desc.trim(),
      };
      entries.push(current);
      continue;
    }

    // --- Закомментированная команда ---
    // Формат: // /команда [аргументы] // описание
    // Используем нежадное совпадение до \s+// чтобы захватить команду и аргументы
    const commentedCommandMatch = line.match(/^\/\/\s*([/+/-].*?)\s+\/\/(.*)$/);
    if (commentedCommandMatch) {
      const [, fullCommand, desc] = commentedCommandMatch;
      // Разделяем команду и аргументы
      const trimmedCommand = fullCommand.trim();
      const commandParts = trimmedCommand.split(/\s+/);
      const name = commandParts[0];
      let args = commandParts.length > 1 ? commandParts.slice(1).join(' ') : null;
      
      // Убираем кавычки из значения, если они есть (чтобы избежать двойных кавычек при отображении)
      if (args && args.startsWith('"') && args.endsWith('"')) {
        args = args.slice(1, -1);
      }
      
      current = {
        type: "command",
        name,
        value: args || null,
        description: desc.trim(),
      };
      entries.push(current);
      continue;
    }

    // --- Активная команда ---
    // Формат: /команда [аргументы] // описание
    const activeCommandMatch = line.match(/^([/+/-].*?)\s+\/\/(.*)$/);
    if (activeCommandMatch) {
      const [, fullCommand, desc] = activeCommandMatch;
      // Разделяем команду и аргументы
      const trimmedCommand = fullCommand.trim();
      const commandParts = trimmedCommand.split(/\s+/);
      const name = commandParts[0];
      let args = commandParts.length > 1 ? commandParts.slice(1).join(' ') : null;
      
      // Убираем кавычки из значения, если они есть (чтобы избежать двойных кавычек при отображении)
      if (args && args.startsWith('"') && args.endsWith('"')) {
        args = args.slice(1, -1);
      }
      
      current = {
        type: "command",
        name,
        value: args || null,
        description: desc.trim(),
      };
      entries.push(current);
      continue;
    }

    // --- Продолжение описания ---
    // Обрабатываем только если это не похоже на команду (не начинается с /, + или - после //)
    if (/^\/\/\s*/.test(line) && !/^\/\/\s*[\/+\-]/.test(line)) {
      if (current && current.description) {
        current.description += " " + line.replace(/^\/\/\s*/, "").trim();
      }
      continue;
    }

    // Прочее игнорируем
  }

  // Сортировка: сначала cvar по имени, потом команды по имени
  entries.sort((a, b) => {
    if (a.type !== b.type) {
      return a.type === "cvar" ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });

  // Получаем максимальную ширину имени команды только для десктопа
  const maxCommandWidth = isMobile ? 0 : getMaxCommandNameWidth(entries);

  // Генерация HTML
  let html = "";
  
  // Добавляем подсказку
  const copyHint = isRussian ? 
    'Подсказка: нажмите на команду, чтобы скопировать' : 
    'Hint: click a command to copy';
  html += `<div class="copy-hint">${copyHint}</div>`;
  
  for (const entry of entries) {
    let prefix = "";
    if (entry.type === "command" && !/^[\/+\-]/.test(entry.name)) {
      prefix = "/";
    }
    
    let cmdHtml = `<code class="command-name">${prefix}${entry.name}</code>`;
    if (entry.value !== null) {
      cmdHtml += ` <code class="command-arg">"${entry.value}"</code>`;
    }
    
    if (isMobile) {
      // На мобильных устройствах используем простую структуру без умного отступа
      html += `
        <div class="command-block">
          <div class="command-line mobile-layout">
            <div class="command-part">${cmdHtml}</div>
            <div class="command-separator"> — </div>
            <div class="command-description">${entry.description}</div>
          </div>
        </div>
      `;
    } else {
      // На десктопе используем умный отступ
      const currentWidth = getCommandNameWidth(entry.name, prefix);
      html += `
        <div class="command-block">
          <div class="command-line">
            <span class="command-part">${cmdHtml}</span>
            <span class="command-separator"> — </span>
            <span class="command-description" style="--command-width: ${currentWidth.toFixed(2)}px">
              <span class="description-text">${entry.description}</span>
            </span>
          </div>
        </div>
      `;
    }
  }

  document.getElementById("commands-content").innerHTML = html;
  
  // Инициализируем поиск
  initializeSearch(entries);

  const container = document.getElementById('commands-content');
  container.addEventListener('click', event => {
    const block = event.target.closest('.command-block');
    if (!block || window.getSelection().toString()) return;
    const name = block.querySelector('code.command-name')?.textContent.trim();
    if (!name) return;
    const button = event.target.closest('code.command-name');
    if (button) {
      copyReference(event, button, name);
      return;
    }
    const arg = block.querySelector('code.command-arg')?.textContent.trim();
    const description = block.querySelector('.command-description')?.textContent.trim();
    const line = name + (arg ? ' ' + arg : '') + (description ? ' // ' + description : '');
    copyReference(event, block, line);
  });
}

// Функция инициализации поиска
function initializeSearch(entries) {
  const searchInput = document.getElementById('command-search');
  const clearBtn = document.getElementById('clear-search');
  const resultsCount = document.getElementById('search-results-count');
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const enableHighlight = true;
  
  if (!searchInput || !clearBtn || !resultsCount) return;
  
  // Обновляем счетчик результатов
  function updateResultsCount(visibleCount, totalCount) {
    const isRussian = document.documentElement.lang === 'ru';
    if (isRussian) {
      resultsCount.textContent = `Найдено: ${visibleCount} из ${totalCount} команд`;
    } else {
      resultsCount.textContent = `Found: ${visibleCount} of ${totalCount} commands`;
    }
  }
  
  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function normalizeSearchQuery(query) {
    return query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  }

  // Функция подсветки текста
  function highlightText(element, queryTokens) {
    if (!enableHighlight || !queryTokens.length || !element) return;
    
    // Сначала очищаем предыдущие выделения, чтобы получить чистый текст
    clearHighlight(element);
    
    const text = element.textContent;
    const pattern = queryTokens
      .map(escapeRegExp)
      .sort((a, b) => b.length - a.length)
      .join('|');
    if (!pattern) return;

    const regex = new RegExp(`(${pattern})`, 'gi');
    const highlightedText = text.replace(regex, '<mark class="search-highlight">$1</mark>');
    
    if (highlightedText !== text) {
      element.innerHTML = highlightedText;
    }
  }
  
  // Функция очистки подсветки
  function clearHighlight(element) {
    if (!enableHighlight || !element) return;
    
    const marks = element.querySelectorAll('mark.search-highlight');
    marks.forEach(mark => {
      mark.outerHTML = mark.textContent;
    });
  }
  
  const commandBlocks = Array.from(document.querySelectorAll('.command-block'));
  const searchIndex = commandBlocks.map((block) => {
    const commandName = block.querySelector('code.command-name');
    const commandArg = block.querySelector('code.command-arg');
    const description = block.querySelector('.command-description');
    const commandNameText = commandName?.textContent.toLowerCase() || '';
    const commandArgText = commandArg?.textContent.toLowerCase() || '';
    const descriptionText = description?.textContent.toLowerCase() || '';
    const searchText = `${commandNameText} ${commandArgText} ${descriptionText}`;

    return {
      block,
      commandName,
      commandArg,
      description,
      searchText,
    };
  });

  let previousQuery = '';

  // Функция поиска
  function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    const queryTokens = normalizeSearchQuery(query);
    let visibleCount = 0;
    
    if (queryTokens.length === 0) {
      // Показываем все команды и очищаем подсветку
      searchIndex.forEach(({ block, commandName, commandArg, description }) => {
        block.classList.remove('hidden');
        visibleCount++;
        
        if (previousQuery !== '') {
          if (commandName) clearHighlight(commandName);
          if (commandArg) clearHighlight(commandArg);
          if (description) clearHighlight(description);
        }
      });
    } else {
      // Ищем по запросу и подсвечиваем
      searchIndex.forEach(({ block, commandName, commandArg, description, searchText }) => {
        if (commandName) clearHighlight(commandName);
        if (commandArg) clearHighlight(commandArg);
        if (description) clearHighlight(description);

        const isMatch = queryTokens.every(token => searchText.includes(token));
        
        if (isMatch) {
          block.classList.remove('hidden');
          visibleCount++;
          
          // Подсвечиваем найденный текст
          if (commandName) highlightText(commandName, queryTokens);
          if (commandArg) highlightText(commandArg, queryTokens);
          if (description) highlightText(description, queryTokens);
        } else {
          block.classList.add('hidden');
        }
      });
    }
    
    previousQuery = query;
    updateResultsCount(visibleCount, entries.length);
  }

  function debounce(fn, delay) {
    let timer = null;
    return function debounced(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  const debouncedSearch = debounce(performSearch, isMobile ? 140 : 60);
  
  // Обработчики событий
  searchInput.addEventListener('input', debouncedSearch);
  
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    performSearch();
    searchInput.focus();
  });
  
  // Инициализация
  updateResultsCount(entries.length, entries.length);
}

// Экспортируем функции в глобальную область видимости
window.loadConfig = loadConfig;
window.getTextWidth = getTextWidth;
window.getCommandNameWidth = getCommandNameWidth;
window.getMaxCommandNameWidth = getMaxCommandNameWidth;

document.addEventListener("DOMContentLoaded", loadConfig);