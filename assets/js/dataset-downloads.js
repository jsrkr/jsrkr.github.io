(() => {
    'use strict';

    const datasetSections = document.querySelectorAll('[data-dataset-version]');
    if (!datasetSections.length || typeof HTMLDialogElement === 'undefined') return;

    const dialog = document.createElement('dialog');
    dialog.className = 'dataset-download-dialog';
    dialog.setAttribute('aria-labelledby', 'dataset-dialog-title');
    dialog.setAttribute('aria-describedby', 'dataset-dialog-version');
    dialog.innerHTML = `
        <form>
            <h2 id="dataset-dialog-title"></h2>
            <p id="dataset-dialog-version"></p>
            <p><strong>Suggested citation</strong><br><span data-dialog-citation></span></p>
            <p><a data-dialog-paper>Related Working Paper</a></p>
            <label><input type="checkbox" required autofocus>
                <span>I agree to cite this dataset and the associated research when using it in publications, working papers, or other research outputs.</span>
            </label>
            <p>Optional. <a data-dialog-email>Share how you plan to use the data by email</a>.</p>
            <div class="dataset-dialog-actions">
                <button type="button">Cancel</button>
                <button type="submit" disabled>Download</button>
            </div>
        </form>`;
    document.body.append(dialog);

    const form = dialog.querySelector('form');
    const title = dialog.querySelector('h2');
    const version = dialog.querySelector('#dataset-dialog-version');
    const citation = dialog.querySelector('[data-dialog-citation]');
    const paper = dialog.querySelector('[data-dialog-paper]');
    const email = dialog.querySelector('[data-dialog-email]');
    const acknowledgment = dialog.querySelector('input');
    const download = dialog.querySelector('[type="submit"]');
    let trigger;

    acknowledgment.addEventListener('change', () => {
        download.disabled = !acknowledgment.checked;
    });
    dialog.querySelector('[type="button"]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => trigger?.focus());
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!trigger || !acknowledgment.checked) return;

        const link = document.createElement('a');
        link.href = trigger.dataset.datasetDownload || trigger.href;
        link.download = '';
        document.body.append(link);
        link.click();
        link.remove();
        dialog.close();
    });

    const citeDialog = document.createElement('dialog');
    citeDialog.className = 'dataset-download-dialog';
    citeDialog.setAttribute('aria-labelledby', 'cite-dialog-title');
    citeDialog.innerHTML = `
        <h2 id="cite-dialog-title">Suggested citation</h2>
        <p data-cite-text></p>
        <p data-cite-status role="status"></p>
        <div class="dataset-dialog-actions">
            <button type="button" data-cite-close>Close</button>
            <button type="button" data-cite-copy autofocus>Copy citation</button>
        </div>`;
    document.body.append(citeDialog);

    const citeText = citeDialog.querySelector('[data-cite-text]');
    const citeStatus = citeDialog.querySelector('[data-cite-status]');
    citeDialog.querySelector('[data-cite-close]').addEventListener('click', () => citeDialog.close());
    citeDialog.querySelector('[data-cite-copy]').addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(citeText.textContent);
            citeStatus.textContent = 'Citation copied.';
        } catch {
            const selection = window.getSelection();
            selection.selectAllChildren(citeText);
            if (document.execCommand?.('copy')) {
                selection.removeAllRanges();
                citeStatus.textContent = 'Citation copied.';
            } else {
                citeStatus.textContent = 'Citation selected for copying.';
            }
        }
    });

    datasetSections.forEach((section) => {
        const name = section.querySelector('[data-dataset-title]').textContent.trim();
        const citationText = section.querySelector('[data-dataset-citation]').textContent.trim();
        const paperUrl = section.querySelector('[data-dataset-paper]').href;

        section.querySelectorAll('[data-dataset-download]').forEach((button) => {
            button.hidden = false;
            button.setAttribute('aria-haspopup', 'dialog');
            button.addEventListener('click', (event) => {
                event.preventDefault();
                trigger = button;
                title.textContent = name;
                version.textContent = section.dataset.datasetVersion;
                citation.textContent = citationText;
                paper.href = paperUrl;
                email.href = `mailto:js8622a@american.edu?subject=${encodeURIComponent(`${name} research use`)}`;
                form.reset();
                download.disabled = true;
                dialog.showModal();
            });
        });

        const citeButton = section.querySelector('[data-cite]');
        if (!citeButton) return;

        citeButton.hidden = false;
        citeButton.setAttribute('aria-haspopup', 'dialog');
        citeButton.addEventListener('click', () => {
            citeText.textContent = citationText;
            citeStatus.textContent = '';
            citeDialog.showModal();
        });
    });
})();
