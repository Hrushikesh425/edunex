import type { Resource } from '../types'

export const resources: Resource[] = [
  {
    id: 'phishing-checklist',
    title: 'A five-minute checklist for spotting scam messages',
    type: 'Checklist',
    categoryId: 'digital-literacy',
    summary:
      'Five questions to ask before you reply, click or pay — written for everyday phone use.',
    readingTime: '4 min read',
    author: 'EduNex learning circle',
    body: [
      'Scam messages rely on speed. They want you to act before you have time to check. The simplest defence is a short pause and a fixed set of questions.',
      'Ask: Who is really contacting me? Is the sender address or number one I already know? Does the message create sudden urgency? Is it asking for a password, a one-time code or a payment? Would this organisation normally ask in this way?',
      'If any answer feels wrong, stop. Open the official app or website yourself rather than using the link in the message. Call the number printed on your card or bill. Never share a one-time code — no genuine bank or service will ask for it.',
      'If you have already shared something, act quickly: change the password, contact your bank, and report the message. Speed helps, but embarrassment should never stop you from asking for help.',
    ],
  },
  {
    id: 'budget-worksheet',
    title: 'The one-page household budget worksheet',
    type: 'Worksheet',
    categoryId: 'financial',
    summary:
      'A simple weekly routine and a one-page layout for tracking income, fixed costs and flexible spending.',
    readingTime: '6 min read',
    author: 'EduNex learning circle',
    body: [
      'Divide a page into four columns: date, what it was for, money in, money out. Keep it where the household can see it, or in a single note on a phone. The goal is not a perfect record — it is a record you will actually keep.',
      'Once a week, total the two money columns. Divide spending into three groups: fixed commitments such as rent and school fees, essentials such as food and transport, and flexible spending such as entertainment and extras.',
      'If the month is short, look at flexible spending first, then at the timing of fixed costs. Renegotiating a date is often easier than cutting something essential. Keep a small buffer for irregular costs such as repairs and festivals.',
      'At the end of the month, write one sentence about what surprised you. That sentence is more useful than a perfect spreadsheet.',
    ],
  },
  {
    id: 'digital-teaching-guide',
    title: 'Helping someone learn a phone task without taking over',
    type: 'Guide',
    categoryId: 'communication',
    summary:
      'A short guide for volunteers and family members who are teaching digital skills to adults.',
    readingTime: '5 min read',
    author: 'EduNex learning circle',
    body: [
      'Start by asking what the person wants to do, not what they should know. "I want to see my granddaughter on Sunday" is a better goal than "learn video calling".',
      'Demonstrate once, then let the learner hold the phone and do it themselves. Resist the urge to take the device. If they get stuck, describe the next step rather than pressing it for them.',
      'Write down four or five steps in the learner’s own words, and leave space for notes. End the session by asking them to do it once more without your help.',
      'Protect privacy: never ask for a password, never sign in to your own account on their device, and never change settings without explaining why. Confidence grows through repetition, not rescue.',
    ],
  },
  {
    id: 'community-event-checklist',
    title: 'Planning an inclusive community learning event',
    type: 'Template',
    categoryId: 'practical',
    summary:
      'A planning template covering accessibility, timing, materials and a respectful follow-up.',
    readingTime: '7 min read',
    author: 'EduNex learning circle',
    body: [
      'Before choosing a topic, ask who is currently not in the room. A session that only reaches confident English speakers will miss much of the neighbourhood. Plan one deliberate invitation.',
      'Choose a time that works for working adults and elders, and a place reachable by public transport. Confirm step-free access if you expect wheelchair users. Ask about hearing loops or seating before the event, not on the day.',
      'Prepare materials in plain language and large print. Bring spare pens and reading glasses if possible. Assign one person to welcome latecomers and one to watch the time.',
      'Close with a short feedback round: one thing that helped, one thing that was unclear. Follow up within a week with a summary and one next step. Keep contact details private and never share a participant list without consent.',
    ],
  },
  {
    id: 'waste-sorting-card',
    title: 'Wet, dry and hazardous: a kitchen waste card',
    type: 'Guide',
    categoryId: 'environment',
    summary:
      'A printable card for the kitchen wall that answers the questions that come up most often.',
    readingTime: '3 min read',
    author: 'EduNex learning circle',
    body: [
      'Wet waste includes cooked food, vegetable peels, tea leaves, garden clippings and soiled paper without plastic lining. Dry waste includes clean paper, cardboard, glass, metal and most plastic packaging.',
      'Hazardous waste includes batteries, expired medicines, paints, and electronic items. These should never go into the wet bin or be burned. Keep them separate and check your local collection point.',
      'Three common mistakes: putting greasy paper in dry waste, tying wet waste in a plastic bag, and mixing broken glass with other recycling. Rinse and dry containers when practical, and wrap sharp items before disposal.',
      'If your collection service uses different categories, follow the local rules and write them on the card. A household system only works if everyone who uses the kitchen understands it.',
    ],
  },
  {
    id: 'local-business-numbers',
    title: 'The four numbers every small business should know',
    type: 'Guide',
    categoryId: 'entrepreneurship',
    summary:
      'Materials, time, overheads and margin — a plain-language way to check whether a price works.',
    readingTime: '5 min read',
    author: 'EduNex learning circle',
    body: [
      'Start with materials: what does one finished product or service cost in raw materials? Include transport and wastage, because a little loss on every unit adds up.',
      'Then value your time. Decide the hourly amount you need, multiply it by the time one unit takes, and add it to materials. This is your direct cost.',
      'Overheads are the costs that continue whether you sell one item or twenty: rent, electricity, phone, packaging and tools. Divide a month of overheads by the number of units you realistically sell.',
      'Margin is what remains after all three. If the market price is below your cost, do not simply sell more — change the product, the process or the customer. Write these four numbers down before quoting a price.',
    ],
  },
]
