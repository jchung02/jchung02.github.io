(function () {
    'use strict';

    const measurementId = 'G-X0KH6PJX6M';
    const preferenceKey = 'analytics-preference';
    const preferences = document.getElementById('analytics-preferences');
    const allowButton = document.getElementById('analytics-allow');
    const declineButton = document.getElementById('analytics-decline');
    const status = document.getElementById('analytics-status');
    let choice = null;
    let analyticsLoaded = false;

    try {
        choice = localStorage.getItem(preferenceKey);
    } catch (error) {
        // The site also works in browsers that block local storage.
    }

    function loadAnalytics() {
        if (analyticsLoaded || location.hostname !== 'jchung02.github.io') {
            return;
        }

        analyticsLoaded = true;
        window['ga-disable-' + measurementId] = false;
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }

        gtag('js', new Date());
        gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        gtag('config', measurementId, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
        });

        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
        document.head.appendChild(script);
    }

    function renderPreference() {
        preferences.dataset.pending = String(choice !== 'granted' && choice !== 'denied');
        allowButton.hidden = choice === 'granted';
        declineButton.hidden = choice === 'denied';
        declineButton.textContent = choice === 'granted' ? 'Disable analytics' : 'Decline analytics';
        status.textContent = choice === 'granted' ? 'Analytics allowed.' : choice === 'denied' ? 'Analytics disabled.' : '';
    }

    function applyPreference(value) {
        choice = value;
        try {
            localStorage.setItem(preferenceKey, choice);
        } catch (error) {
            // The choice still applies to the current page.
        }

        if (choice === 'granted') {
            loadAnalytics();
        } else {
            window['ga-disable-' + measurementId] = true;
            for (const cookie of ['_ga', '_ga_' + measurementId.slice(2)]) {
                document.cookie = cookie + '=; Max-Age=0; Path=/';
                document.cookie = cookie + '=; Max-Age=0; Path=/; Domain=jchung02.github.io';
            }
            if (analyticsLoaded) {
                location.reload();
            }
        }
        renderPreference();
    }

    allowButton.addEventListener('click', function () { applyPreference('granted'); });
    declineButton.addEventListener('click', function () { applyPreference('denied'); });
    if (choice === 'granted') {
        loadAnalytics();
    }
    renderPreference();
}());
