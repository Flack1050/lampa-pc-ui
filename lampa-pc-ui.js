(function () {
    'use strict';

    var PLUGIN_NAME = 'lampa_pc_ui';
    var STYLE_ID = 'lampa-pc-ui-style';

    var CSS = `
/* =========================================================
   LAMPA PC UI
   Desktop interface
   ========================================================= */

html.pc-ui-enabled {
    --pc-sidebar-width: 220px;
    --pc-content-max: 1800px;
    --pc-gap: 16px;
}

html.pc-ui-enabled body {
    overflow-x: hidden;
}

/* ---------------------------------------------------------
   Основной контент
   --------------------------------------------------------- */

html.pc-ui-enabled .body {
    padding-left: var(--pc-sidebar-width);
}

html.pc-ui-enabled .main {
    max-width: var(--pc-content-max);
    margin: 0 auto;
}

/* ---------------------------------------------------------
   Карточки
   --------------------------------------------------------- */

html.pc-ui-enabled .card {
    width: auto !important;
}

html.pc-ui-enabled .cards {
    display: grid !important;
    grid-template-columns: repeat(
        auto-fill,
        minmax(170px, 1fr)
    ) !important;

    gap: var(--pc-gap) !important;
    padding: 20px !important;
}

html.pc-ui-enabled .card--collection {
    width: auto !important;
}

/* Постеры */

html.pc-ui-enabled .card__view {
    border-radius: 8px;
    overflow: hidden;
}

html.pc-ui-enabled .card__img {
    transition:
        transform .18s ease,
        filter .18s ease;
}

/* Hover */

html.pc-ui-enabled .card:hover .card__img {
    transform: scale(1.035);
    filter: brightness(1.08);
}

html.pc-ui-enabled .card:hover {
    z-index: 5;
}

/* ---------------------------------------------------------
   Верхняя панель
   --------------------------------------------------------- */

html.pc-ui-enabled .head {
    padding-left: var(--pc-sidebar-width);
}

html.pc-ui-enabled .head__title {
    font-size: 22px;
}

/* ---------------------------------------------------------
   Меню
   --------------------------------------------------------- */

html.pc-ui-enabled .menu {
    width: var(--pc-sidebar-width) !important;
}

html.pc-ui-enabled .menu__list {
    padding-top: 20px;
}

html.pc-ui-enabled .menu__item {
    border-radius: 8px;
    margin: 3px 10px;
    transition:
        background .15s ease,
        transform .15s ease;
}

html.pc-ui-enabled .menu__item:hover {
    transform: translateX(3px);
}

/* ---------------------------------------------------------
   Фильтры
   --------------------------------------------------------- */

html.pc-ui-enabled .filter {
    max-width: var(--pc-content-max);
    margin: 0 auto;
}

/* ---------------------------------------------------------
   Страница фильма
   --------------------------------------------------------- */

html.pc-ui-enabled .full {
    max-width: 1500px;
    margin: 0 auto;
}

html.pc-ui-enabled .full-start {
    border-radius: 10px;
}

html.pc-ui-enabled .full-start__poster {
    border-radius: 10px;
    overflow: hidden;
}

/* ---------------------------------------------------------
   Кнопки
   --------------------------------------------------------- */

html.pc-ui-enabled .button {
    border-radius: 7px;
}

/* ---------------------------------------------------------
   Скроллбар
   --------------------------------------------------------- */

html.pc-ui-enabled ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
}

html.pc-ui-enabled ::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: rgba(255,255,255,.22);
}

html.pc-ui-enabled ::-webkit-scrollbar-track {
    background: transparent;
}

/* ---------------------------------------------------------
   Разные разрешения
   --------------------------------------------------------- */

@media (min-width: 1800px) {

    html.pc-ui-enabled .cards {
        grid-template-columns:
            repeat(auto-fill, minmax(185px, 1fr)) !important;
    }
}

@media (min-width: 2400px) {

    html.pc-ui-enabled .cards {
        grid-template-columns:
            repeat(auto-fill, minmax(200px, 1fr)) !important;
    }
}

/* ---------------------------------------------------------
   Ноутбуки
   --------------------------------------------------------- */

@media (max-width: 1100px) {

    html.pc-ui-enabled {
        --pc-sidebar-width: 190px;
    }

    html.pc-ui-enabled .cards {
        grid-template-columns:
            repeat(auto-fill, minmax(150px, 1fr)) !important;
    }
}

/* ---------------------------------------------------------
   Маленькие окна / планшеты
   --------------------------------------------------------- */

@media (max-width: 750px) {

    html.pc-ui-enabled .body {
        padding-left: 0;
    }

    html.pc-ui-enabled .head {
        padding-left: 0;
    }

    html.pc-ui-enabled .menu {
        width: 100% !important;
    }

    html.pc-ui-enabled .cards {
        grid-template-columns:
            repeat(auto-fill, minmax(130px, 1fr)) !important;

        padding: 10px !important;
        gap: 10px !important;
    }
}
`;

    function addStyle() {
        if (document.getElementById(STYLE_ID)) {
            return;
        }

        var style = document.createElement('style');

        style.id = STYLE_ID;
        style.textContent = CSS;

        document.head.appendChild(style);
    }

    function enable() {
        addStyle();

        document.documentElement.classList.add(
            'pc-ui-enabled'
        );

        try {
            Lampa.Storage.set(
                PLUGIN_NAME + '_enabled',
                true
            );
        } catch (e) {}
    }

    function disable() {
        document.documentElement.classList.remove(
            'pc-ui-enabled'
        );

        var style = document.getElementById(STYLE_ID);

        if (style) {
            style.remove();
        }

        try {
            Lampa.Storage.set(
                PLUGIN_NAME + '_enabled',
                false
            );
        } catch (e) {}
    }

    function startPlugin() {

        addStyle();

        var enabled = true;

        try {
            var saved = Lampa.Storage.get(
                PLUGIN_NAME + '_enabled',
                true
            );

            enabled = saved !== false;
        } catch (e) {}

        if (enabled) {
            enable();
        }

        /*
         * Следим за динамической перерисовкой Lampa.
         * Сам класс висит на html, поэтому обычная
         * перерисовка страниц его не снимает.
         */

        Lampa.Listener.follow(
            'app',
            function (event) {

                if (event.type === 'ready') {
                    if (enabled) {
                        enable();
                    }
                }
            }
        );

        /*
         * Добавляем информацию о плагине
         */

        Lampa.Manifest.plugins = Lampa.Manifest.plugins || {};

        Lampa.Manifest.plugins[PLUGIN_NAME] = {
            type: 'interface',
            version: '1.0.0',
            name: 'Lampa PC UI',
            description: 'Desktop interface for Lampa',
            component: 'pc_ui'
        };

        window.LampaPCUI = {
            enable: enable,
            disable: disable,
            version: '1.0.0'
        };

        console.log(
            '[Lampa PC UI] enabled'
        );
    }

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow(
            'app',
            function (event) {
                if (event.type === 'ready') {
                    startPlugin();
                }
            }
        );
    }

})();
