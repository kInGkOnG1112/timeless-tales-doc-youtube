import {Config} from '@remotion/cli/config';
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setConcurrency(null);
// 3D stories (React Three Fiber) need a real WebGL context in headless Chrome.
Config.setChromiumOpenGlRenderer('angle');
