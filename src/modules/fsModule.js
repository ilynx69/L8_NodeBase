const fs = require('fs');
const path = require('path');

module.exports = {
    write: (file, data) => fs.writeFileSync(file, data),
    
    read: (file) => fs.readFileSync(file, 'utf-8'),

    update: (file, data) => fs.writeFileSync(file, data),

    clearFile: (file) => fs.writeFileSync(file, ''),

    cleanNoise: (file) => {
        const content = fs.readFileSync(file, 'utf-8');
        const cleaned = content.replace(/\d+/g, '').toLowerCase();
        fs.writeFileSync(file, cleaned);
    },

    copy: (src, dest) => fs.copyFileSync(src, dest),

    makeDir: (dir) => fs.mkdirSync(dir, { recursive: true }),

    removeDir: (dir) => fs.rmSync(dir, { recursive: true, force: true }),

    listAll: (dir, files = []) => {
        fs.readdirSync(dir).forEach(f => {
            const p = path.join(dir, f);
            if (p.includes('node_modules') || p.includes('.git')) return;
            fs.statSync(p).isDirectory() ? module.exports.listAll(p, files) : files.push(p);
        });
        return files;
    },

    clearProject: (dir) => {
        fs.readdirSync(dir).forEach(f => {
            const p = path.join(dir, f);
            if (f === 'node_modules' || f === '.git' || f === 'package.json' || f === '.env') return;
            fs.rmSync(p, { recursive: true, force: true });
        });
    }
};