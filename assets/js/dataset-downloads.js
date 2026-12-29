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

    datasetSections.forEach((section) => {
        const name = section.querySelector('[data-dataset-title]').textContent.trim();
        const citationSource = section.querySelector('[data-dataset-citation]');
        const citationText = citationSource.textContent.trim();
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

        const copyButton = section.querySelector('[data-copy-citation]');
        if (!copyButton) return;

        const status = section.querySelector('[data-citation-status]');
        copyButton.hidden = false;
        copyButton.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(citationText);
                status.textContent = 'Citation copied.';
            } catch {
                const selection = window.getSelection();
                const range = document.createRange();
                range.selectNodeContents(citationSource);
                selection.removeAllRanges();
                selection.addRange(range);
                if (document.execCommand?.('copy')) {
                    selection.removeAllRanges();
                    status.textContent = 'Citation copied.';
                } else {
                    status.textContent = 'Citation selected for copying.';
                }
            }
        });
    });
})();
