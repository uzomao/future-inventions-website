import { EMAIL, MAILCHIMP } from './site.js';
// Each link is [address, label, optional class].
export const MAIN = [['/about/', 'Who we are'], ['/what-we-do/', 'What we do'], ['/events/', 'Events'], ['/work-with-us/', 'Work with us']];
export const SUBSCRIBE = [MAILCHIMP, 'Subscribe', 'subscribe'];
export const CONTACT = ['mailto:' + EMAIL, 'Contact'];
export const HIRING = ['/hiring/', 'Hiring'];
