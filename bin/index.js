#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILLS_BASE_DIR = path.resolve(__dirname, '../skills');

const args = process.argv.slice(2);
const isGlobal = args.includes('--global') || args.includes('-g');
const isAll = args.includes('--all') || args.includes('all');
const isList = args.includes('--list') || args.includes('-l');
const isJson = args.includes('--json');
const help = args.includes('--help') || args.includes('-h');

const availableCategories = fs.readdirSync(SKILLS_BASE_DIR, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name);

const skillIndex = new Map();
for (const cat of availableCategories) {
  const catDir = path.join(SKILLS_BASE_DIR, cat);
  const skillDirs = fs.readdirSync(catDir, { withFileTypes: true }).filter(d => d.isDirectory());
  for (const skill of skillDirs) {
    skillIndex.set(skill.name.toLowerCase(), {
      name: skill.name,
      category: cat,
      srcPath: path.join(catDir, skill.name),
    });
  }
}

if (isList) {
  const list = Array.from(skillIndex.values()).map(({ name, category, srcPath }) => ({
    name,
    category,
    path: srcPath,
  }));
  if (isJson) {
    console.log(JSON.stringify({ count: list.length, skills: list }, null, 2));
  } else {
    console.log(`\nSkills disponibles (${list.length}):`);
    list.forEach(s => console.log(`  - ${s.name} (${s.category})`));
    console.log('');
  }
  process.exit(0);
}

if (help) {
  console.log('\n--- Mis Skills Installer (CLI Multi-Skill) ---\n');
  console.log('Instala skills individuales o por categoria para Antigravity / Gemini CLI / Claude Code.\n');
  console.log('Uso:');
  console.log('  npx github:jdecore/mis-skills [skill|categoria|--all] [--global]');
  console.log('  npx github:jdecore/mis-skills --list [--json]\n');
  console.log('Categorias disponibles:');
  availableCategories.forEach(c => console.log('  - ' + c));
  console.log('\nSkills individuales disponibles:');
  for (const info of skillIndex.values()) {
    console.log(`  - ${info.name} (${info.category})`);
  }
  console.log('\nEjemplos:');
  console.log('  npx github:jdecore/mis-skills anti-slop-real       (instala solo anti-slop-real, sin conflictos)');
  console.log('  npx github:jdecore/mis-skills testing              (instala toda la categoria testing)');
  console.log('  npx github:jdecore/mis-skills --all                (instala todas)');
  console.log('  npx github:jdecore/mis-skills anti-slop-real -g    (instala globalmente)\n');
  process.exit(0);
}

const targetBaseDir = isGlobal
  ? path.join(os.homedir(), '.gemini', 'config', 'skills')
  : path.join(process.cwd(), '.agents', 'skills');

const cleanArgs = args.filter(a => !a.startsWith('-'));
let skillsToInstall = [];

if (isAll || cleanArgs.length === 0 || cleanArgs.includes('all')) {
  skillsToInstall = Array.from(skillIndex.values());
} else {
  for (const rawTarget of cleanArgs) {
    const target = rawTarget.toLowerCase();
    if (skillIndex.has(target)) {
      skillsToInstall.push(skillIndex.get(target));
    } else if (availableCategories.includes(target)) {
      for (const info of skillIndex.values()) {
        if (info.category === target) skillsToInstall.push(info);
      }
    } else {
      console.error('\n[X] Skill o categoria no encontrada: ' + rawTarget);
      console.log('Categorias: ' + availableCategories.join(', '));
      console.log('Skills: ' + Array.from(skillIndex.keys()).join(', '));
      process.exit(1);
    }
  }
}

// Deduplicate by skill name
const uniqueSkills = Array.from(new Map(skillsToInstall.map(s => [s.name, s])).values());

console.log('\n[+] Instalando ' + uniqueSkills.length + ' skill(s)...');
console.log('[-] Destino: ' + targetBaseDir + '\n');

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirRecursive(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

try {
  for (const skill of uniqueSkills) {
    const destSkillPath = path.join(targetBaseDir, skill.name);
    copyDirRecursive(skill.srcPath, destSkillPath);
    console.log('  OK Instalada: ' + skill.name + ' (' + skill.category + ')');
  }
  console.log('\n[V] Exito: ' + uniqueSkills.length + ' skill(s) instaladas correctamente.\n');
} catch (err) {
  console.error('[X] Error durante la instalacion:', err);
  process.exit(1);
}
