'use strict';
require('../html/index.html');
require('../css/style.css');
var req = require.context('../assets', true);
req.keys().forEach(req);
var Elm = require('../elm/Main.elm');
var app = Elm.Main.fullscreen();
