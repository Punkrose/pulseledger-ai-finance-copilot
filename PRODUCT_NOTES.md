# Product Notes

## Design direction

PulseLedger uses a premium fintech visual style: light background, deep navy typography, purple interaction color, sharp cards, chart-like accents, and blue-tinted shadows.

It should feel different from the previous projects:

- not an emergency command center
- not a memory vault
- not a dark agent dashboard
- not a proof timeline

The product should look like a trusted finance tool that still feels modern and AI-native.

## Key user scenarios

1. A user forgot about multiple free trials that became paid subscriptions.
2. A monthly bill increased silently and the user did not notice.
3. Several bills are scheduled right before payday, creating overdraft risk.
4. A user wants simple savings actions without building a spreadsheet.
5. A household wants to understand monthly cash runway and recurring leaks.

## Safety principles

- Do not pretend to be a financial advisor.
- Explain recommendations in plain language.
- Show estimated savings separately from confirmed savings.
- Avoid shame-based messaging.
- Let users verify or ignore every recommendation.
- Keep financial data privacy as a core product principle.

## Future features

- Bank and card transaction import.
- Subscription cancellation assistant.
- Bill timing optimizer.
- Shared household budget view.
- Cashflow forecast calendar.
- Negotiation scripts for bills.
- Savings verification after cancellation.
- Privacy-first local mode.

## Example insight object

```json
{
  "type": "duplicate_subscription",
  "merchant_group": "design_tools",
  "monthly_cost": 38,
  "confidence": 0.91,
  "explanation": "Two overlapping design tools billed this week and one has not been used in 45 days.",
  "recommended_action": "Cancel or pause the unused tool",
  "estimated_savings_monthly": 19
}
```
