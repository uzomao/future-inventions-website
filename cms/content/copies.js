// Any page except Site settings can be duplicated in the Studio. A copy is another document of the
// same type, so it has the same fields and design. The original is the one whose ID is its type.
import { PAGES } from './spec.js';

export const COPYABLE = PAGES.map((p) => p.type).filter((type) => type !== 'siteSettings');
export const isOriginal = (id, type) => String(id || '').replace(/^drafts\./, '') === type;
