// How soon Genesis Life Care answers a family (LT, 31 Dec 2026). The one place for this wording: change it here and every page follows.
// LCS reminds staff about call-backs on its own clock (callback_request_reminders in lyndontf/lcs); keep the two in step.
export const REPLY = {
  en: {
    full: 'We reply within 2 hours, 9 am to 6 pm. Messages at other times get a reply the next morning.',
    step: 'We answer your questions and reply within 2 hours, 9 am to 6 pm.',
    short: 'Reply within 2 hours, 9 am to 6 pm',
    call: 'Thank you. We will call you within 2 hours, 9 am to 6 pm. At other times, we will call the next morning.',
  },
  zh: {
    full: '上午9点至下午6点，2小时内回复；其他时间的信息，我们会在次日早上回复。',
    step: '我们解答您的疑问，上午9点至下午6点，2小时内回复。',
    short: '2小时内回复（上午9点至下午6点）',
    call: '谢谢您。上午9点至下午6点，我们会在2小时内致电给您；其他时间则在次日早上致电。',
  },
} as const;

// The wording stored in the CMS pages, in the text and in each page's own Chinese dictionary.
const OLD: [string, string][] = [
  ['Our care advisors will respond within 24 hours.', REPLY.en.full],
  ['我们的护理顾问将在24小时内回复您。', REPLY.zh.full],
  ['Response within 24h', REPLY.en.short],
  ["'24小时内回复'", `'${REPLY.zh.short}'`],
];
export const addReplyPromise = (html: string) => OLD.reduce((h, [from, to]) => h.split(from).join(to), html);
