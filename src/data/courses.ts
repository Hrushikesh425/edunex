import type { Course } from '../types'

export const courses: Course[] = [
  {
    id: 'smartphone-basics',
    title: 'Smartphone Basics for Everyday Life',
    categoryId: 'digital-literacy',
    level: 'Beginner',
    duration: '1 hr 40 min',
    format: 'Self-paced',
    description:
      'Set up your phone, make video calls, use maps and keep your photos organised — without feeling overwhelmed.',
    overview:
      'A patient, practical introduction to the smartphone you already own. Each lesson focuses on one everyday task, uses plain language and ends with something you can try immediately.',
    outcomes: [
      'Make and receive video calls with family',
      'Organise contacts, photos and messages',
      'Use maps to find a place and share a location',
      'Adjust the privacy and safety settings that matter most',
    ],
    lessons: [
      {
        id: 'phone-1',
        title: 'Getting to know your phone',
        minutes: 15,
        summary: 'Buttons, the home screen, notifications and adjusting text size.',
      },
      {
        id: 'phone-2',
        title: 'Calls, contacts and video calls',
        minutes: 20,
        summary: 'Save a contact, start a group call and use speaker safely.',
      },
      {
        id: 'phone-3',
        title: 'Photos and messages',
        minutes: 20,
        summary: 'Take a clear photo, find it later, and send it in a message.',
      },
      {
        id: 'phone-4',
        title: 'Maps and travel planning',
        minutes: 15,
        summary: 'Search for a destination and share your live location with a trusted person.',
      },
      {
        id: 'phone-5',
        title: 'Safety settings and shortcuts',
        minutes: 20,
        summary: 'Lock screen settings, emergency contacts and three shortcuts that save time.',
      },
      {
        id: 'phone-6',
        title: 'Practice: teach it forward',
        minutes: 10,
        summary: 'A short checklist for helping a friend or family member with the same tasks.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/learning-online.jpg`,
    featured: true,
  },
  {
    id: 'staying-safe-online',
    title: 'Staying Safe Online: Passwords, Scams & Privacy',
    categoryId: 'digital-literacy',
    level: 'Beginner',
    duration: '1 hr 20 min',
    format: 'Self-paced',
    description:
      'Recognise common scams, create stronger passwords and understand what is safe to share online.',
    overview:
      'Most online harm begins with a message that looks ordinary. This course shows you how common scams work, how to build a password you can actually remember, and which privacy settings deserve your attention.',
    outcomes: [
      'Spot common phone, message and payment scams',
      'Create and store stronger passwords',
      'Turn on two-step verification for important accounts',
      'Respond calmly if an account is compromised',
    ],
    lessons: [
      {
        id: 'safe-1',
        title: 'How scams work',
        minutes: 15,
        summary: 'Urgency, impersonation and payment requests — the three patterns to notice.',
      },
      {
        id: 'safe-2',
        title: 'Strong passwords and passphrases',
        minutes: 20,
        summary: 'A simple method for memorable passwords, and why reuse is the real risk.',
      },
      {
        id: 'safe-3',
        title: 'Two-step verification',
        minutes: 15,
        summary: 'What the second step is for and how to set it up on a phone.',
      },
      {
        id: 'safe-4',
        title: 'Privacy settings that matter',
        minutes: 15,
        summary: 'Profile visibility, app permissions and location sharing.',
      },
      {
        id: 'safe-5',
        title: 'If something goes wrong',
        minutes: 15,
        summary: 'First calls, account recovery and where to report fraud in India.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/meeting.jpg`,
    featured: true,
  },
  {
    id: 'digital-payments',
    title: 'Using Digital Payments with Confidence',
    categoryId: 'digital-literacy',
    level: 'Beginner',
    duration: '1 hr 10 min',
    format: 'Self-paced',
    description:
      'Understand UPI, payment apps and transaction records, with practical checks before every payment.',
    overview:
      'Digital payments are convenient when you understand the flow of money and the small checks that prevent mistakes. This course walks through a payment from start to finish and explains what to do when a transaction goes wrong.',
    outcomes: [
      'Explain how a UPI payment moves between accounts',
      'Set up and secure a payment app',
      'Check a payee before sending money',
      'Read transaction history and raise a complaint',
    ],
    lessons: [
      {
        id: 'pay-1',
        title: 'How digital payments move money',
        minutes: 15,
        summary: 'Bank accounts, UPI IDs and the role of a payment app.',
      },
      {
        id: 'pay-2',
        title: 'Setting up a payment app',
        minutes: 15,
        summary: 'Linking an account, setting a PIN and keeping the app updated.',
      },
      {
        id: 'pay-3',
        title: 'Paying and receiving safely',
        minutes: 15,
        summary: 'The four checks before confirming a payment.',
      },
      {
        id: 'pay-4',
        title: 'Reading your transaction history',
        minutes: 10,
        summary: 'Finding a receipt, identifying a failed payment and keeping records.',
      },
      {
        id: 'pay-5',
        title: 'Avoiding payment fraud',
        minutes: 15,
        summary: 'Requests for remote access, fake refunds and "scan this to receive" scams.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/library.jpg`,
  },
  {
    id: 'computer-basics',
    title: 'Getting Started with Computers',
    categoryId: 'technology',
    level: 'Beginner',
    duration: '2 hr',
    format: 'Self-paced',
    description:
      'Learn the parts of a computer, use a keyboard and mouse, and manage files without fear.',
    overview:
      'Designed for first-time computer users, this course moves slowly and repeats the essentials. By the end you will be able to write, save and find a document, and know what to do when something freezes.',
    outcomes: [
      'Use a keyboard, mouse and desktop with confidence',
      'Create a folder and keep files organised',
      'Type, save and print a simple document',
      'Follow basic troubleshooting steps',
    ],
    lessons: [
      {
        id: 'comp-1',
        title: 'Parts of a computer and what they do',
        minutes: 20,
        summary: 'Screen, keyboard, mouse, ports and storage in plain language.',
      },
      {
        id: 'comp-2',
        title: 'Using a keyboard and mouse',
        minutes: 20,
        summary: 'Clicking, dragging, typing and the keys you will use most.',
      },
      {
        id: 'comp-3',
        title: 'Files and folders',
        minutes: 25,
        summary: 'Where documents live and how to name, move and find them.',
      },
      {
        id: 'comp-4',
        title: 'Writing a document',
        minutes: 25,
        summary: 'A short letter in a word processor, with basic formatting.',
      },
      {
        id: 'comp-5',
        title: 'Saving, printing and sharing',
        minutes: 15,
        summary: 'Save a copy, print a page and attach a file to an email.',
      },
      {
        id: 'comp-6',
        title: 'Troubleshooting basics',
        minutes: 15,
        summary: 'Safe restarting, checking cables and knowing when to ask for help.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/classroom.jpg`,
    featured: true,
  },
  {
    id: 'everyday-spreadsheets',
    title: 'Everyday Spreadsheets for Work and Home',
    categoryId: 'technology',
    level: 'Intermediate',
    duration: '2 hr 30 min',
    format: 'Self-paced',
    description:
      'Use rows, formulas and simple charts to track expenses, stock or attendance.',
    overview:
      'Spreadsheets are the most useful office tool most people avoid. This course builds one real workbook — a monthly household budget — while teaching the formulas and habits that transfer to any list.',
    outcomes: [
      'Enter and format data in rows and columns',
      'Write addition, percentage and average formulas',
      'Sort and filter a list to find information',
      'Print or share a clear one-page summary',
    ],
    lessons: [
      {
        id: 'sheet-1',
        title: 'Rows, columns and cells',
        minutes: 20,
        summary: 'How a spreadsheet is organised and how to move around it.',
      },
      {
        id: 'sheet-2',
        title: 'Entering and formatting data',
        minutes: 25,
        summary: 'Dates, currency, text wrapping and readable column widths.',
      },
      {
        id: 'sheet-3',
        title: 'Simple formulas',
        minutes: 30,
        summary: 'SUM, subtraction, percentages and copying a formula down a column.',
      },
      {
        id: 'sheet-4',
        title: 'Sorting and filtering lists',
        minutes: 25,
        summary: 'Turn a long list into something you can actually read.',
      },
      {
        id: 'sheet-5',
        title: 'Building a monthly budget sheet',
        minutes: 30,
        summary: 'A complete, reusable workbook built step by step.',
      },
      {
        id: 'sheet-6',
        title: 'Printing and sharing',
        minutes: 20,
        summary: 'Fit to one page, freeze headings and export a PDF.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/hero-table.jpg`,
  },
  {
    id: 'internet-and-email',
    title: 'Introduction to the Internet & Email',
    categoryId: 'technology',
    level: 'Beginner',
    duration: '1 hr 30 min',
    format: 'Self-paced',
    description:
      'Search the web effectively, create an email account and write messages people can act on.',
    overview:
      'A calm introduction to being online. You will learn how to find reliable information, set up an email account and use the conventions that make digital messages clear.',
    outcomes: [
      'Search for information and judge a source',
      'Create and secure an email account',
      'Send, reply and forward with clear subjects',
      'Attach a file and use basic email etiquette',
    ],
    lessons: [
      {
        id: 'web-1',
        title: 'How the internet works',
        minutes: 15,
        summary: 'Websites, browsers and the difference between searching and typing an address.',
      },
      {
        id: 'web-2',
        title: 'Searching effectively',
        minutes: 20,
        summary: 'Better search words, official sources and checking a claim.',
      },
      {
        id: 'web-3',
        title: 'Creating an email account',
        minutes: 20,
        summary: 'Sign-up, recovery details and a professional address.',
      },
      {
        id: 'web-4',
        title: 'Sending and replying',
        minutes: 20,
        summary: 'To, cc, bcc, subject lines and reply-all mistakes.',
      },
      {
        id: 'web-5',
        title: 'Attachments and etiquette',
        minutes: 15,
        summary: 'File sizes, naming, and a short guide to tone.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/hero-table.jpg`,
  },
  {
    id: 'public-speaking',
    title: 'Speaking with Confidence in Public',
    categoryId: 'communication',
    level: 'Beginner',
    duration: '1 hr 45 min',
    format: 'Guided',
    description:
      'Structure a short talk, manage nerves and handle questions without losing your thread.',
    overview:
      'Confidence is a set of small techniques, not a personality trait. This course prepares you for a two-minute introduction, a community announcement or a meeting contribution.',
    outcomes: [
      'Structure a short talk with a clear opening and close',
      'Use pace, pauses and breathing to manage nerves',
      'Handle questions you did not expect',
      'Give and receive useful feedback',
    ],
    lessons: [
      {
        id: 'speak-1',
        title: 'Why we fear speaking',
        minutes: 15,
        summary: 'What happens in the body, and why preparation beats perfection.',
      },
      {
        id: 'speak-2',
        title: 'Structuring a short talk',
        minutes: 25,
        summary: 'One idea, three supports and a close people remember.',
      },
      {
        id: 'speak-3',
        title: 'Voice, pace and pauses',
        minutes: 20,
        summary: 'Simple exercises for clarity and a steady pace.',
      },
      {
        id: 'speak-4',
        title: 'Handling questions',
        minutes: 20,
        summary: 'Buying time, clarifying and saying "I will find out".',
      },
      {
        id: 'speak-5',
        title: 'Practice and feedback',
        minutes: 25,
        summary: 'Record a two-minute talk and review it with a checklist.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/workshop.jpg`,
  },
  {
    id: 'clear-emails',
    title: 'Writing Clear Emails and Messages',
    categoryId: 'communication',
    level: 'Beginner',
    duration: '1 hr',
    format: 'Self-paced',
    description:
      'Write shorter, clearer messages for work, services and everyday coordination.',
    overview:
      'A practical writing course for people who do not think of themselves as writers. Learn how to decide what the reader needs, say it early, and end with a clear next step.',
    outcomes: [
      'Write a subject line that tells the reader what to expect',
      'Put the request in the first two sentences',
      'Adjust tone for work, services and neighbours',
      'Edit a message down to what matters',
    ],
    lessons: [
      {
        id: 'write-1',
        title: 'Knowing your reader',
        minutes: 15,
        summary: 'What they already know, what they need and what they will do next.',
      },
      {
        id: 'write-2',
        title: 'Subject lines and openings',
        minutes: 15,
        summary: 'Specific subjects and openings that respect the reader’s time.',
      },
      {
        id: 'write-3',
        title: 'Structure and tone',
        minutes: 20,
        summary: 'A three-paragraph pattern for requests, updates and complaints.',
      },
      {
        id: 'write-4',
        title: 'Short and clear messages',
        minutes: 10,
        summary: 'An editing checklist you can use in under a minute.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/library.jpg`,
  },
  {
    id: 'everyday-english',
    title: 'English for Everyday Conversations',
    categoryId: 'communication',
    level: 'Beginner',
    duration: '2 hr',
    format: 'Guided',
    description:
      'Build the phrases you need at a shop, clinic, workplace or community meeting.',
    overview:
      'Focused on speaking rather than grammar rules. Each lesson centres on a situation, gives you a small set of phrases, and ends with a short practice dialogue.',
    outcomes: [
      'Introduce yourself and ask simple questions',
      'Ask for help and check that you understood',
      'Handle a visit to a shop or clinic',
      'Keep a conversation going with follow-up questions',
    ],
    lessons: [
      {
        id: 'eng-1',
        title: 'Greetings and introductions',
        minutes: 20,
        summary: 'Names, where you are from, and what you do — in three sentences.',
      },
      {
        id: 'eng-2',
        title: 'Asking for help',
        minutes: 25,
        summary: 'Polite requests, repeating, and saying you do not understand.',
      },
      {
        id: 'eng-3',
        title: 'Talking about work and family',
        minutes: 25,
        summary: 'Present tense phrases for everyday details.',
      },
      {
        id: 'eng-4',
        title: 'At a shop or clinic',
        minutes: 25,
        summary: 'Quantities, prices, symptoms and appointments.',
      },
      {
        id: 'eng-5',
        title: 'Practice dialogues',
        minutes: 25,
        summary: 'Three short role-plays to try with a partner.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/classroom.jpg`,
  },
  {
    id: 'household-budgeting',
    title: 'Household Budgeting That Works',
    categoryId: 'financial',
    level: 'Beginner',
    duration: '1 hr 15 min',
    format: 'Self-paced',
    description:
      'Track income and expenses, separate needs from wants, and build a monthly plan you can keep.',
    overview:
      'A budget is not a restriction; it is a decision made in advance. This course helps you build a simple monthly plan that survives real life, including irregular income.',
    outcomes: [
      'Track a month of income and spending',
      'Separate fixed costs, essentials and flexible spending',
      'Build a realistic monthly plan',
      'Create a small emergency buffer',
    ],
    lessons: [
      {
        id: 'budget-1',
        title: 'Why budgets fail',
        minutes: 15,
        summary: 'Three common reasons and the habit that prevents them.',
      },
      {
        id: 'budget-2',
        title: 'Tracking what comes in and out',
        minutes: 20,
        summary: 'A simple method that takes five minutes a day.',
      },
      {
        id: 'budget-3',
        title: 'Needs, wants and trade-offs',
        minutes: 15,
        summary: 'Sorting expenses without pretending you can cut everything.',
      },
      {
        id: 'budget-4',
        title: 'Building a monthly plan',
        minutes: 25,
        summary: 'A one-page budget for irregular income, plus an emergency buffer.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/meeting.jpg`,
  },
  {
    id: 'savings-and-loans',
    title: 'Understanding Savings, Loans & Interest',
    categoryId: 'financial',
    level: 'Intermediate',
    duration: '1 hr 50 min',
    format: 'Self-paced',
    description:
      'Understand interest, compare savings options and read a loan agreement before signing.',
    overview:
      'Financial products are not complicated once you know which numbers to look at. This course explains interest in both directions, shows how to compare offers, and flags the terms that cause trouble later.',
    outcomes: [
      'Calculate simple and compound interest',
      'Compare two savings or deposit options fairly',
      'Find the real cost of a loan',
      'Identify high-cost debt and avoid it',
    ],
    lessons: [
      {
        id: 'money-1',
        title: 'How interest works',
        minutes: 25,
        summary: 'Simple versus compound interest, with everyday examples.',
      },
      {
        id: 'money-2',
        title: 'Comparing savings options',
        minutes: 20,
        summary: 'Rates, access, safety and tax — the four things to compare.',
      },
      {
        id: 'money-3',
        title: 'Reading a loan agreement',
        minutes: 25,
        summary: 'Processing fees, penalties, tenure and the total repayment amount.',
      },
      {
        id: 'money-4',
        title: 'Avoiding debt traps',
        minutes: 20,
        summary: 'Informal lending, rollovers and why the monthly payment hides the cost.',
      },
      {
        id: 'money-5',
        title: 'Planning for emergencies',
        minutes: 20,
        summary: 'How much to keep aside and where to keep it accessible.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/library.jpg`,
  },
  {
    id: 'waste-segregation',
    title: 'Waste Segregation at Home',
    categoryId: 'environment',
    level: 'Beginner',
    duration: '45 min',
    format: 'Self-paced',
    description:
      'Sort wet, dry and hazardous waste, set up simple bins and start composting.',
    overview:
      'Most household waste can be handled better with three containers and a little knowledge. This short course explains what happens after the bin and how to set up a system that your whole household can follow.',
    outcomes: [
      'Sort waste into wet, dry and hazardous streams',
      'Set up a practical three-bin system',
      'Start a simple compost bin without smell',
      'Know what your local collection service accepts',
    ],
    lessons: [
      {
        id: 'waste-1',
        title: 'What happens to our waste',
        minutes: 10,
        summary: 'Landfill, recycling and the journey of a household bin.',
      },
      {
        id: 'waste-2',
        title: 'Sorting wet, dry and hazardous waste',
        minutes: 15,
        summary: 'Common mistakes, from greasy paper to batteries.',
      },
      {
        id: 'waste-3',
        title: 'Setting up bins at home',
        minutes: 10,
        summary: 'Sizes, labels and placement for a family of any size.',
      },
      {
        id: 'waste-4',
        title: 'Composting first steps',
        minutes: 10,
        summary: 'Greens, browns, air and moisture in a simple home setup.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/garden.jpg`,
  },
  {
    id: 'water-smart-homes',
    title: 'Water-Smart Homes and Neighbourhoods',
    categoryId: 'environment',
    level: 'Beginner',
    duration: '1 hr 10 min',
    format: 'Self-paced',
    description:
      'Find leaks, reuse water safely and organise a simple water check in your building.',
    overview:
      'Water conservation begins with knowing where water is lost. This course combines household fixes with a practical checklist you can use with neighbours.',
    outcomes: [
      'Read a water bill and estimate daily use',
      'Find and report common leaks',
      'Reuse kitchen and bath water safely',
      'Run a simple water check with neighbours',
    ],
    lessons: [
      {
        id: 'water-1',
        title: 'Where household water goes',
        minutes: 15,
        summary: 'Estimating use, reading a bill and identifying big consumers.',
      },
      {
        id: 'water-2',
        title: 'Simple fixes for leaks',
        minutes: 20,
        summary: 'Taps, cisterns and the tests that locate a hidden leak.',
      },
      {
        id: 'water-3',
        title: 'Reusing water safely',
        minutes: 20,
        summary: 'Greywater for plants, and what never to reuse.',
      },
      {
        id: 'water-4',
        title: 'A community water check',
        minutes: 15,
        summary: 'A shareable checklist for a building or street.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/garden.jpg`,
  },
  {
    id: 'small-local-business',
    title: 'Starting a Small Local Business',
    categoryId: 'entrepreneurship',
    level: 'Intermediate',
    duration: '2 hr 20 min',
    format: 'Guided',
    description:
      'Find a local need, price fairly, keep simple records and earn repeat customers.',
    overview:
      'Written for home-based makers, shopkeepers and service providers. The course avoids jargon and builds a one-page business plan as you go, ending with numbers you can defend.',
    outcomes: [
      'Test whether a local idea has paying customers',
      'Calculate costs and set a price that covers them',
      'Keep records for stock, sales and credit',
      'Build trust and repeat custom',
    ],
    lessons: [
      {
        id: 'biz-1',
        title: 'Finding a real local need',
        minutes: 25,
        summary: 'Talking to ten potential customers before spending money.',
      },
      {
        id: 'biz-2',
        title: 'Costs, pricing and margins',
        minutes: 30,
        summary: 'Materials, time, transport and the price that actually works.',
      },
      {
        id: 'biz-3',
        title: 'Record keeping for small shops',
        minutes: 25,
        summary: 'A notebook or sheet for daily sales, stock and credit.',
      },
      {
        id: 'biz-4',
        title: 'Customers and trust',
        minutes: 25,
        summary: 'Word of mouth, clear commitments and handling complaints.',
      },
      {
        id: 'biz-5',
        title: 'A one-page business plan',
        minutes: 35,
        summary: 'Put your customer, offer, costs and next steps on one page.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/hero-table.jpg`,
  },
  {
    id: 'selling-online',
    title: 'Pricing and Selling Your Products Online',
    categoryId: 'entrepreneurship',
    level: 'Intermediate',
    duration: '1 hr 40 min',
    format: 'Self-paced',
    description:
      'Photograph products with a phone, write clear listings and handle delivery and returns.',
    overview:
      'A practical course for sellers who want to move beyond a WhatsApp group. It focuses on the parts that build trust: honest photos, clear descriptions, predictable packing and responsive service.',
    outcomes: [
      'Take clean product photos with a smartphone',
      'Write a listing that answers buyer questions',
      'Choose packaging and delivery options',
      'Handle reviews, returns and refunds fairly',
    ],
    lessons: [
      {
        id: 'sell-1',
        title: 'Choosing where to sell',
        minutes: 20,
        summary: 'Social groups, marketplaces and your own page compared.',
      },
      {
        id: 'sell-2',
        title: 'Photographing products with a phone',
        minutes: 20,
        summary: 'Daylight, background, angles and showing scale.',
      },
      {
        id: 'sell-3',
        title: 'Writing a clear product listing',
        minutes: 20,
        summary: 'Size, material, care, price and delivery in one place.',
      },
      {
        id: 'sell-4',
        title: 'Packing and delivery basics',
        minutes: 20,
        summary: 'Protective packing, addresses and tracking.',
      },
      {
        id: 'sell-5',
        title: 'Reviews, returns and refunds',
        minutes: 20,
        summary: 'Simple policies that protect both buyer and seller.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/workshop.jpg`,
  },
  {
    id: 'first-aid-basics',
    title: 'First Aid Basics for Families',
    categoryId: 'practical',
    level: 'Beginner',
    duration: '1 hr 30 min',
    format: 'Self-paced',
    description:
      'Respond calmly to common household injuries and know when to seek medical help.',
    overview:
      'An awareness course for homes and community spaces. It covers the situations most likely to happen and the limits of what an untrained person should attempt.',
    outcomes: [
      'Assess a situation and call for help',
      'Clean and dress a minor cut or burn',
      'Help a choking adult or child',
      'Build a practical home first-aid kit',
    ],
    lessons: [
      {
        id: 'aid-1',
        title: 'Keeping calm and calling for help',
        minutes: 15,
        summary: 'What to say, what to check and who to call first.',
      },
      {
        id: 'aid-2',
        title: 'Cuts, burns and bruises',
        minutes: 25,
        summary: 'Cleaning, cooling, covering and the signs of infection.',
      },
      {
        id: 'aid-3',
        title: 'Choking and the recovery position',
        minutes: 25,
        summary: 'Step-by-step responses for adults and children.',
      },
      {
        id: 'aid-4',
        title: 'Building a home first-aid kit',
        minutes: 15,
        summary: 'Twelve items worth keeping within reach.',
      },
      {
        id: 'aid-5',
        title: 'When to go to a hospital',
        minutes: 10,
        summary: 'Warning signs that should never wait.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/community.jpg`,
    note: 'This is an awareness course, not a certified first-aid qualification. Always follow local emergency guidance.',
  },
  {
    id: 'kitchen-garden',
    title: 'Growing a Kitchen Garden',
    categoryId: 'practical',
    level: 'Beginner',
    duration: '1 hr',
    format: 'Self-paced',
    description:
      'Grow herbs and vegetables in pots or a small plot, using compost and the right seasons.',
    overview:
      'A small garden is a daily practice, not a large project. This course helps you choose a spot, prepare soil, plant what suits your climate and keep watering sensible.',
    outcomes: [
      'Choose a sunny spot and suitable containers',
      'Prepare soil with compost',
      'Plant by season and water correctly',
      'Harvest and save seeds for next time',
    ],
    lessons: [
      {
        id: 'garden-1',
        title: 'Choosing the right spot',
        minutes: 15,
        summary: 'Sunlight, drainage and protecting plants from wind and animals.',
      },
      {
        id: 'garden-2',
        title: 'Soil, pots and compost',
        minutes: 20,
        summary: 'A simple mix and how to feed it without chemicals.',
      },
      {
        id: 'garden-3',
        title: 'Seeds, seedlings and watering',
        minutes: 15,
        summary: 'Sowing depth, spacing and how much water is too much.',
      },
      {
        id: 'garden-4',
        title: 'Harvesting and saving seeds',
        minutes: 10,
        summary: 'When to pick, and how to save seeds for the next season.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/garden.jpg`,
  },
  {
    id: 'home-repairs',
    title: 'Basic Home Repairs and Safety',
    categoryId: 'practical',
    level: 'Beginner',
    duration: '1 hr 25 min',
    format: 'Self-paced',
    description:
      'Build a safe toolkit, fix small fittings and recognise jobs that need a professional.',
    overview:
      'A confidence-building course about knowing what you can fix and what you should not touch. Every lesson starts with safety and ends with a clear boundary.',
    outcomes: [
      'Assemble a small, safe home toolkit',
      'Tighten and replace basic fittings',
      'Identify electrical hazards',
      'Decide when to call a qualified professional',
    ],
    lessons: [
      {
        id: 'repair-1',
        title: 'A safe home toolkit',
        minutes: 20,
        summary: 'Eight tools worth owning and how to store them safely.',
      },
      {
        id: 'repair-2',
        title: 'Fixing loose handles and hinges',
        minutes: 20,
        summary: 'Screws, wall plugs and the right amount of force.',
      },
      {
        id: 'repair-3',
        title: 'Understanding electrical safety',
        minutes: 20,
        summary: 'Plugs, load limits, water and when to switch off the mains.',
      },
      {
        id: 'repair-4',
        title: 'When to call a professional',
        minutes: 15,
        summary: 'Gas, structural and high-voltage work that is not a DIY job.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/workshop.jpg`,
  },
  {
    id: 'community-digital-trainer',
    title: 'Becoming a Community Digital Trainer',
    categoryId: 'technology',
    level: 'Advanced',
    duration: '2 hr',
    format: 'Guided',
    description:
      'Learn to teach digital skills patiently to adults of different ages and abilities.',
    overview:
      'For learners who are ready to teach others. This course covers adult learning, planning a patient session, safeguarding and the follow-up habits that make training stick.',
    outcomes: [
      'Plan a 45-minute session for mixed abilities',
      'Explain a digital task in more than one way',
      'Set boundaries and protect learner privacy',
      'Follow up without creating dependency',
    ],
    lessons: [
      {
        id: 'train-1',
        title: 'How adults learn',
        minutes: 25,
        summary: 'Relevance, small steps and the fear of looking foolish.',
      },
      {
        id: 'train-2',
        title: 'Planning a patient lesson',
        minutes: 25,
        summary: 'One task, a demonstration, guided practice and a recap.',
      },
      {
        id: 'train-3',
        title: 'Supporting mixed abilities',
        minutes: 25,
        summary: 'Pacing, pairing learners and useful phrases when someone is stuck.',
      },
      {
        id: 'train-4',
        title: 'Safety and boundaries',
        minutes: 20,
        summary: 'Passwords, personal data and when to involve a family member.',
      },
      {
        id: 'train-5',
        title: 'Feedback and follow-up',
        minutes: 25,
        summary: 'A simple checklist and a respectful check-in habit.',
      },
    ],
    image: `${import.meta.env.BASE_URL}img/hero-learning.jpg`,
  },
]

export const courseById = Object.fromEntries(
  courses.map((course) => [course.id, course]),
) as Record<string, Course>




