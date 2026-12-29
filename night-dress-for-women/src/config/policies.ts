/**
 * The shop's own rules, shown on the Shipping and Returns pages. `answer: null` means "not decided
 * yet": the demo then shows `needed` as a placeholder, and a real site leaves the question out.
 */
export interface Policy {
  question: string
  answer: string | null
  /** What the answer should cover. */
  needed: string
}

export const shippingPolicies: Policy[] = [
  { question: 'When is my order sent?', answer: null, needed: 'how soon parcels leave you, and on which days.' },
  { question: 'Will someone call me first?', answer: null, needed: 'whether you or the courier confirm by phone or WhatsApp.' },
  { question: 'What if I am not home?', answer: null, needed: 'how often the courier tries, and what happens after that.' },
  { question: 'Can I change my address?', answer: null, needed: 'until when, and how to tell you.' },
]

export const returnPolicies: Policy[] = [
  { question: 'How long do I have?', answer: null, needed: 'the number of days after delivery.' },
  { question: 'In what condition?', answer: null, needed: 'for example whether tags must still be on.' },
  { question: 'Is anything not returnable?', answer: null, needed: 'the items you do not take back, if any.' },
  { question: 'Can I swap the size or colour?', answer: null, needed: 'whether you exchange, and what happens if the size is sold out.' },
  { question: 'Who pays the courier?', answer: null, needed: 'who pays when a customer changes their mind.' },
  { question: 'What if it arrives damaged or wrong?', answer: null, needed: 'how quickly to tell you, and what you do about it.' },
  { question: 'How do I get my money back?', answer: null, needed: 'how and when you refund, Cash on Delivery orders included.' },
]

/** Your courier's public tracking page. The Order Tracking page links to it once it is set. */
export const courierTrackingUrl: string | null = null

export const isDecided = (policies: Policy[]) => policies.every((p) => p.answer !== null)
