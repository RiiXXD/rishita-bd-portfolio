import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { ARTWORK, PROFILE, WORK, SKILLS, STORY, CHAPTERS } from '../src/config/portfolio.js';
import { MOTION } from '../src/config/motion.js';

test('Every clickable illustration resolves to a real public asset', () => {
  for (const key of ['computer', 'notebook', 'floppy', 'wires', 'letter']) {
    assert.ok(ARTWORK[key], 'Missing artwork configuration: ' + key);
    assert.ok(existsSync(resolve('public', ARTWORK[key])), 'Missing file: ' + ARTWORK[key]);
  }
});

test('All four chapters have valid names', () => {
  assert.deepEqual(CHAPTERS, ['About', 'Work', 'Toolkit', 'Contact']);
});

test('Project and skill data is valid for both page and interactive windows', () => {
  assert.ok(WORK.length > 0);
  for (const project of WORK) {
    assert.ok(project.title && project.subtitle && project.text && project.archiveText);
    assert.ok(project.tags.length && project.focus.length);
    assert.match(project.color, /^#[0-9a-f]{6}$/i);
  }
  assert.ok(SKILLS.length === 3, 'Skill network layout expects three categories.');
  SKILLS.forEach((skill) => assert.ok(skill.name && skill.group && skill.tags.length));
  assert.ok(STORY.length);
  STORY.forEach((page) => assert.ok(page.date && page.title && page.body));
});

test('Optional local portrait and resume files exist when configured', () => {
  for (const path of [PROFILE.portraitPath, PROFILE.resumePath]) {
    if (path && !/^https?:/.test(path)) assert.ok(existsSync(resolve('public', path)));
  }
  assert.ok(PROFILE.linkedinUrl.startsWith('https://'));
  assert.ok(PROFILE.profileDownload.endsWith('.txt'));
});

test('Motion settings are nonnegative finite values', () => {
  Object.values(MOTION).forEach((value) => assert.ok(Number.isFinite(value) && value >= 0));
});
