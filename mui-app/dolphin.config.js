// 📁 config.js — पूर्ण Native CSS Only

'use strict';

module.exports = {
    app:      'mui-app',
    package:  'com.muiapp.app',
    version:  '1.4.6',
    
    // ✅ Platform: NATIVE
    platform: 'NATIVE',
    
    // ✅ UB Engine ON (Native CSS को लागि)
    disableUB: false,
    ubEngine: true,
    
    entry:    'Home',
    icon:     'assets/icon.png',
    icons:    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
    
    // ✅ NO CDNs — Native CSS Only
    cdns: [],
    
    // ✅ NO External Styles — Native CSS Only
    styles: [],
    
    // ✅ NO External Scripts
    scripts: [],
    
    splash:   'assets/splash.png',
    dev: {
        host:     '0.0.0.0',
        port:     7788,
        httpPort: 7787,
    }
};