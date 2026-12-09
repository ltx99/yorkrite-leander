// Shared navigation: opens/closes the phone menu on every page.
(() => {
    const button = document.getElementById('menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (!button || !menu) return;
    const setOpen = (open) => {
        menu.classList.toggle('hidden', !open);
        button.setAttribute('aria-expanded', String(open));
    };
    button.addEventListener('click', () => setOpen(menu.classList.contains('hidden')));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
})();

// Long past-officer lists: show the most recent 10, with a button for the rest.
document.querySelectorAll('table[data-show-recent]').forEach(table => {
    const keep = parseInt(table.dataset.showRecent, 10) || 10;
    const rows = [...table.tBodies[0].rows];
    if (rows.length <= keep) return;
    const extra = rows.slice(keep);
    extra.forEach(row => { row.hidden = true; });
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mt-4 w-full rounded-lg border-2 px-4 py-3 text-lg font-bold transition-colors ' + (table.dataset.buttonClass || '');
    const label = (open) => open ? 'Show fewer' : `Show all ${rows.length} years`;
    button.textContent = label(false);
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
        const open = button.getAttribute('aria-expanded') !== 'true';
        extra.forEach(row => { row.hidden = !open; });
        button.setAttribute('aria-expanded', String(open));
        button.textContent = label(open);
        if (!open) table.scrollIntoView({ block: 'start' });
    });
    (table.closest('.overflow-x-auto') || table).after(button);
});
