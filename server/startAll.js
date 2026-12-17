// Chạy đồng thời:
// - ServerDB   (cổng 5000 cho Lab 7 & Lab 9)
// - ServerIO   (cổng 3000 cho Lab 8)
// - ServerBlog (cổng 4001 cho Lab 11)
const { spawn } = require('child_process');
const path = require('path');

const run = (label, file) => {
  const child = spawn(process.execPath, [path.join(__dirname, file)], {
    stdio: 'inherit',
  });
  child.on('exit', (code) => {
    console.log(`[${label}] exited with code ${code}`);
  });
  return child;
};

const children = [
  run('ServerDB', 'ServerDB.js'),
  run('ServerIO', 'ServerIO.js'),
  run('ServerBlog', 'ServerBlog.js'),
];

const shutdown = () => {
  children.forEach((c) => {
    if (!c.killed) c.kill();
  });
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
