# Continuous Merchant Account Intelligence for Payment Providers

## How Online Payments Work

When someone buys from a business online, a payment provider helps that business accept the customer’s payment. A payment aggregator is one kind of provider. It facilitates payments for businesses and settles the collected funds to them.

Before a business starts using the service, the provider onboards it and reviews what it does, what it sells and where it sells. In payments, a business using the provider’s service is called a **merchant**.

## The Problem

The provider’s approved view of a merchant can become outdated. Over time, the merchant’s website, products, policies, company, leadership, or payment behavior may change. Those changes can signal risk that needs review or growth worth investigating.

Payment-network and regulatory guidance reflect why ongoing monitoring matters. [Visa’s acquirer standards](https://usa.visa.com/dam/VCOM/download/merchants/visa-acceptance-risk-standards.pdf) describe ongoing merchant monitoring, and [RBI’s Payment Aggregator Directions](https://rbi.org.in/SCRIPTS/NotificationPreVersion.aspx?Histid=361&id=12896) address monitoring transactions against a merchant’s business profile.

## How We’re Approaching It

We’re building an intelligence layer that connects three views of a merchant: its domain, its company and its founder.

### Onboarding and Guardrails

Onboarding establishes the starting identity map. The minimum inputs are the merchant’s domain, company name and founder name. Public profile links or other identifiers can help match the company and founder to their public accounts and other associated companies.

The provider’s approved profile becomes the baseline for monitoring. Default guardrails can be edited by the provider’s team to reflect what should be considered in scope for that provider and merchant.

Publicly verifiable signals can support a review or prompt an ownership check. They do not, by themselves, verify that a person owns an account or company.

### Ongoing Signals and Integrations

Monitoring compares new signals with the approved profile and its guardrails. Sources may include:

- Merchant domains, websites, products and policies
- Public company and leadership activity
- Job posts and public social activity
- Provider transaction, refund and dispute data
- The provider’s merchant record and CRM

The collection method can depend on the source. Some signals may support watchers, while others may be better suited to scheduled checks.

## Risk

When signals suggest a possible deviation from the approved business profile or guardrails, the product creates an evidence-backed case for a risk reviewer. The case should explain what changed, where the evidence came from, why it may matter and what the reviewer could do next.

## Growth

Signals such as new products, hiring, or organizational expansion can prompt a relationship manager to investigate or follow up with the merchant.

## Case Output and Integrations

Each prioritized merchant case brings together the change, its evidence, why it may matter and a suggested next step for the relevant reviewer.

Provider payment data and CRM integrations can add context to a case. When a relevant data source is not connected, the product should make the integration need visible.
