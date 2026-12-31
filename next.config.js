const {i18n} = require('./next-i18next.config.js');

module.exports = {
  webpack: (config, {buildId, dev, isServer, defaultLoaders, webpack})=>{
      config.optimization.minimize = false;
      config.module.rules.push({
          test: /\.svg$/,
          issuer: {test: /\.jsx?$/},
          use: ['@svgr/webpack'],
      });
      if (!isServer)
      {
        config.target = 'web';
        config.resolve.alias.hyperswarm = 'hyperswarm-web';
      }
      return config;
  },
  i18n,
  async headers(){
    return [
      {
        source: '/:all*(svg|jpg|png)',
        locale: false,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=9999999999, must-revalidate',
          }
        ],
      }, {
        source: '/api/israeltomorrow_save_email',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: 'https://israeltomorrow.co.il',
          }
        ],
      }, {
        source: '/api/israeltomorrow_log_visit',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: 'https://israeltomorrow.co.il',
          }
        ],
      },
    ];
  },
  async redirects(){
    return [{
      source: '/en/faq',
      destination: 'https://github.com/lif-zone/lif-kernel',
      statusCode: 302,
      locale: false,
    }, {
      source: '/he/faq',
      destination: 'https://github.com/lif-zone/lif-kernel',
      statusCode: 302,
      locale: false,
    }];
  },
};
