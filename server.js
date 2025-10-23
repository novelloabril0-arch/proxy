const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 3000;

// IP de tu ESP8266 en la red local
const ESP_IP = '192.168.1.149';
const ESP_PORT = 80;

app.use('/', createProxyMiddleware({
  target: `http://${ESP_IP}:${ESP_PORT}`,
  changeOrigin: true,
  pathRewrite: {
    '^/': '/',
  },
  logLevel: 'debug'
}));

app.listen(PORT, () => {
  console.log(`Proxy HTTP escuchando en puerto ${PORT}`);
});