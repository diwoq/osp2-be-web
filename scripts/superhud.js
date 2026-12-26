const ru = document.documentElement.lang === 'ru';
const local = pair => pair[ru ? 0 : 1];
const manual = document.querySelector('#manual');
const search = manual.querySelector('input');
const article = manual.querySelector('article');
const categories = manual.querySelector('.categories');
const language = document.querySelector('.lang-link');
const groups = [];

function add(parent, tag, value) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    parent.append(node);
    return node;
}

function format(parent, text) {
    let block, list;
    for (const line of text.split('\n')) {
        if (line.startsWith('```')) {
            if (block) {
                const code = block.textContent.trimEnd();
                const copy = add(block, 'button', ru ? 'Копировать' : 'Copy');
                copy.onclick = event => copyReference(event,copy,code);
                block = null;
            } else block = add(parent, 'pre');
        } else if (block) {
            block.append(line + '\n');
        } else if (line.trim()) {
            const bullet = line.trim().startsWith('- ');
            list = bullet ? list || add(parent,'ul') : null;
            const row = list ? add(list,'li') : add(parent,'p');
            line.trim().replace(/^- /,'').replaceAll('**','').split('`').forEach((part,i) => {
                if (i%2) add(row,'code',part);
                else row.append(part);
            });
        }
    }
}

for (const [id,title,entries] of hudData) {
    const link = add(categories,'a',local(title));
    link.href = '#' + id;
    link.onclick = event => {
        event.preventDefault();
        history.pushState(null,'',location.pathname + link.hash);
        restore();
    };
    const section = add(article,'section');
    section.id = id;
    add(section,'h2',local(title));
    const rows = entries.map(([name,body,extra],index) => {
        const node = add(section,'div');
        if (id === 'intro' && name) {
            node.id = 'syntax';
            add(node,'h2',local(name));
        } else if (name) {
            node.className = id === 'flags' ? 'entry' : 'entry command-block';
            const key = id === 'flags' && index === 1 ? 'available-flags' : name[0].split(' ')[0].replaceAll('#','N');
            node.id = document.getElementById(key) ? key + '-' + index : key;
            const heading = add(node,'h3');
            const [label,args] = local(name).split('  ');
            if (id === 'flags') {
                heading.textContent = label;
            } else {
                for (const part of label.split(/(\s*[-/]\s*)/)) {
                    if (/^\s*[-/]/.test(part)) {
                        heading.append(part);
                        continue;
                    }
                    const button = add(heading,'button',part);
                    button.className = 'command-name';
                    button.title = ru ? 'Копировать название' : 'Copy name';
                    button.onclick = event => copyReference(event,button,part);
                }
                node.onclick = event => {
                    if (event.target.closest('button') || window.getSelection().toString()) return;
                    const line = args ? label + ' ' + args : label;
                    copyReference(event,node,line + ' // ' + local(body).replaceAll('`',''));
                };
            }
            if (args) add(heading,'code',args);
        }
        format(add(node,'div'),local(body));
        if (extra) {
            const info = add(node,'div');
            info.className = 'usage';
            format(info,local(extra));
        }
        return {node, text:[...(name || title),...body,...(extra || [])].join(' ').toLowerCase()};
    });
    groups.push({link,section,rows});
}
function syncLanguage() {
    language.search = location.search;
    language.hash = location.hash;
}
function filter() {
    const q = search.value.trim().toLowerCase();
    const target = document.getElementById(location.hash.slice(1));
    const selected = groups.find(g => g.section.contains(target)) || groups[0];
    let count = 0;
    for (const group of groups) {
        const {section,rows,link} = group;
        let hits = 0;
        for (const {node,text} of rows) {
            node.hidden = !text.includes(q);
            if (!node.hidden) hits++;
        }
        section.hidden = q ? !hits : group !== selected;
        section.querySelector('h2').hidden = !q && section.id !== 'intro';
        if (!q && group === selected) link.setAttribute('aria-current','page');
        else link.removeAttribute('aria-current');
        count += hits;
    }
    article.querySelector('output').textContent = q ? (ru ? 'Найдено: ' : 'Results: ') + count : '';
    syncLanguage();
}
function restore() {
    search.value = new URLSearchParams(location.search).get('q') || '';
    filter();
    const target = document.getElementById(location.hash.slice(1));
    if (target?.classList.contains('entry') || target?.id === 'syntax') target.scrollIntoView();
    else document.body.scrollTop = 0;
}
search.oninput = () => {
    const query = search.value ? '?q='+encodeURIComponent(search.value) : '';
    history.replaceState(null,'',location.pathname + query + location.hash);
    filter();
};
document.querySelector('#clear-search').onclick = () => {
    search.value = '';
    search.oninput();
    search.focus();
};
window.addEventListener('popstate',restore);
window.addEventListener('load',restore);
restore();
