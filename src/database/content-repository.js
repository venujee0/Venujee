(function (w) {
  'use strict';
  var fb = w.VENU_FIREBASE;
  var schema = w.VENU_CONTENT_SCHEMA;
  function ready() {
    if (!fb || !fb.ready || !fb.db || !fb.auth || !w.firebase || !schema) throw new Error('VenuJEE content services are not ready.');
    var user = fb.auth.currentUser;
    if (!user || user.isAnonymous) throw new Error('Admin sign-in is required.');
    return user;
  }
  function stamp() { return w.firebase.firestore.FieldValue.serverTimestamp(); }
  function createDraft(input) {
    var user = ready(), payload = schema.create(input), ref = fb.db.collection('contentDrafts').doc();
    payload.status = 'draft'; payload.createdBy = user.uid; payload.createdAt = stamp(); payload.updatedAt = stamp(); payload.version = 1;
    return ref.set(payload).then(function () { return ref.id; });
  }
  function submitForReview(id) {
    var user = ready();
    if (!id) return Promise.reject(new Error('Draft ID is required.'));
    return fb.db.collection('contentDrafts').doc(id).update({ status: 'pending', submittedBy: user.uid, submittedAt: stamp(), updatedAt: stamp() });
  }
  function listPending() {
    ready();
    return fb.db.collection('contentDrafts').where('status', '==', 'pending').limit(50).get().then(function (snapshot) {
      return snapshot.docs.map(function (doc) { return Object.assign({ id: doc.id }, doc.data()); });
    });
  }
  function listMyDrafts() {
    var user = ready();
    return fb.db.collection('contentDrafts').where('createdBy', '==', user.uid).limit(50).get().then(function (snapshot) {
      return snapshot.docs.map(function (doc) { return Object.assign({ id: doc.id }, doc.data()); });
    });
  }
  function publishDraft(id) {
    var user = ready(), draftRef = fb.db.collection('contentDrafts').doc(id), publishedRef = fb.db.collection('publishedContent').doc(id);
    return fb.db.runTransaction(function (tx) {
      return tx.get(draftRef).then(function (snapshot) {
        if (!snapshot.exists) throw new Error('Draft not found.');
        var draft = snapshot.data();
        if (draft.status !== 'pending') throw new Error('Only pending content can be published.');
        var published = Object.assign({}, draft, { status: 'published', publishedBy: user.uid, publishedAt: stamp(), updatedAt: stamp(), version: Number(draft.version || 0) + 1 });
        tx.set(publishedRef, published);
        tx.update(draftRef, { status: 'published', publishedBy: user.uid, publishedAt: stamp(), updatedAt: stamp(), version: published.version });
      });
    });
  }
  function listPublished(filters) {
    if (!fb || !fb.ready || !fb.db) throw new Error('VenuJEE database is not ready.');
    filters = filters || {};
    var query = fb.db.collection('publishedContent').where('status', '==', 'published');
    if (filters.classLevel) query = query.where('classLevel', '==', Number(filters.classLevel));
    if (filters.subject) query = query.where('subject', '==', filters.subject);
    if (filters.chapterId) query = query.where('chapterId', '==', filters.chapterId);
    return query.limit(100).get().then(function (snapshot) { return snapshot.docs.map(function (doc) { return Object.assign({ id: doc.id }, doc.data()); }); });
  }
  w.VENU_CONTENT_REPOSITORY = { createDraft: createDraft, submitForReview: submitForReview, listPending: listPending, listMyDrafts: listMyDrafts, publishDraft: publishDraft, listPublished: listPublished };
})(window);
