panel.setAttribute('aria-label', 'Настройки аналитики');

        panel.innerHTML = `
            <p>На сайте используется Яндекс Метрика
            для анализа посещаемости. Вы можете разрешить
            или отклонить использование аналитических cookies.</p>
            <a href="/privacy.html">
                Политика конфиденциальности
            </a>
            <div class="dd-buttons">
                <button type="button" id="dd-accept">
                    Разрешить
                </button>
                <button type="button" id="dd-reject">
                    Отклонить
                </button>
            </div>
        `;

        document.body.appendChild(panel);

        document.getElementById('dd-accept').onclick = () => {
            saveChoice('yes');
            panel.hidden = true;
            startMetrika();
        };

        document.getElementById('dd-reject').onclick = () => {
            saveChoice('no');
            panel.hidden = true;
            clearAnalytics();
            if (started) location.reload();
        };

        const settings = document.createElement('div');
        settings.id = 'dd-cookie-settings';
        settings.innerHTML =
            '<button type="button">Настройки cookies</button>';

        document.body.appendChild(settings);

        settings.querySelector('button').onclick = () => {
            panel.hidden = false;
        };

        const choice = getChoice();

        if (choice === 'yes') {
            startMetrika();
        } else {
            clearAnalytics();
            if (choice !== 'no') panel.hidden = false;
        }

        window.addEventListener('storage', event => {
            if (event.key === KEY) location.reload();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();
