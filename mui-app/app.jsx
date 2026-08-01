'use strict';

const Dolphin = require('dolphin-native');
const { Home } = require('./pages/Home');
const {About}= require('./pages/About');
const {Contact}= require('./pages/Contact')

const app = Dolphin.createApp({ name: 'mui-app', version: '1.0.0' });

app.screen('Home', Home());
app.screen("About",About())
app.screen("Contact",Contact())
app.entry('Home');

module.exports = app;
