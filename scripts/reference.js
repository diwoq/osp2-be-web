(() => {
    const input = document.querySelector('.finder input');
    const clear = document.querySelector('#clear-search');
    input.addEventListener('input', () => {
        document.body.scrollTop = 0;
    });
    clear.addEventListener('click', () => {
        document.body.scrollTop = 0;
    });
    document.addEventListener('keydown', event => {
        if (event.key === '/' && event.target !== input && !event.ctrlKey && !event.metaKey) {
            event.preventDefault();
            input.focus();
        }
        if (event.key === 'Escape' && input.value) clear.click();
    });
})();

async function copyReference(event, source, text) {
    const ru = document.documentElement.lang === 'ru';
    const rect = source.getBoundingClientRect();
    let copied = false;
    try {
        await navigator.clipboard.writeText(text);
        copied = true;
    } catch {
        const previous = document.activeElement;
        const field = document.createElement('textarea');
        field.value = text;
        field.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.append(field);
        field.select();
        try {
            copied = document.execCommand('copy');
        } catch {
            copied = false;
        } finally {
            field.remove();
            previous?.focus({preventScroll:true});
        }
    }
    if (copied) {
        source.classList.add('copied-flash');
        setTimeout(() => source.classList.remove('copied-flash'), 250);
    }
    document.querySelector('.copy-toast')?.remove();
    const toast = document.createElement('div');
    toast.className = 'copy-toast';
    toast.setAttribute('role','status');
    toast.textContent = copied ? (ru ? 'Скопировано' : 'Copied') :
        (ru ? 'Не удалось скопировать' : 'Copy failed');
    document.body.append(toast);
    toast.style.left = Math.max(0, Math.min(innerWidth - toast.offsetWidth - 16, event.clientX || rect.left)) + 'px';
    toast.style.top = Math.max(12, (event.clientY || rect.top) - toast.offsetHeight) + 'px';
    setTimeout(() => toast.remove(), 900);
}
