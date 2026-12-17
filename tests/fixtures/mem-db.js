// A small in-memory stand-in for the parts of Firestore that parent-routes.js uses.
module.exports = function memDb() {
  const store = new Map(), copy = v => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
  const doc = (c, id) => {
    const k = c + '/' + id;
    const ref = {
      get: async () => ({ exists: store.has(k), data: () => copy(store.get(k)), ref }),
      set: async v => { store.set(k, copy(v)); },
      update: async v => { if (!store.has(k)) throw new Error('missing ' + k); store.set(k, { ...store.get(k), ...copy(v) }); },
      delete: async () => { store.delete(k); }
    };
    return ref;
  };
  return {
    store,
    collection: c => ({
      doc: id => doc(c, id),
      where: (f, _op, v) => ({ get: async () => ({ docs: [...store].filter(([k, d]) => k.startsWith(c + '/') && d[f] === v).map(([k]) => ({ ref: doc(c, k.slice(c.length + 1)) })) }) })
    }),
    runTransaction: fn => fn({ get: r => r.get(), set: (r, v) => r.set(v), update: (r, v) => r.update(v), delete: r => r.delete() })
  };
};
