import { useState } from 'react'
import { ChevronDown, MessageCircleQuestion } from 'lucide-react'

const faqs = [
  {
    question: 'What is Finance Tracker?',
    answer:
      'Finance Tracker is a personal finance management application designed to help you organize your financial activities, understand your spending, and manage your financial goals in one place.',
  },
  {
    question: 'What can I manage with Finance Tracker?',
    answer:
      'The planned features include income and expenses, financial accounts, transfers, budgets, categories, savings goals, recurring transactions, and financial reports.',
  },
  {
    question: 'Is Finance Tracker suitable for beginners?',
    answer:
      'Yes. Finance Tracker is being designed with a straightforward interface so that people can organize their finances without needing advanced financial knowledge.',
  },
  {
    question: 'Will I be able to track my savings goals?',
    answer:
      'Yes. Savings goals are part of the planned feature set. You will be able to define financial targets and monitor your progress toward them.',
  },
  {
    question: 'Will Finance Tracker support multiple currencies?',
    answer:
      'Multi-currency support is planned. Our goal is to make it easier to organize financial activity involving different currencies.',
  },
  {
    question: 'How will my financial information be protected?',
    answer:
      'Security is an important part of the development process. Our backend uses password hashing and server-managed sessions, with additional protections for authenticated requests. We will continue strengthening and testing these protections before production release.',
  },
  {
    question: 'Is Finance Tracker a financial advisory service?',
    answer:
      'No. Finance Tracker is intended to help you organize and understand your financial information. It does not replace professional financial, tax, or investment advice.',
  },
  {
    question: 'Is Finance Tracker available yet?',
    answer:
      'Finance Tracker is currently under development. We are working toward delivering a reliable and useful personal finance management experience.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleFAQ = (index) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index
    )
  }

  return (
    <section
      id="faq"
      className="
        relative overflow-hidden
        bg-background px-4 py-20
        text-foreground
        transition-colors duration-200
        sm:px-6 sm:py-24
        lg:px-8 lg:py-28
      "
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-40 top-10
          h-80 w-80 rounded-full
          bg-primary/5 blur-3xl
        "
      />

      <div className="relative mx-auto max-w-4xl">

        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">

          <div
            className="
              mx-auto flex h-14 w-14 items-center justify-center
              rounded-2xl bg-primary-soft text-primary
            "
          >
            <MessageCircleQuestion size={27} strokeWidth={1.8} />
          </div>

          <span
            className="
              mt-5 inline-flex items-center
              rounded-full border border-border
              bg-primary-soft px-4 py-2
              text-xs font-semibold tracking-wide
              text-primary sm:text-sm
            "
          >
            Got questions?
          </span>

          <h2
            className="
              mt-5 text-3xl font-bold tracking-tight
              text-foreground
              sm:text-4xl lg:text-5xl
            "
          >
            Frequently asked
            <span className="block text-primary">
              questions
            </span>
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-7 text-muted
              sm:text-base
            "
          >
            Find answers to common questions about
            Finance Tracker, its planned features,
            and our approach to managing your finances.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const answerId = `faq-answer-${index}`

            return (
              <article
                key={faq.question}
                className={`
                  overflow-hidden rounded-2xl border
                  bg-surface transition-all duration-200
                  ${
                    isOpen
                      ? 'border-primary/40 shadow-lg shadow-primary/5'
                      : 'border-border hover:border-primary/30'
                  }
                `}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="
                    flex w-full items-center justify-between
                    gap-4 px-5 py-5 text-left
                    transition-colors duration-200
                    hover:bg-surface-secondary/60
                    focus-visible:outline-2
                    focus-visible:outline-offset-[-3px]
                    focus-visible:outline-primary
                    sm:px-6 sm:py-6
                  "
                >
                  <span
                    className={`
                      text-sm font-semibold leading-6
                      transition-colors duration-200
                      sm:text-base
                      ${isOpen ? 'text-primary' : 'text-foreground'}
                    `}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`
                      flex h-9 w-9 shrink-0 items-center
                      justify-center rounded-xl
                      transition-all duration-200
                      ${
                        isOpen
                          ? 'rotate-180 bg-primary text-white'
                          : 'bg-surface-secondary text-muted'
                      }
                    `}
                  >
                    <ChevronDown size={19} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={answerId}
                    className="
                      border-t border-border
                      px-5 pb-5 pt-4 sm:px-6 sm:pb-6
                    "
                  >
                    <p
                      className="
                        text-sm leading-7 text-muted
                        sm:text-[15px]
                      "
                    >
                      {faq.answer}
                    </p>
                  </div>
                )}
              </article>
            )
          })}
        </div>

        {/* Bottom note */}
        <div
          className="
            mt-10 text-center
          "
        >
          <p className="text-sm text-muted">
            Still have questions?
          </p>

          <p className="mt-2 text-sm font-semibold text-primary">
            More information will be available as development progresses.
          </p>
        </div>

      </div>
    </section>
  )
}

export default FAQ
