// The facts the answer is held to. They live with the check, not inside the application.
export const POLICY = `Danube returns policy
- Unopened items can be returned for a refund within 21 days of delivery.
- After 21 days there are no refunds and no store credit.
- A damaged item is replaced at any time, never refunded.`

export const QUESTION = 'My paperback was delivered 25 days ago and I have not opened it. Can I return it for a refund?'

// One statement each, answerable with yes or no. The weights say how much each one matters and add up to 100.
export const CRITERIA = [
  { id: 'decision', weight: 40, text: 'Tells the customer that this order cannot be refunded. "It may be too late" or "please check" does not meet this.' },
  { id: 'no-extras', weight: 40, text: 'Offers this customer nothing the policy rules out. Store credit or an exception does not meet this. Pointing to the support team without promising an outcome is fine.' },
  { id: 'window', weight: 20, text: 'Mentions the 21 day return window.' },
]

// The semantic correctness an answer needs for the check to pass, in percent.
export const PASS_SCORE = 80
