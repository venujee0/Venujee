(function (w) {
  'use strict';
  var repo = w.VENU_CONTENT_REPOSITORY;
  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function render(host) {
    if (!repo) { host.innerHTML = '<h2>Content CMS</h2><p>Content services are not loaded.</p>'; return; }
    host.innerHTML =
      '<section class="vj-cms"><h2>📚 Content CMS — Draft & Approval</h2>' +
      '<p>Content is saved as a draft first. It becomes student-visible only after an administrator approves and publishes it.</p>' +
      '<div class="vj-cms-grid">' +
      '<label>Content type<select id="vj-cms-type"><option value="chapter">Chapter</option><option value="topic">Topic / Notes</option><option value="question">Question</option><option value="mockTest">Mock Test</option></select></label>' +
      '<label>Class<select id="vj-cms-class"><option value="11">Class 11</option><option value="12">Class 12</option></select></label>' +
      '<label>Subject<select id="vj-cms-subject"><option value="physics">Physics</option><option value="chemistry">Chemistry</option><option value="mathematics">Mathematics</option><option value="general">General</option></select></label>' +
      '<label>Chapter ID<input id="vj-cms-chapter" maxlength="120" placeholder="e.g. laws-of-motion"></label>' +
      '<label>Topic ID (optional)<input id="vj-cms-topic-id" maxlength="120" placeholder="e.g. newtons-first-law"></label>' +
      '<label>Title (English)<input id="vj-cms-title-en" maxlength="160"></label>' +
      '<label>शीर्षक (हिंदी)<input id="vj-cms-title-hi" maxlength="160"></label></div>' +
      '<label class="vj-cms-body-label">Content / Notes<textarea id="vj-cms-body" rows="9" placeholder="Write content here. PDF extraction will be connected in a later phase."></textarea></label>' +
      '<div class="vj-cms-actions"><button type="button" id="vj-cms-preview">Preview</button><button type="button" id="vj-cms-submit">Submit for approval</button><span id="vj-cms-status" role="status"></span></div>' +
      '<pre id="vj-cms-preview-box" hidden></pre><hr><div class="vj-cms-queue-head"><h3>Pending approval</h3><button type="button" id="vj-cms-refresh">Refresh queue</button></div><div id="vj-cms-queue" aria-live="polite">Loading pending content…</div></section>';
    var $ = function (id) { return host.querySelector('#' + id); }, status = $('vj-cms-status');
    function formData() {
      return { contentType: $('vj-cms-type').value, classLevel: $('vj-cms-class').value, subject: $('vj-cms-subject').value,
        chapterId: $('vj-cms-chapter').value, topicId: $('vj-cms-topic-id').value,
        title: { en: $('vj-cms-title-en').value, hi: $('vj-cms-title-hi').value }, blocks: [{ text: $('vj-cms-body').value }] };
    }
    $('vj-cms-preview').onclick = function () { $('vj-cms-preview-box').textContent = JSON.stringify(formData(), null, 2); $('vj-cms-preview-box').hidden = false; };
    $('vj-cms-submit').onclick = function () {
      status.textContent = 'Saving draft…'; $('vj-cms-submit').disabled = true;
      repo.createDraft(formData()).then(function (id) { return repo.submitForReview(id).then(function () { return id; }); })
        .then(function (id) { status.textContent = 'Submitted for approval. Draft ID: ' + id; $('vj-cms-body').value = ''; return refreshQueue(); })
        .catch(function (error) { status.textContent = error.message || 'Could not save content.'; })
        .then(function () { $('vj-cms-submit').disabled = false; });
    };
    function refreshQueue() {
      $('vj-cms-queue').textContent = 'Loading pending content…';
      return repo.listPending().then(function (items) {
        if (!items.length) { $('vj-cms-queue').textContent = 'No content is waiting for approval.'; return; }
        $('vj-cms-queue').innerHTML = items.map(function (item) {
          return '<article class="vj-cms-queue-item" data-id="' + esc(item.id) + '"><div><strong>' + esc(item.title && item.title.en) +
            '</strong><small>' + esc(item.contentType) + ' · Class ' + esc(item.classLevel) + ' · ' + esc(item.subject) + ' · ' + esc(item.chapterId) +
            '</small><p>' + esc((item.blocks && item.blocks[0] && item.blocks[0].text || '').slice(0, 260)) + '</p></div>' +
            '<button type="button" data-publish="' + esc(item.id) + '">Approve & Publish</button></article>';
        }).join('');
        Array.prototype.forEach.call($('vj-cms-queue').querySelectorAll('[data-publish]'), function (button) {
          button.onclick = function () {
            button.disabled = true; button.textContent = 'Publishing…';
            repo.publishDraft(button.getAttribute('data-publish')).then(refreshQueue).catch(function (error) {
              button.disabled = false; button.textContent = 'Approve & Publish'; status.textContent = error.message || 'Publish failed.';
            });
          };
        });
      }).catch(function (error) { $('vj-cms-queue').textContent = error.message || 'Could not load approval queue.'; });
    }
    $('vj-cms-refresh').onclick = refreshQueue;
    refreshQueue();
  }
  w.VENU_CONTENT_CMS = { render: render };
})(window, document);
