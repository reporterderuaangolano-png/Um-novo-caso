const fs = require('node:fs');
const path = require('node:path');
module.exports = (extra, storage = {}) => {
  const html = fs.readFileSync(path.join(__dirname, '../src/index.html'), 'utf8');
  const scripts = html.split('<script>').slice(1).map(x => x.split('</script>')[0]).join(';\n');
  const app = { innerHTML: '', onclick: null, onchange: null, querySelectorAll: () => [], querySelector: () => null };
  const localStorage = { getItem: key => Object.prototype.hasOwnProperty.call(storage, key) ? JSON.stringify(storage[key]) : null, setItem() {}, removeItem() {} };
  return new Function('app', 'localStorage', 'window', scripts + ';\n' + extra)(app, localStorage, {});
};
