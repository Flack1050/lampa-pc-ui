(function () {
    'use strict';

    var PLUGIN_NAME = 'lampa_pc_ui';
    var STYLE_ID = 'lampa-pc-ui-style';
    var STARTED_FLAG = 'lampa_pc_ui_started';

    var CSS = `
/* =========================================================
   LAMPA PC UI
   ========================================================= */

html.pc-ui-enabled {
    --pc-sidebar-width: 220px;
    --pc-content-max: 1800px;
    --pc-gap: 16px;
}

html.pc-ui-enabled body {
    overflow-x: hidden;
}

/* =========================================================
   CONTENT
   ========================================================= */

html.pc-ui-enabled .body {
    padding-left: var(--pc-sidebar-width);
}

html.pc-ui-enabled .main {
    max-width: var(--pc-content-max);
    margin-left: auto;
    margin-right: auto;
}

/* =========================================================
   CARDS
   ========================================================= */

html.pc-ui-enabled .cards {
    display: grid !important;

    grid-template-columns:
        repeat(auto-fill, minmax(170px, 1fr)) !important;

    gap: var(--pc-gap) !important;

    padding: 20px !important;
}

html.pc-ui-enabled .card {
    width: auto !important;
    min-width: 0 !important;
}

html.pc-ui-enabled .card--collection {
    width: auto !important;
}

/* Poster */

html.pc-ui-enabled .card__view {
    border-radius: 8px;
    overflow: hidden;
}

html.pc-ui-enabled .card__img {
    transition:
        transform .18s ease,
        filter .18s ease;
}

/* Mouse hover */

html.pc-ui-enabled .card:hover {
    z-index: 10;
}

html.pc-ui-enabled .card:hover .card__img {
    transform: scale(1.035);
    filter: brightness(1.08);
}

/* =========================================================
   HEADER
   ========================================================= */

html.pc-ui-enabled .head {
    padding-left: var(--pc-sidebar-width);
}

html.pc-ui-enabled .head__title {
    font-size: 22px;
}

/* =========================================================
   MENU
   ========================================================= */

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

/* =========================================================
   FILTER
   ========================================================= */

html.pc-ui-enabled .filter {
    max-width: var(--pc-content-max);
    margin-left: auto;
    margin-right: auto;
}

/* =========================================================
   MOVIE PAGE
   ========================================================= */

html.pc-ui-enabled .full {
    max-width: 1500px;
    margin-left: auto;
    margin-right: auto;
}

html.pc-ui-enabled .full-start {
    border-radius: 10px;
}

html.pc-ui-enabled .full-start__poster {
    border-radius: 10px;
    overflow: hidden;
}

/* =========================================================
   BUTTONS
   ========================================================= */

html.pc-ui-enabled .button {
    border-radius: 7px;
}

/* =========================================================
   SCROLLBAR
   ========================================================= */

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

/* =========================================================
   LARGE SCREENS
   ========================================================= */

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

/* =========================================================
   LAPTOP
   ========================================================= */

@media (max-width: 1100px) {

    html.pc-ui-enabled {
        --pc-sidebar-width: 190px;
    }

    html.pc-ui-enabled .cards {
        grid-template-columns:
            repeat(auto-fill, minmax(150px, 1fr)) !important;
    }
}

/* =========================================================
   SMALL WINDOW
   ========================================================= */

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
        style.type = 'text/css';
        style.textContent = CSS;

        document.head.appendChild(style);
    }

    function enable() {

        addStyle();

        document.documentElement.classList.add(
            'pc-ui-enabled'
        );

        try {
            if (
                Lampa.Storage &&
                Lampa.Storage.set
            ) {
                Lampa.Storage.set(
                    PLUGIN_NAME + '_enabled',
                    true
                );
            }
        } catch (e) {
            console.warn(
                '[Lampa PC UI] Storage error',
                e
            );
        }

        console.log(
            '[Lampa PC UI] enabled'
        );
    }

    function disable() {

        document.documentElement.classList.remove(
            'pc-ui-enabled'
        );

        var style =
            document.getElementById(STYLE_ID);

        if (style) {
            style.remove();
        }

        try {
            if (
                Lampa.Storage &&
                Lampa.Storage.set
            ) {
                Lampa.Storage.set(
                    PLUGIN_NAME + '_enabled',
                    false
                );
            }
        } catch (e) {}
    }

    function registerManifest() {

        var manifest = {
            type: 'interface',
            version: '1.0.1',
            name: 'Lampa PC UI',
            description: 'Desktop interface for Lampa',
            component: PLUGIN_NAME
        };

        try {

            if (!Lampa.Manifest) {
                Lampa.Manifest = {};
            }

            /*
             * Новая Lampa:
             * Manifest.plugins — массив
             */

            if (
                Lampa.Manifest.plugins &&
                Array.isArray(Lampa.Manifest.plugins)
            ) {

                var exists =
                    Lampa.Manifest.plugins.some(
                        function (plugin) {
                            return plugin &&
                                plugin.component ===
                                PLUGIN_NAME;
                        }
                    );

                if (!exists) {
                    Lampa.Manifest.plugins.push(
                        manifest
                    );
                }

                return;
            }

            /*
             * Старые версии:
             * Manifest.plugins — объект
             */

            if (
                Lampa.Manifest.plugins &&
                typeof Lampa.Manifest.plugins ===
                    'object'
            ) {

                Lampa.Manifest.plugins[
                    PLUGIN_NAME
                ] = manifest;

                return;
            }

            /*
             * Если plugins отсутствует.
             */

            Lampa.Manifest.plugins = manifest;

        } catch (e) {

            console.warn(
                '[Lampa PC UI] Manifest error',
                e
            );
        }
    }

    function startPlugin() {

        if (window[STARTED_FLAG]) {
            return;
        }

        if (
            typeof window.Lampa ===
            'undefined'
        ) {
            return;
        }

        window[STARTED_FLAG] = true;

        registerManifest();

        addStyle();

        var enabled = true;

        try {

            if (
                Lampa.Storage &&
                Lampa.Storage.get
            ) {

                var saved =
                    Lampa.Storage.get(
                        PLUGIN_NAME + '_enabled',
                        true
                    );

                enabled = saved !== false;
            }

        } catch (e) {}

        if (enabled) {
            enable();
        }

        window.LampaPCUI = {
            enable: enable,
            disable: disable,
            version: '1.0.1'
        };

        console.log(
            '[Lampa PC UI] plugin started'
        );
    }

    function bootstrap() {

        if (
            typeof window.Lampa !==
            'undefined'
        ) {
            startPlugin();
            return;
        }

        setTimeout(
            bootstrap,
            100
        );
    }

    bootstrap();

})();
