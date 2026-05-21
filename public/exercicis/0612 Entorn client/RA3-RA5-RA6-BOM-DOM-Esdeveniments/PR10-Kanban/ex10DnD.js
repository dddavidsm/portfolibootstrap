"use strict";
// --- Simple Kanban Drag & Drop ---
const data = [
    { name: 'Per fer', items: ['Eliminar tarjetes', 'Organitzar tarjetes'] },
    { name: 'En progrés', items: ['Afegir tarjetes'] },
    { name: 'Fet', items: ['Crear columnes', 'Creació projecte'] },
];
const board = document.getElementById('kanban-board');
function render() {
    board.innerHTML = '';
    data.forEach((col, c) => {
        const colDiv = document.createElement('div');
        colDiv.className = 'kanban-column';
        colDiv.innerHTML = `<div class="kanban-title">${col.name}</div>`;
        const list = document.createElement('div');
        list.className = 'kanban-list';
        col.items.forEach((item, i) => {
            const card = document.createElement('div');
            card.className = 'kanban-card';
            card.textContent = item;
            card.draggable = true;
            card.addEventListener('dragstart', e => {
                e.dataTransfer.setData('text', JSON.stringify({ c, i }));
                setTimeout(() => card.classList.add('dragging'), 0);
            });
            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
                removePH();
            });
            list.appendChild(card);
        });
        list.addEventListener('dragover', e => {
            e.preventDefault();
            const after = getAfter(list, e.clientY);
            showPH(list, after);
        });
        list.addEventListener('drop', e => {
            e.preventDefault();
            const { c: fc, i: fi } = JSON.parse(e.dataTransfer.getData('text'));
            let ti = Array.from(list.children).indexOf(document.querySelector('.kanban-placeholder'));
            if (ti === -1)
                ti = col.items.length;
            move(fc, fi, c, ti);
            removePH();
        });
        colDiv.appendChild(list);
        board.appendChild(colDiv);
    });
}
function move(fc, fi, tc, ti) {
    if (fc === tc && fi === ti)
        return;
    const [item] = data[fc].items.splice(fi, 1);
    data[tc].items.splice(ti, 0, item);
    render();
}
function getAfter(list, y) {
    return [...list.querySelectorAll('.kanban-card:not(.dragging)')].find(card => y < card.getBoundingClientRect().top + card.clientHeight / 2) || null;
}
function showPH(list, after) {
    removePH();
    const ph = document.createElement('div');
    ph.className = 'kanban-placeholder';
    if (after)
        list.insertBefore(ph, after);
    else
        list.appendChild(ph);
}
function removePH() {
    document.querySelectorAll('.kanban-placeholder').forEach(e => e.remove());
}
render();
