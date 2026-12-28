#!/usr/bin/env node
// Liga o site ao domínio do artista:  node dominio.js impactgroove.com.br
// Só rode depois que o domínio estiver registrado (ver "Domínio próprio" no LEIAME.md).
'use strict';
const fs = require('fs');
const path = require('path');

const dominio = String(process.argv[2] || '').trim().toLowerCase();
if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(dominio)) {
  console.error('Uso: node dominio.js impactgroove.com.br (sem https:// e sem barra)');
  process.exit(1);
}
const arq = path.join(__dirname, 'dados.json');
let s = fs.readFileSync(arq, 'utf8');
s = s.replace(/("base": )"[^"]*"/, `$1"https://${dominio}/"`).replace(/("indexar": )(true|false)/, '$1true');
fs.writeFileSync(arq, s);
fs.writeFileSync(path.join(__dirname, 'CNAME'), dominio + '\n');
require('./gerar.js');
console.log('ok CNAME', dominio);
