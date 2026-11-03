import { init } from '../core/app.js';
import { mountAscii } from '../core/ascii.js';

init('404');
mountAscii(document.getElementById('ascii'), { mode: 'hero' });
