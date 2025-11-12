// categories.js
document.addEventListener('DOMContentLoaded', () => {
    const boxes       = document.querySelectorAll('.catebox');
    const container   = document.querySelector('.dependency');
    const ACTIVE_ID   = 'active';          // for the original id="active"
    const ACTIVE_CLS  = 'active';          // optional class version (recommended)

    // -------------------------------------------------
    // 1. Helper – remove active state from every box
    // -------------------------------------------------
    const deactivateAll = () => {
        boxes.forEach(b => {
            b.removeAttribute('id');          // remove id="active"
            b.classList.remove(ACTIVE_CLS);   // remove .active (if you use it)
        });
    };

    // -------------------------------------------------
    // 2. Load the HTML fragment
    // -------------------------------------------------
    const loadContent = (box) => {
        const file     = box.dataset.file;
        const selector = box.dataset.selector || '.dependency';
        const display  = box.dataset.display || 'block';

        if (!file) {
            container.innerHTML = '<p style="color:#a00;">No file defined.</p>';
            return;
        }

        container.innerHTML = '<p style="text-align:center;">Loading…</p>';

        fetch(file)
            .then(r => {
                if (!r.ok) throw new Error(`${r.status} – ${file}`);
                return r.text();
            })
            .then(html => {
                const doc    = new DOMParser().parseFromString(html, 'text/html');
                const target = doc.querySelector(selector);

                if (!target) throw new Error(`Selector "${selector}" not found in ${file}`);

                const clone = target.cloneNode(true);
                clone.style.display = display;

                container.innerHTML = '';
                container.appendChild(clone);
            })
            .catch(err => {
                console.error(err);
                container.innerHTML = `<p style="color:red;">${err.message}</p>`;
            });
    };

    // -------------------------------------------------
    // 3. Click – always reload, always switch colour
    // -------------------------------------------------
    boxes.forEach(box => {
        box.addEventListener('click', () => {
            deactivateAll();                 // clear previous
            box.id = ACTIVE_ID;              // <-- this makes #active work
            box.classList.add(ACTIVE_CLS);   // <-- this makes .active work

            loadContent(box);                // ALWAYS load (even same box)
        });
    });

    // -------------------------------------------------
    // 4. Initial load (first box that already has id="active")
    // -------------------------------------------------
    const initial = document.querySelector(`#${ACTIVE_ID}`) || boxes[0];
    if (initial) {
        initial.id = ACTIVE_ID;
        initial.classList.add(ACTIVE_CLS);
        loadContent(initial);
    }
});