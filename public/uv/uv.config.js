//GAMELY CUSTOM REDUNDANT UV-CONFIG
//Credits: Gamely Team
let storedBare = null;
//You have permission to you our bare servers if you want to.
//All of our servers are published in the barelist file in this directory.
const defaultBareServer = 'https://gannon.portek.net.au/ca/';
let effectiveBare = defaultBareServer;

if (typeof localStorage !== 'undefined') {
  storedBare = localStorage.getItem('bare');
  if (storedBare) {
    effectiveBare = storedBare;
  } else {
    localStorage.setItem('bare', defaultBareServer);
    effectiveBare = defaultBareServer;
  }
}

self.__uv$config = {
  prefix: '/service/',
  bare: effectiveBare,
  encodeUrl: Ultraviolet.codec.xor.encode,
  decodeUrl: Ultraviolet.codec.xor.decode,
  handler: '/uv/uv.handler.js',
  bundle: '/uv/uv.bundle.js',
  config: '/uv/uv.config.js',
  sw: '/uv/uv.sw.js',
};

console.log('UV config loaded with bare server:', self.__uv$config.bare);