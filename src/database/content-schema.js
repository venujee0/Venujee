(function (w) {
  'use strict';
  var TYPES = ['chapter', 'topic', 'question', 'mockTest'];
  var SUBJECTS = ['physics', 'chemistry', 'mathematics', 'general'];
  function cleanText(value, max) { return String(value == null ? '' : value).trim().slice(0, max || 20000); }
  function validate(input) {
    var errors = [];
    if (!input || TYPES.indexOf(input.contentType) < 0) errors.push('Invalid content type.');
    if ([11, 12].indexOf(Number(input && input.classLevel)) < 0) errors.push('Class must be 11 or 12.');
    if (SUBJECTS.indexOf(input && input.subject) < 0) errors.push('Invalid subject.');
    if (!cleanText(input && input.title && input.title.en, 160)) errors.push('English title is required.');
    if (!cleanText(input && input.title && input.title.hi, 160)) errors.push('Hindi title is required.');
    if (!cleanText(input && input.chapterId, 120)) errors.push('Chapter ID is required.');
    if (!Array.isArray(input && input.blocks)) errors.push('Content blocks must be an array.');
    if (Array.isArray(input && input.blocks) && input.blocks.length > 200) errors.push('A document can contain at most 200 content blocks.');
    return errors;
  }
  function create(input) {
    var data = {
      schemaVersion: 1, contentType: input.contentType, classLevel: Number(input.classLevel),
      subject: input.subject, chapterId: cleanText(input.chapterId, 120),
      topicId: cleanText(input.topicId, 120) || null,
      title: { en: cleanText(input.title && input.title.en, 160), hi: cleanText(input.title && input.title.hi, 160) },
      blocks: (input.blocks || []).map(function (block) { return { type: 'text', text: cleanText(block && block.text, 20000) }; }),
      assets: Array.isArray(input.assets) ? input.assets.slice(0, 50) : [],
      source: input.source || { kind: 'admin-editor' }
    };
    var errors = validate(data);
    if (errors.length) { var error = new Error(errors.join(' ')); error.validationErrors = errors; throw error; }
    return data;
  }
  w.VENU_CONTENT_SCHEMA = { version: 1, types: TYPES.slice(), subjects: SUBJECTS.slice(), validate: validate, create: create };
})(window);
