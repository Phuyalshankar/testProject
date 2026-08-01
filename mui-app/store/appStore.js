'use strict';

const { createNanoStore, atom } = require('dolphin-native');

// 1. Core NanoStore Instance
const appStore = createNanoStore({
    email:"shankar",
    password:"",
    counter: 0,
    theme: 'light',
    userStatus: 'Guest User',
    notification: 'Welcome to mui-app NanoStore!',
    isLoggedIn: false
});

// 2. Atom Instance for Independent State
const activeTabAtom = atom('HomeTab');

module.exports = {
    appStore,
    activeTabAtom
};
