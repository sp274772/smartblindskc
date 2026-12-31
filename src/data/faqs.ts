export interface Faq {
  question: string;
  answer: string;
}

// Shown on /faq and also published to search engines as FAQ structured data.
export const faqs: Faq[] = [
  {
    question: "What areas do you serve?",
    answer: "SmartBlindsKC proudly serves homes across Kansas and Missouri, including Kansas City, Overland Park, Olathe and St. Louis. Call us to check your area. We bring our mobile showroom directly to your home for a free consultation."
  },
  {
    question: "How long does a typical project take from start to finish?",
    answer: "Our standard production timeline is currently 1-2 weeks after your order is finalized. Once your custom window treatments arrive, we schedule a professional installation at your convenience, which usually takes just a few hours."
  },
  {
    question: "What is included in the free in-home consultation?",
    answer: "During your consultation, our experts will bring product samples to your home so you can see how they look in your actual lighting. We provide professional laser measurements, style advice, smart home integration demos, and a detailed quote valid for 15 days."
  },
  {
    question: "What kind of warranty do you offer?",
    answer: "We provide a comprehensive 3-5 year parts and labor warranty on all professionally installed products. This covers manufacturing defects and installation workmanship to ensure your smart blinds perform perfectly for years to come."
  },
  {
    question: "Can your blinds be integrated with my existing smart home system?",
    answer: "Yes! Our automated solutions are designed to work seamlessly with major smart home platforms including Amazon Alexa, Google Home, and Apple HomeKit. We'll help you set up the integration during your installation."
  },
  {
    question: "What is your cancellation and refund policy?",
    answer: "Because our products are custom-manufactured to your exact specifications, we offer a 2-business-day grace period for a full refund of your deposit. After 48 hours, production typically begins and orders become final."
  },
  {
    question: "Do I need to remove my old blinds before you arrive?",
    answer: "We ask that you clear the area around your windows and remove existing treatments prior to our arrival. However, if you need assistance with removal, please let us know during your consultation so we can include that service in your project plan."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, secure digital payments, and local checks. A deposit is required to move your project into the manufacturing phase, with the final balance due upon successful installation."
  }
];
