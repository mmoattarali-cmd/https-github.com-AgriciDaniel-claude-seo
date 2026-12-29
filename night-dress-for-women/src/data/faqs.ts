export interface Faq {
  question: string
  answer: string
  /** Shown as a labelled placeholder until the real policy exists. */
  pending?: string
  /** Also shown on the Contact page. */
  onContactPage?: boolean
}

export const faqs: Faq[] = [
  {
    question: 'How can I place an order?',
    answer:
      'Choose a style, pick your colour and size, and add it to your cart. Open the cart from the icon at the top of the page, go to checkout, then enter your delivery address and choose how to pay.',
    pending: 'Online checkout is not open yet. The checkout page is a preview until then.',
  },
  {
    question: 'How do I choose the right size?',
    onContactPage: true,
    answer:
      'Open the Size Guide next to the sizes in any Quick View. If you are not sure, start with the size you usually wear. If you are between two sizes and like a looser fit for sleeping, take the larger one.',
    pending: 'Add your garment measurements to the Size Guide.',
  },
  {
    question: 'What payment methods are available?',
    onContactPage: true,
    answer:
      'We are preparing Cash on Delivery, debit and credit cards, bank transfer, Easypaisa and JazzCash. Checkout will only show the methods that are ready to use.',
    pending: 'Confirm each method once your payment gateway and merchant accounts are approved.',
  },
  {
    question: 'Do you deliver across Pakistan?',
    onContactPage: true,
    answer:
      'The store is being set up for delivery to every province. Choose your city on the Shipping Information page to see the charge. It is shown again at checkout, before you order.',
    pending: 'Add your courier areas, delivery charges and delivery times.',
  },
  {
    question: 'How can I track my order?',
    onContactPage: true,
    answer: 'Open the Order Tracking page, linked at the bottom of every page, and send us your order number. We will look it up and reply.',
    pending: 'Add when customers receive a courier tracking number, if they do.',
  },
  {
    question: 'Can I contact customer support?',
    answer: 'Yes. Message us on WhatsApp or use the Contact Us page with a question about a style, a size or an order.',
    pending: 'Add your WhatsApp number, support email and hours.',
  },
  {
    question: 'What should I do if I need help with my order?',
    answer:
      'Send us a message on WhatsApp or through the Contact Us page. Include your order number and a short description of the problem so the team can look into it straight away.',
    pending: 'Add your returns, exchanges and delivery policies.',
  },
]
