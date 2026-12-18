// Several parts of one page ask for the same list, so each list is fetched once per visit.
// Nothing is kept between visits, so a new page always has the latest published content.
import { AsyncLocalStorage } from 'node:async_hooks';

const store = new AsyncLocalStorage();
export const oneRequest = (run) => store.run(new Map(), run);
export const perRequest = (load) => () => {
  const memo = store.getStore();
  if (!memo) return load();
  if (!memo.has(load)) memo.set(load, load());
  return memo.get(load);
};
