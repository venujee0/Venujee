const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = { window: {} };
vm.runInNewContext(fs.readFileSync('src/database/content-schema.js', 'utf8'), context);
const schema = context.window.VENU_CONTENT_SCHEMA;

assert.ok(schema, 'schema should register on window');
const valid = schema.create({
  contentType: 'topic',
  classLevel: 11,
  subject: 'physics',
  chapterId: 'laws-of-motion',
  topicId: 'newtons-first-law',
  title: { en: 'Newton First Law', hi: 'न्यूटन का प्रथम नियम' },
  blocks: [{ text: 'An object remains at rest or in uniform motion unless acted upon by a net external force.' }]
});
assert.equal(valid.schemaVersion, 1);
assert.equal(valid.status, undefined, 'publishing state is assigned by the repository, not the browser form');
assert.equal(valid.blocks[0].type, 'text');

assert.throws(() => schema.create({
  contentType: 'unknown',
  classLevel: 10,
  subject: 'biology',
  chapterId: '',
  title: { en: '', hi: '' },
  blocks: []
}), /Invalid content type/);

assert.equal(schema.validate({ contentType: 'chapter', classLevel: 12, subject: 'chemistry', chapterId: 'atomic-structure', title: { en: 'Atomic Structure', hi: 'परमाणु संरचना' }, blocks: [] }).length, 0);
console.log('Dynamic content schema tests passed.');
