'use strict';

const { appStore, activeTabAtom } = require('../store/appStore');

const appActions = {
    // 1. Single Key Set
    increment: () => {
        const c = appStore.get('counter') || 0;
        appStore.set('counter', c + 1);
    },

    decrement: () => {
        const c = appStore.get('counter') || 0;
        appStore.set('counter', Math.max(0, c - 1));
    },

    // 2. Multi Key setMany()
    toggleLogin: () => {
        const logged = appStore.get('isLoggedIn');
        if (!logged) {
            appStore.setMany({
                isLoggedIn: true,
                userStatus: 'VIP Member 🌟'
            });
        } else {
            appStore.setMany({
                isLoggedIn: false,
                userStatus: 'Guest User'
            });
        }
    },

    // 3. Functional Update update()
    toggleTheme: () => {
        appStore.update(s => ({
            ...s,
            theme: s.theme === 'light' ? 'dark' : 'light'
        }));
    },

    // 4. Temporary State setTemp() - Toast auto expires
    showToast: () => {
        appStore.setTemp('notification', '⚡ Temporary Toast (expires in 3s)', 3000);
    },

    // 5. Reset All State reset()
    resetAll: () => {
        appStore.reset();
        activeTabAtom.set('HomeTab');
    },

    // 6. Atom Update
    switchTab: (tabName) => {
        activeTabAtom.set(tabName || 'ProfileTab');
    }
};

module.exports = appActions;
