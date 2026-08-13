(function () {
    'use strict';

    var pc_ui_ready = false;
    var style_id = 'lampa-pc-ui-style';
    var badge_id = 'lampa-pc-ui-badge';

    var css = `
        /* ================================
           LAMPA PC UI
           ================================ */

        :root {
            --pc-sidebar: 220px;
            --pc-gap: 14px;
            --pc-card-width: 170px;
        }

        /* Весь интерфейс */
        html.pc-ui {
            --menu-width: var(--pc-sidebar);
        }

        html.pc-ui body {
            overflow-x: hidden !important;
        }

        /* ================================
           MENU
           ================================ */

        html.pc-ui .menu {
            width: var(--pc-sidebar) !important;
            max-width: var(--pc-sidebar) !important;
        }

        html.pc-ui .menu .menu__item {
            margin-left: 8px !important;
            margin-right: 8px !important;
            border-radius: 8px !important;
        }

        html.pc-ui .menu .menu__item:hover {
            transform: translateX(3px);
        }

        /* ================================
           HEADER
           ================================ */

        html.pc-ui .head {
            padding-left: var(--pc-sidebar) !important;
        }

        /* ================================
           CARDS
           ================================ */

        html.pc-ui .card {
            width: var(--pc-card-width) !important;
            min-width: var(--pc-card-width) !important;
            max-width: var(--pc-card-width) !important;
        }

        html.pc-ui .card__view {
            border-radius: 8px !important;
            overflow: hidden !important;
        }

        html.pc-ui .card__img {
            transition:
                transform .18s ease,
                filter .18s ease !important;
        }

        html.pc-ui .card:hover .card__img {
            transform: scale(1.04);
            filter: brightness(1.08);
        }

        /* ================================
           CARD CONTAINERS
           ================================ */

        html.pc-ui .items-line {
            margin-bottom: 22px !important;
        }

        html.pc-ui .items-line__body {
            gap: var(--pc-gap) !important;
        }

        html.pc-ui .items-line__body .card {
            margin-right: 0 !important;
        }

        /* ================================
           FULL PAGE
           ================================ */

        html.pc-ui .full {
            max-width: 1600px !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }

        html.pc-ui .full-start {
            border-radius: 10px !important;
        }

        html.pc-ui .full-start__poster {
            border-radius: 10px !important;
            overflow: hidden !important;
        }

        /* ================================
           BUTTONS
           ================================ */

        html.pc-ui .button {
            border-radius: 7px !important;
        }

        /* ================================
           SCROLLBAR
           ================================ */

        html.pc-ui ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }

        html.pc-ui ::-webkit-scrollbar-thumb {
            background: rgba(255,255,255,.25);
            border-radius: 10px;
        }

        html.pc-ui ::-webkit-scrollbar-track {
            background: transparent;
        }

        /* ================================
           1920+
           ================================ */

        @media (min-width: 1700px) {

            html.pc-ui {
                --pc-card-width: 180px;
                --pc-gap: 16px;
            }
        }

        /* ================================
           2560+
           ================================ */

        @media (min-width: 2300px) {

            html.pc-ui {
                --pc-card-width: 190px;
                --pc-sidebar: 240px;
            }
        }

        /* ================================
           LAPTOP
           ================================ */

        @media (max-width: 1200px) {

            html.pc-ui {
                --pc-card-width: 150px;
                --pc-sidebar: 200px;
            }
        }

        /* ================================
           SMALL WINDOW
           ================================ */

        @media (max-width: 800px) {

            html.pc-ui {
                --pc-card-width: 130px;
                --pc-sidebar: 180px;
            }
        }
    `;


    function addStyle() {

        if (document.getElementById(style_id)) {
            return;
        }

        var style = document.createElement('style');

        style.id = style_id;
        style.textContent = css;

        document.head.appendChild(style);
    }


    function addBadge() {

        if (document.getElementById(badge_id)) {
            return;
        }

        var badge = document.createElement('div');

        badge.id = badge_id;

        badge.textContent = 'LAMPA PC UI: ON';

        badge.style.position = 'fixed';
        badge.style.right = '15px';
        badge.style.bottom = '15px';
        badge.style.zIndex = '999999';
        badge.style.padding = '8px 12px';
        badge.style.borderRadius = '8px';
        badge.style.background = '#1b1b1b';
        badge.style.color = '#8cff7a';
        badge.style.fontSize = '12px';
        badge.style.fontFamily = 'Arial, sans-serif';
        badge.style.pointerEvents = 'none';
        badge.style.boxShadow = '0 3px 15px rgba(0,0,0,.35)';

        document.body.appendChild(badge);
    }


    function enable() {

        addStyle();

        document.documentElement.classList.add('pc-ui');

        addBadge();

        console.log('[Lampa PC UI] ENABLED');
    }


    function startPlugin() {

        if (pc_ui_ready) {
            return;
        }

        pc_ui_ready = true;

        enable();

        if (typeof Lampa !== 'undefined') {
            console.log('[Lampa PC UI] Lampa detected');
        }

        console.log('[Lampa PC UI] Plugin started');
    }


    /*
     * Это практически тот же bootstrap,
     * который используется официальными
     * плагинами Lampa.
     */

    if (window.appready) {

        startPlugin();

    } else if (
        typeof Lampa !== 'undefined' &&
        Lampa.Listener &&
        Lampa.Listener.follow
    ) {

        Lampa.Listener.follow(
            'app',
            function (event) {

                if (event.type === 'ready') {
                    startPlugin();
                }

            }
        );

        /* страховка */
        setTimeout(function () {

            if (window.appready) {
                startPlugin();
            }

        }, 1000);

    } else {

        /*
         * Если Listener ещё недоступен —
         * ждём несколько попыток.
         */

        var attempts = 0;

        var wait = setInterval(function () {

            attempts++;

            if (
                typeof Lampa !== 'undefined' &&
                Lampa.Listener &&
                Lampa.Listener.follow
            ) {

                clearInterval(wait);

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

            }

            if (attempts > 50) {
                clearInterval(wait);

                /*
                 * Даже если Lampa API не найден,
                 * пробуем применить чистый CSS.
                 */

                startPlugin();
            }

        }, 200);

    }

})();
