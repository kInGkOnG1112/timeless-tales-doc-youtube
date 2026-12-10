// Usage: npm run stories
import {listStories} from './lib.mjs';
console.log(listStories().join('\n') || '(no stories yet)');
