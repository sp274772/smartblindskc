import { motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '../data/faqs';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  key?: number | string;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
  return (
    <div className="border-b border-stone-200 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-medium text-stone-900 group-hover:text-stone-600 transition-colors">
          {question}
        </span>
        <div className="flex-shrink-0 ml-4">
          {isOpen ? (
            <Minus size={20} className="text-stone-400" />
          ) : (
            <Plus size={20} className="text-stone-400" />
          )}
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-stone-600 leading-relaxed max-w-3xl">
          {answer}
        </p>
      </motion.div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);


  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-tight">
              Frequently Asked <span className="font-medium">Questions</span>
            </h1>
            <p className="text-stone-500 text-lg">
              Everything you need to know about our custom smart window solutions.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone-200">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>

          <div className="mt-16 bg-stone-900 rounded-3xl p-10 text-center text-white">
            <h3 className="text-2xl font-medium mb-4">Still have questions?</h3>
            <p className="text-stone-400 mb-8 max-w-xl mx-auto">
              Our team is here to help you find the perfect solution for your home. Give us a call or send us an email.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="tel:+19132078875" className="text-xl font-medium hover:text-stone-300 transition-colors">
                913-207-8875
              </a>
              <span className="hidden sm:block text-stone-700">|</span>
              <a href="mailto:contact@smartblindskc.com" className="text-xl font-medium hover:text-stone-300 transition-colors">
                contact@smartblindskc.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
