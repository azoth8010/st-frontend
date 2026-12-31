// ============================================================
// 赛博武侠 · st-frontend 打包入口
// ============================================================

import { 挂载 } from './shell.js';

export { 挂载 };
export * from './adapter.js';
export * from './map-config.js';
export * from './dice.js';
export * from './backup.js';
export * from './terminal/catalog.js';
export * from './terminal/store.js';
export * from './terminal/ai-client.js';
export * from './terminal/apps-social.js';
export * from './terminal/app-shop.js';
export * from './terminal/app-root.js';
export { 挂载江湖终端 } from './terminal/window.js';

挂载();
