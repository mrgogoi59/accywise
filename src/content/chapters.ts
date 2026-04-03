import type { ChapterSeed } from "@/content/types";

export const chapterSeeds: ChapterSeed[] = [
  {
    slug: "introduction-to-accounting",
    title: "Introduction to Accounting",
    summary: "Understand why businesses record transactions and how accounting turns events into useful information.",
    overview:
      "This chapter helps students see accounting as the language of business. It explains why records are kept, what users of accounts want to know, and how every transaction leaves a trail that can be analysed later.",
    boardFocus: "Foundation chapter for Class 11 commerce across CBSE and state board patterns.",
    classLevel: "Class 11",
    order: 1,
    estimatedMinutes: 18,
    featured: true,
    keyOutcomes: [
      "Explain the purpose of accounting in simple business language.",
      "Differentiate between a business event and an accounting transaction.",
      "Understand that accounting records support decisions, control, and reporting."
    ],
    keyRules: [
      "Only transactions with a measurable money value are recorded.",
      "Accounting records business events, not personal events of the owner.",
      "Every later report depends on accurate first-level recording."
    ],
    commonMistakes: [
      "Thinking accounting is only about memorising journal entries.",
      "Recording personal events that do not affect the business.",
      "Ignoring the reason why a transaction matters to the business."
    ],
    sections: [
      {
        title: "Why accounting exists",
        content:
          "A business cannot rely on memory once transactions become frequent. Accounting provides an organised way to record what happened, classify it, summarise it, and report it so that the owner and other users can judge performance and position.",
        bulletPoints: [
          "Owners use it to understand profit, loss, and business position.",
          "Banks and lenders use it to judge creditworthiness.",
          "It helps compare one period with another."
        ],
        example: {
          title: "Tea stall example",
          narrative:
            "A tea stall owner buys milk, pays rent, sells tea on cash, and sells some snacks on credit. Without accounting, it becomes hard to know actual profit or how much customers still owe.",
          note: "Accounting turns daily chaos into trackable business facts."
        }
      },
      {
        title: "Business events versus accounting transactions",
        content:
          "Every business event is not automatically recorded. The event must affect the business financially and should be measurable in money. Only then does it become an accounting transaction.",
        bulletPoints: [
          "Owner feeling stressed is a business event but not an accounting transaction.",
          "Goods purchased for Rs. 3,000 is measurable and recordable.",
          "A signed order without delivery may still need later treatment, not immediate entry."
        ],
        example: {
          title: "Measurable event",
          narrative:
            "When furniture is bought for office use, cash reduces and furniture increases. Both changes can be measured, so the event is recorded."
        }
      }
    ],
    quiz: {
      title: "Intro to Accounting Quick Check",
      description: "Check whether you understand what accounting records and why it matters.",
      durationMinutes: 8,
      passPercentage: 60,
      questions: [
        {
          type: "MCQ",
          prompt: "Which statement best explains the purpose of accounting?",
          options: [
            { label: "To decorate business files", value: "A" },
            { label: "To record and communicate financial information", value: "B" },
            { label: "To replace all business decisions", value: "C" },
            { label: "To avoid paying expenses", value: "D" }
          ],
          correctOption: "B",
          explanation:
            "Accounting records, classifies, summarises, and communicates financial information so decisions can be made.",
          difficulty: "EASY",
          tags: ["purpose", "basics"]
        },
        {
          type: "MCQ",
          prompt: "Which of the following is an accounting transaction?",
          options: [
            { label: "Owner feels worried about competition", value: "A" },
            { label: "Business purchased stationery for cash", value: "B" },
            { label: "Employees discuss plans for next month", value: "C" },
            { label: "Customer praises service", value: "D" }
          ],
          correctOption: "B",
          explanation:
            "The purchase changes assets and can be measured in money, so it is recorded.",
          difficulty: "EASY",
          tags: ["transaction", "recognition"]
        },
        {
          type: "SHORT_ANSWER",
          prompt: "Why is a transaction recorded only when it can be measured in money?",
          acceptedAnswers: [
            "because accounting records only measurable financial effects",
            "because accounting needs money measurement to record events",
            "because non monetary events cannot be recorded as accounting transactions"
          ],
          explanation:
            "Accounting needs a reliable money value so that transactions can be compared, summarised, and reported correctly.",
          hint: "Think about why reports need a common measurement unit.",
          difficulty: "MEDIUM",
          tags: ["measurement", "concept"]
        }
      ]
    },
    practiceItems: [
      {
        title: "Bought office furniture for cash",
        scenario: "The business purchased office furniture for Rs. 25,000 in cash.",
        difficulty: "EASY",
        debitAccount: "Furniture A/c",
        creditAccount: "Cash A/c",
        amount: 25000,
        explanation:
          "Furniture is coming into the business, so the furniture account is debited. Cash is going out, so cash is credited.",
        accountBreakdown: {
          debit: {
            name: "Furniture A/c",
            type: "Asset",
            reason: "The business now owns more furniture, so the asset increases."
          },
          credit: {
            name: "Cash A/c",
            type: "Asset",
            reason: "Cash leaves the business, so the asset decreases."
          }
        },
        likelyConfusions: [
          "Treating the purchase as an expense instead of an asset.",
          "Crediting furniture because cash was paid."
        ]
      }
    ]
  },
  {
    slug: "accounting-equation",
    title: "Accounting Equation",
    summary: "See how every transaction keeps Assets = Capital + Liabilities in balance.",
    overview:
      "The accounting equation is the structural logic behind double entry. If students understand how one event changes assets, liabilities, and capital, they stop guessing entries and start reasoning through them.",
    boardFocus: "Core concept for journal reasoning and transaction analysis.",
    classLevel: "Class 11",
    order: 2,
    estimatedMinutes: 24,
    featured: true,
    keyOutcomes: [
      "State the accounting equation correctly.",
      "Analyse transaction impact on assets, liabilities, and capital.",
      "Use the equation to check whether the business remains balanced."
    ],
    keyRules: [
      "Assets are resources owned or controlled by the business.",
      "Liabilities are obligations payable by the business.",
      "Capital represents the owner's claim after liabilities."
    ],
    commonMistakes: [
      "Treating income as a direct asset instead of a change in capital.",
      "Forgetting that drawings reduce capital.",
      "Thinking the equation is a formula to memorise instead of a relationship to reason through."
    ],
    sections: [
      {
        title: "The balancing logic",
        content:
          "Every transaction changes at least two accounting elements. The accounting equation helps students test whether the story of the transaction is internally balanced before they even write the journal entry.",
        bulletPoints: [
          "Assets may increase while another asset decreases.",
          "Assets may increase because capital or liabilities increase.",
          "Expenses reduce capital and income increases capital."
        ],
        example: {
          title: "Capital introduced",
          narrative:
            "If the owner brings Rs. 1,00,000 cash, assets increase by Rs. 1,00,000 and capital increases by the same amount."
        }
      },
      {
        title: "Using the equation before posting entries",
        content:
          "Students can ask: what comes in, what goes out, and whose claim changes? This creates a strong bridge between transaction analysis and journal posting.",
        bulletPoints: [
          "Credit purchase increases stock and increases creditors.",
          "Rent paid reduces cash and reduces capital through expense.",
          "Revenue earned increases cash or receivable and increases capital."
        ],
        example: {
          title: "Rent paid",
          narrative:
            "When rent of Rs. 5,000 is paid, cash decreases and capital also decreases because rent is an expense.",
          note: "Expenses reduce owner's claim, even though they are not directly called capital in the narration."
        }
      }
    ],
    quiz: {
      title: "Accounting Equation Check",
      description: "Practice analysing how transactions affect the basic accounting relationship.",
      durationMinutes: 10,
      passPercentage: 60,
      questions: [
        {
          type: "MCQ",
          prompt: "The accounting equation is:",
          options: [
            { label: "Assets = Expenses + Income", value: "A" },
            { label: "Assets = Capital + Liabilities", value: "B" },
            { label: "Cash = Capital + Goods", value: "C" },
            { label: "Assets = Drawings + Sales", value: "D" }
          ],
          correctOption: "B",
          explanation: "This is the core equation that keeps business position balanced.",
          difficulty: "EASY",
          tags: ["equation", "basics"]
        },
        {
          type: "MCQ",
          prompt: "Payment of rent in cash will:",
          options: [
            { label: "Increase assets and increase capital", value: "A" },
            { label: "Decrease assets and decrease capital", value: "B" },
            { label: "Decrease liabilities and increase capital", value: "C" },
            { label: "Increase liabilities and decrease assets", value: "D" }
          ],
          correctOption: "B",
          explanation:
            "Cash decreases because it is paid out, and capital decreases because rent is an expense.",
          difficulty: "MEDIUM",
          tags: ["expense", "capital"]
        },
        {
          type: "SHORT_ANSWER",
          prompt: "How do drawings affect the accounting equation?",
          acceptedAnswers: [
            "drawings reduce capital",
            "it decreases capital",
            "capital decreases because drawings are taken by the owner"
          ],
          explanation:
            "Drawings reduce the owner's claim on the business, so capital comes down.",
          hint: "Think about whether drawings are a business gain or a withdrawal by the owner.",
          difficulty: "MEDIUM",
          tags: ["drawings", "capital"]
        }
      ]
    },
    practiceItems: [
      {
        title: "Owner introduced cash into business",
        scenario: "The owner started the business with cash of Rs. 1,00,000.",
        difficulty: "EASY",
        debitAccount: "Cash A/c",
        creditAccount: "Capital A/c",
        amount: 100000,
        explanation:
          "Cash comes into the business, so cash is debited. The owner's capital claim rises, so capital is credited.",
        accountBreakdown: {
          debit: {
            name: "Cash A/c",
            type: "Asset",
            reason: "Cash available with the business increases."
          },
          credit: {
            name: "Capital A/c",
            type: "Capital",
            reason: "The owner's investment increases the business claim of the owner."
          }
        },
        likelyConfusions: [
          "Writing Sales A/c on the credit side because money came in.",
          "Thinking capital means bank balance rather than owner's claim."
        ]
      }
    ]
  },
  {
    slug: "rules-of-debit-and-credit",
    title: "Rules of Debit and Credit",
    summary: "Learn the golden rules by understanding account types and the logic of increase and decrease.",
    overview:
      "This chapter shifts students from memorising debit and credit into understanding what each account type represents. Once personal, real, and nominal accounts become meaningful, double entry becomes much easier.",
    boardFocus: "Directly supports journal entries and mistake correction.",
    classLevel: "Class 11",
    order: 3,
    estimatedMinutes: 28,
    keyOutcomes: [
      "Identify personal, real, and nominal accounts.",
      "Apply the golden rules correctly to different transactions.",
      "Explain why an account is debited or credited instead of only writing the answer."
    ],
    keyRules: [
      "Personal account: debit the receiver, credit the giver.",
      "Real account: debit what comes in, credit what goes out.",
      "Nominal account: debit all expenses and losses, credit all incomes and gains."
    ],
    commonMistakes: [
      "Mixing modern account categories with golden-rule categories without understanding the bridge.",
      "Crediting cash in every case because it is 'money'.",
      "Forgetting that salary and rent are nominal accounts."
    ],
    sections: [
      {
        title: "Why account type matters",
        content:
          "Before deciding debit or credit, the student should identify what kind of account is affected. The rule then becomes easier because the transaction starts telling its own story.",
        bulletPoints: [
          "Cash, furniture, and machinery are real accounts.",
          "Creditors, debtors, and capital are personal accounts in the traditional approach.",
          "Salary, rent, commission, discount received, and discount allowed are nominal accounts."
        ],
        example: {
          title: "Salary paid",
          narrative:
            "Salary is an expense, so salary account is debited. Cash goes out, so cash account is credited."
        }
      },
      {
        title: "From rule to reasoning",
        content:
          "A strong student does not stop at the rule. They also explain what is increasing or decreasing. This helps them handle unfamiliar transactions more confidently.",
        bulletPoints: [
          "Debit often marks the destination of value, but always confirm with account type.",
          "Credit does not always mean a loss; it may show capital, liability, or income increase.",
          "The same account may be debited in one transaction and credited in another."
        ],
        example: {
          title: "Commission received",
          narrative:
            "Cash comes in, so cash is debited. Commission is an income, so commission received is credited."
        }
      }
    ],
    quiz: {
      title: "Debit and Credit Rules Drill",
      description: "Check your understanding of account types and the golden rules.",
      durationMinutes: 10,
      passPercentage: 60,
      questions: [
        {
          type: "MCQ",
          prompt: "Salary Account belongs to which category in the traditional approach?",
          options: [
            { label: "Personal account", value: "A" },
            { label: "Real account", value: "B" },
            { label: "Nominal account", value: "C" },
            { label: "Asset account", value: "D" }
          ],
          correctOption: "C",
          explanation: "Salary is an expense, so it is treated as a nominal account.",
          difficulty: "EASY",
          tags: ["account-types", "nominal"]
        },
        {
          type: "MCQ",
          prompt: "Under the golden rules, for a personal account we:",
          options: [
            { label: "Debit all losses and credit all gains", value: "A" },
            { label: "Debit what comes in and credit what goes out", value: "B" },
            { label: "Debit the receiver and credit the giver", value: "C" },
            { label: "Debit liabilities and credit assets", value: "D" }
          ],
          correctOption: "C",
          explanation:
            "That is the golden rule for personal accounts in the traditional approach.",
          difficulty: "EASY",
          tags: ["golden-rules", "personal"]
        },
        {
          type: "SHORT_ANSWER",
          prompt: "Why is Rent A/c usually debited when rent is paid?",
          acceptedAnswers: [
            "because rent is an expense",
            "rent is a nominal account and expenses are debited",
            "because it is an expense and nominal accounts for expenses are debited"
          ],
          explanation:
            "Rent is an expense. Under the nominal account rule, expenses and losses are debited.",
          hint: "Link the answer to both the account type and the rule.",
          difficulty: "MEDIUM",
          tags: ["rent", "expense"]
        }
      ]
    },
    practiceItems: [
      {
        title: "Paid monthly rent",
        scenario: "Paid shop rent of Rs. 12,000 in cash.",
        difficulty: "EASY",
        debitAccount: "Rent A/c",
        creditAccount: "Cash A/c",
        amount: 12000,
        explanation:
          "Rent is a nominal account and an expense, so it is debited. Cash is going out, so cash is credited.",
        accountBreakdown: {
          debit: {
            name: "Rent A/c",
            type: "Nominal / Expense",
            reason: "Rent is an expense of the business for the period."
          },
          credit: {
            name: "Cash A/c",
            type: "Real / Asset",
            reason: "Cash leaves the business when rent is paid."
          }
        },
        likelyConfusions: [
          "Crediting rent because money is paid for it.",
          "Using Salary A/c or Expenses A/c instead of the specific account name."
        ]
      },
      {
        title: "Commission received in cash",
        scenario: "Received commission of Rs. 4,500 in cash.",
        difficulty: "MEDIUM",
        debitAccount: "Cash A/c",
        creditAccount: "Commission Received A/c",
        amount: 4500,
        explanation:
          "Cash comes in, so cash is debited. Commission received is an income, so it is credited.",
        accountBreakdown: {
          debit: {
            name: "Cash A/c",
            type: "Real / Asset",
            reason: "The business receives cash."
          },
          credit: {
            name: "Commission Received A/c",
            type: "Nominal / Income",
            reason: "Income and gains are credited."
          }
        },
        likelyConfusions: [
          "Debiting commission because the business 'received' something.",
          "Writing Commission A/c without clarifying it is income."
        ]
      }
    ]
  },
  {
    slug: "journal-entries",
    title: "Journal Entries",
    summary: "Translate business transactions into formal journal format with clear narration and logic.",
    overview:
      "The journal is the first formal book of original entry. Students need to move from transaction analysis to a properly structured format that records debit, credit, amount, and narration accurately.",
    boardFocus: "High-frequency exam skill and foundation for ledger posting.",
    classLevel: "Class 11",
    order: 4,
    estimatedMinutes: 32,
    featured: true,
    keyOutcomes: [
      "Write journal entries in correct format.",
      "Add a short and meaningful narration.",
      "Justify why each side is debited or credited."
    ],
    keyRules: [
      "Identify accounts first, then decide debit and credit.",
      "Write debit account first, then credit account with 'To'.",
      "Narration should briefly explain the transaction."
    ],
    commonMistakes: [
      "Starting with the credit account by mistake.",
      "Writing vague narration like 'Being goods'.",
      "Ignoring the amount field while focusing only on account names."
    ],
    sections: [
      {
        title: "Structure of a journal entry",
        content:
          "A complete journal entry includes the date, particulars, ledger folio, debit amount, credit amount, and narration. The format matters because it reduces confusion when the entries are later posted to the ledger.",
        bulletPoints: [
          "Debit account is written on the left without 'To'.",
          "Credit account is indented and written with 'To'.",
          "Narration begins with 'Being'."
        ],
        example: {
          title: "Goods purchased for cash",
          narrative:
            "Purchases A/c Dr. 8,000 To Cash A/c 8,000 (Being goods purchased for cash).",
          note: "If the question says goods for resale, Purchases A/c is more appropriate than Stock A/c in elementary treatment."
        }
      },
      {
        title: "Thinking before writing",
        content:
          "The best students pause before writing. They ask: what happened in the business, which accounts changed, what type are those accounts, and what does the rule say?",
        bulletPoints: [
          "This avoids random guessing under exam pressure.",
          "It also helps catch reversed entries before submission.",
          "Narration becomes easier when the event is clearly understood."
        ],
        example: {
          title: "Credit sale to Ravi",
          narrative:
            "Ravi receives goods and becomes a debtor. Debtors A/c is debited, Sales A/c is credited."
        }
      }
    ],
    quiz: {
      title: "Journal Entry Essentials",
      description: "Test format, logic, and narration readiness.",
      durationMinutes: 12,
      passPercentage: 60,
      questions: [
        {
          type: "MCQ",
          prompt: "In the journal, which account is written first?",
          options: [
            { label: "Credit account", value: "A" },
            { label: "Debit account", value: "B" },
            { label: "Capital account only", value: "C" },
            { label: "Narration", value: "D" }
          ],
          correctOption: "B",
          explanation: "The debit account is written first in the journal format.",
          difficulty: "EASY",
          tags: ["format", "journal"]
        },
        {
          type: "MCQ",
          prompt: "Goods sold on credit to Aman are usually recorded by debiting:",
          options: [
            { label: "Sales A/c", value: "A" },
            { label: "Cash A/c", value: "B" },
            { label: "Aman A/c", value: "C" },
            { label: "Purchases A/c", value: "D" }
          ],
          correctOption: "C",
          explanation:
            "Aman becomes a debtor because he receives goods on credit, so his account is debited.",
          difficulty: "MEDIUM",
          tags: ["debtors", "credit-sale"]
        },
        {
          type: "SHORT_ANSWER",
          prompt: "What is the purpose of narration in a journal entry?",
          acceptedAnswers: [
            "to briefly explain the transaction",
            "it explains the transaction recorded",
            "to give a short explanation of the entry"
          ],
          explanation:
            "Narration acts as a quick explanation of what the journal entry represents.",
          hint: "Think of narration as the one-line story of the transaction.",
          difficulty: "EASY",
          tags: ["narration", "format"]
        }
      ]
    },
    practiceItems: [
      {
        title: "Purchased goods on credit from Meera Traders",
        scenario: "Purchased goods worth Rs. 18,000 on credit from Meera Traders.",
        difficulty: "MEDIUM",
        debitAccount: "Purchases A/c",
        creditAccount: "Meera Traders A/c",
        amount: 18000,
        explanation:
          "Goods for resale are purchased, so Purchases A/c is debited. The supplier gives value on credit, so Meera Traders A/c is credited.",
        accountBreakdown: {
          debit: {
            name: "Purchases A/c",
            type: "Nominal / Cost of goods for resale",
            reason: "The business acquires goods meant for trading."
          },
          credit: {
            name: "Meera Traders A/c",
            type: "Personal / Creditor",
            reason: "The supplier is the giver and must be paid later."
          }
        },
        likelyConfusions: [
          "Using Goods A/c or Stock A/c when the chapter expects Purchases A/c.",
          "Debiting the supplier because they delivered the goods."
        ]
      },
      {
        title: "Sold goods for cash",
        scenario: "Sold goods for cash Rs. 22,000.",
        difficulty: "EASY",
        debitAccount: "Cash A/c",
        creditAccount: "Sales A/c",
        amount: 22000,
        explanation:
          "Cash comes in, so cash is debited. Sales is an income, so Sales A/c is credited.",
        accountBreakdown: {
          debit: {
            name: "Cash A/c",
            type: "Real / Asset",
            reason: "The business receives cash immediately."
          },
          credit: {
            name: "Sales A/c",
            type: "Nominal / Income",
            reason: "Sales increases revenue, so it is credited."
          }
        },
        likelyConfusions: [
          "Crediting cash because it was 'involved' in the transaction.",
          "Using Purchases A/c instead of Sales A/c."
        ]
      }
    ]
  },
  {
    slug: "ledger-posting",
    title: "Ledger Posting",
    summary: "Learn how journal entries are transferred into individual ledger accounts for balance calculation.",
    overview:
      "Posting converts scattered journal entries into account-wise records. This chapter helps students understand how one journal entry affects two ledger accounts and how balances emerge from repeated transactions.",
    boardFocus: "Essential bridge between journals and trial balance.",
    classLevel: "Class 11",
    order: 5,
    estimatedMinutes: 26,
    keyOutcomes: [
      "Post journal entries to the correct sides of the ledger.",
      "Understand the meaning of 'To' and 'By' in ledger posting.",
      "Calculate simple ledger balances."
    ],
    keyRules: [
      "Debit in journal goes to the debit side of that account in ledger.",
      "Credit in journal goes to the credit side of that account in ledger.",
      "Every journal entry affects at least two separate ledger accounts."
    ],
    commonMistakes: [
      "Posting both effects into the same ledger side.",
      "Confusing narration words with ledger posting words.",
      "Calculating balance on the wrong side."
    ],
    sections: [
      {
        title: "Why ledger posting matters",
        content:
          "The journal shows transactions by date, while the ledger groups them account-wise. This makes it easier to know the total cash, total purchases, balance of a debtor, or outstanding payable to a creditor.",
        bulletPoints: [
          "Ledger is useful for balance extraction.",
          "Posting preserves the double effect in account-wise form.",
          "The trial balance later depends on accurate ledger totals."
        ],
        example: {
          title: "Cash received from a customer",
          narrative:
            "Cash A/c is debited and Debtor A/c is credited in the journal. In ledger, Cash A/c gets an entry on the debit side 'To Debtor', and Debtor A/c gets an entry on the credit side 'By Cash'."
        }
      },
      {
        title: "Balance logic",
        content:
          "After posting several transactions, the larger side of the ledger is balanced by inserting balance c/d on the shorter side. This shows the leftover value carried forward.",
        bulletPoints: [
          "Asset accounts often carry debit balances.",
          "Capital and liabilities often carry credit balances.",
          "Income and expense accounts may be transferred later in the final accounts process."
        ],
        example: {
          title: "Cash balance",
          narrative:
            "If total cash receipts exceed total cash payments, the Cash A/c ends with a debit balance."
        }
      }
    ],
    quiz: {
      title: "Ledger Posting Drill",
      description: "Test how well you convert journal entries into ledger accounts.",
      durationMinutes: 10,
      passPercentage: 60,
      questions: [
        {
          type: "MCQ",
          prompt: "The main purpose of the ledger is to:",
          options: [
            { label: "Arrange accounts date-wise only", value: "A" },
            { label: "Group transactions account-wise", value: "B" },
            { label: "Replace the journal", value: "C" },
            { label: "Show only profit", value: "D" }
          ],
          correctOption: "B",
          explanation:
            "Ledger arranges information account-wise so balances can be known easily.",
          difficulty: "EASY",
          tags: ["ledger", "purpose"]
        },
        {
          type: "MCQ",
          prompt: "If Cash A/c is debited in the journal, in the ledger it is posted on the:",
          options: [
            { label: "Credit side of Cash A/c", value: "A" },
            { label: "Debit side of Cash A/c", value: "B" },
            { label: "Debit side of all accounts", value: "C" },
            { label: "Narration side", value: "D" }
          ],
          correctOption: "B",
          explanation:
            "Debit in the journal stays debit when posted into the same account in the ledger.",
          difficulty: "MEDIUM",
          tags: ["posting", "cash"]
        },
        {
          type: "SHORT_ANSWER",
          prompt: "Why is ledger posting important before preparing a trial balance?",
          acceptedAnswers: [
            "because trial balance uses ledger balances",
            "because balances are taken from ledger accounts",
            "because the ledger groups entries account wise and gives balances"
          ],
          explanation:
            "The trial balance is prepared from ledger balances, so correct posting is necessary first.",
          hint: "Think about where the figures for trial balance come from.",
          difficulty: "MEDIUM",
          tags: ["trial-balance", "ledger"]
        }
      ]
    },
    practiceItems: [
      {
        title: "Received cash from debtor",
        scenario: "Received cash from debtor Rohan Rs. 9,000.",
        difficulty: "MEDIUM",
        debitAccount: "Cash A/c",
        creditAccount: "Rohan A/c",
        amount: 9000,
        explanation:
          "Cash increases, so Cash A/c is debited. The debtor's outstanding amount falls, so Rohan A/c is credited.",
        accountBreakdown: {
          debit: {
            name: "Cash A/c",
            type: "Real / Asset",
            reason: "Cash is received by the business."
          },
          credit: {
            name: "Rohan A/c",
            type: "Personal / Debtor",
            reason: "The debtor's balance reduces because he pays."
          }
        },
        likelyConfusions: [
          "Debiting Rohan because he is the receiver of cash conceptually outside the business.",
          "Thinking receipt from debtor increases sales."
        ]
      }
    ]
  },
  {
    slug: "trial-balance-basics",
    title: "Trial Balance Basics",
    summary: "Use ledger balances to prepare a trial balance and understand what agreement really means.",
    overview:
      "The trial balance checks arithmetical accuracy by listing ledger balances side by side. Students often overestimate what agreement means, so this chapter explains both the usefulness and the limits of the trial balance.",
    boardFocus: "Strong exam topic that connects earlier bookkeeping stages.",
    classLevel: "Class 11",
    order: 6,
    estimatedMinutes: 30,
    keyOutcomes: [
      "Explain the purpose of a trial balance.",
      "Classify common account balances into debit and credit columns.",
      "Understand that agreement does not prove complete accuracy."
    ],
    keyRules: [
      "Trial balance is prepared from ledger balances, not directly from journal entries.",
      "Debit balances are listed in the debit column and credit balances in the credit column.",
      "Agreement indicates arithmetic consistency, not absolute correctness."
    ],
    commonMistakes: [
      "Thinking trial balance proves there are no errors at all.",
      "Placing purchases and sales on the wrong sides.",
      "Preparing the statement without balancing ledger accounts first."
    ],
    sections: [
      {
        title: "What a trial balance checks",
        content:
          "A trial balance mainly checks whether the total debits equal the total credits after posting and balancing the ledger. It is a useful control tool, but some errors still escape it.",
        bulletPoints: [
          "Complete omission can still leave the trial balance agreed.",
          "Compensating errors may also keep totals equal.",
          "Wrong principle errors may not be caught by agreement alone."
        ],
        example: {
          title: "Wrong account, same side",
          narrative:
            "If Furniture A/c is debited instead of Purchases A/c for goods purchased, the trial balance may still agree even though the accounting treatment is wrong."
        }
      },
      {
        title: "Common debit and credit balances",
        content:
          "Assets and expenses often show debit balances, while capital, liabilities, and incomes usually show credit balances. Students should always connect balance side to account nature instead of only memorising lists.",
        bulletPoints: [
          "Cash, furniture, debtors, and purchases usually appear on the debit side.",
          "Capital, creditors, sales, and commission received usually appear on the credit side.",
          "Drawings typically show a debit balance because they reduce capital."
        ],
        example: {
          title: "Purchases and sales",
          narrative:
            "Purchases is a debit balance because it represents cost; Sales is a credit balance because it represents income."
        }
      }
    ],
    quiz: {
      title: "Trial Balance Basics Check",
      description: "Test the purpose, preparation logic, and limitations of trial balance.",
      durationMinutes: 12,
      passPercentage: 60,
      questions: [
        {
          type: "MCQ",
          prompt: "Trial balance is generally prepared from:",
          options: [
            { label: "Invoice files only", value: "A" },
            { label: "Ledger balances", value: "B" },
            { label: "Bank statement only", value: "C" },
            { label: "Narrations in journal", value: "D" }
          ],
          correctOption: "B",
          explanation: "The trial balance lists balances extracted from the ledger.",
          difficulty: "EASY",
          tags: ["source", "ledger"]
        },
        {
          type: "MCQ",
          prompt: "Which statement is true about an agreed trial balance?",
          options: [
            { label: "It proves that every accounting entry is fully correct", value: "A" },
            { label: "It proves only that debit and credit totals are equal", value: "B" },
            { label: "It can be prepared before ledger posting", value: "C" },
            { label: "It removes the need for final accounts", value: "D" }
          ],
          correctOption: "B",
          explanation:
            "Agreement is an arithmetic check, not a complete guarantee against all errors.",
          difficulty: "MEDIUM",
          tags: ["limitations", "agreement"]
        },
        {
          type: "SHORT_ANSWER",
          prompt: "Why can a trial balance agree even when there is still an error?",
          acceptedAnswers: [
            "because some errors do not affect equality of debit and credit totals",
            "because certain errors are not revealed by trial balance agreement",
            "because omission or error of principle may still keep totals equal"
          ],
          explanation:
            "Errors like complete omission or wrong principle can still leave debit and credit totals equal.",
          hint: "Think about errors that affect both sides equally or not at all.",
          difficulty: "HARD",
          tags: ["errors", "limitations"]
        }
      ]
    },
    practiceItems: [
      {
        title: "Purchased goods for cash",
        scenario: "Purchased goods for cash Rs. 7,500.",
        difficulty: "EASY",
        debitAccount: "Purchases A/c",
        creditAccount: "Cash A/c",
        amount: 7500,
        explanation:
          "Purchases increase on the debit side and cash goes out on the credit side. Later, Purchases will appear with a debit balance and Cash balance will reduce.",
        accountBreakdown: {
          debit: {
            name: "Purchases A/c",
            type: "Trading / Debit balance account",
            reason: "The business incurs cost to acquire goods for resale."
          },
          credit: {
            name: "Cash A/c",
            type: "Real / Asset",
            reason: "Cash is paid out by the business."
          }
        },
        likelyConfusions: [
          "Using Stock A/c when the chapter treatment expects Purchases A/c.",
          "Assuming trial balance logic changes the original journal rule."
        ]
      }
    ]
  }
];
