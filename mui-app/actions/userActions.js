'use strict';

const { appStore } = require('../store/appStore');

/**
 * ⚡ UserActions — Pure Background Action Handlers (Zero UI Dependency)
 */
const userActions = {
    incrementCounter: () => {
        const current = appStore.get('counter') || 0;
        const updated = current + 1;
        appStore.set('counter', updated);
        console.log('⚡ [NanoStore Action] Counter incremented to:', updated);
        return updated;
    },

    decrementCounter: () => {
        const current = appStore.get('counter') || 0;
        const updated = Math.max(0, current - 1);
        appStore.set('counter', updated);
        console.log('⚡ [NanoStore Action] Counter decremented to:', updated);
        return updated;
    },

    login: (userData) => {
        appStore.setMany({
            isLoggedIn: true,
            userProfile: userData,
            lastSyncTime: Date.now()
        });
        console.log('⚡ [Background Action] User logged in:', userData);
    },

    logout: () => {
        appStore.setMany({
            isLoggedIn: false,
            userProfile: null,
            lastSyncTime: Date.now()
        });
        console.log('⚡ [Background Action] User logged out');
    }
};

module.exports = userActions;
