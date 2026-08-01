'use strict';

const actions = require('./actions');
const { appStore } = require('./store/appStore');

module.exports = function registerServerHandlers(server) {
    // Dynamic Action Dispatcher for Device Button Actions
    server.on('deviceAction', ({ id, action, value }) => {
        console.log(`\n⚡ [Device Action] ${id} -> ${action}`);
        
        // ☀️/🌙 Theme Toggle Handler via NanoStore actions/appActions.js
        if (action === 'theme:toggle' || action === 'app.toggleTheme' || action === 'app:toggleTheme' || action === 'theme') {
            if (actions.app && typeof actions.app.toggleTheme === 'function') {
                actions.app.toggleTheme();
            }
            return;
        }

        if (action && action.includes('.')) {
            const [mod, method] = action.split('.');
            if (actions[mod] && typeof actions[mod][method] === 'function') {
                actions[mod][method](value);
                return;
            }
        }
    });

    // NanoStore Listener Log
    appStore.subscribe((state, key, value) => {
        console.log(`🐬 [NanoStore Update] Key: "${key}" =`, value);
    });
};
