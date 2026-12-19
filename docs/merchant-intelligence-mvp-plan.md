# Continuous Merchant Intelligence MVP Plan

## Product intent

Build a provider-agnostic SaaS platform for payment providers and merchants of record (MoRs). It helps their teams spot when a merchant's publicly observable business appears to move beyond its approved profile and provider-managed guardrails. The first product priority is an evidence-backed risk review. In-guardrail expansion signals can also create lower-priority growth prompts.

The platform is used only by the provider or MoR and its staff. Merchants do not log in, use a dashboard, or supply ongoing data. Merchant context arrives through provider-side backend connections to approved onboarding and account records. The MVP starts with India-focused provider rules and supports both payment-aggregator (PA) and MoR relationship models in its data model. The market-specific rule layer should be configurable so the core monitoring workflow can later support other markets. This is an intelligence and case-routing product. It does not perform KYC or make provider risk decisions.

## MVP decisions

| Area | MVP direction |
| --- | --- |
| Product wedge | Risk monitoring first, with growth intelligence represented as a secondary case outcome |
| Market | India-first rules, provider-agnostic technical foundation |
| Provider relationship | Support PA/submerchant and MoR/supplier relationships, recording each party's role explicitly |
| Minimum seed | Provider merchant ID and merchant domain |
| Onboarding | Read the provider's approved merchant record. Do not replace its KYC or onboarding process |
| Public entity graph | Discover company, founder, profile, and related-company candidates. Require provider confirmation before monitoring a candidate association |
| Guardrails | Product default template, versioned and copied at onboarding. Provider admins can edit the template for new merchants and apply per-merchant overrides |
| Public evidence | Website, product and policy changes, company and leadership activity, company job posts, and public founder activity where available |
| Payment data | Optional transaction, refund, and dispute enrichment. The public/domain signal flow can launch without it |
| Case destination | Design an integration boundary for the provider risk or CRM system. Use a prototype case view or simulated connector first, with no live CRM integration in the MVP |

## Users and product surfaces

The only product users are provider/MoR-side staff, such as risk reviewers, compliance or operations teams, relationship managers, and provider administrators. The merchant is the subject of monitoring, not a user of this platform. Do not create a merchant portal, merchant dashboard, or ongoing merchant data-entry flow.

The provider-side SaaS experience has four table-first pages. Each page uses searchable, filterable rows with inline edits where appropriate and a row detail view for supporting information.

1. **Connections and merchants** — Show the CRM/backend connection status and new merchant records arriving from provider onboarding. Each row contains the provider merchant ID, approved domain, available business name/profile, record source, and identity-mapping status. The minimum identity-mapping inputs are the stable provider merchant ID and domain. Let provider staff edit imported values and select **Approve** to approve the record for monitoring setup. This approval is not KYC or a risk decision. Keep any discovered founder or related-company identities as candidates until separately confirmed.
2. **Guardrails** — Show a row for each merchant with its active provider template and current merchant-specific boundaries. Let provider administrators edit guardrails for that merchant, including business model, products/categories, markets, and domains when supplied. Make inherited template values and overrides clear.
3. **Monitoring** — Show the merchant, company, founder, and confirmed related-company spectrum with each entity's relationship, confirmation status, observed activity, relevant guardrail, and current status. Surface potential deviations and in-guardrail expansion. Update near real time when the source supports it. Show last-observed and last-checked timestamps when collection is periodic. Unconfirmed candidates stay outside active monitoring.
4. **Flags and cases** — Show risk flags, growth prompts, and verification cases in a prioritized table. Include merchant, changed signal, priority, evidence/source, review status, suggested next step, and CRM sync status. The row detail view shows the evidence and why it matters. Cases route to the provider's risk/CRM system when connected.

Keep provider data and cases tenant-isolated. The prototype may simulate backend imports and CRM delivery, but should make the provider-side integration contract clear.

## Fundamental product flow

### 1. Start from the approved provider record

Import new merchant records from the provider's backend using the stable merchant/account ID and approved domain. The domain is the minimum merchant seed. Import the approved business description, products or services, and provider-defined context when present. The provider remains the source of truth for the approved record. Provider staff can correct mapped values in the Connections and merchants table and approve the mapping to start monitoring setup. No merchant-facing flow is needed to collect this information.

The provider may supply company or founder identifiers already held in its records. If those are unavailable, use the domain and available company information to find candidate entities. A public-profile match is a candidate association, not proof of identity or ownership.

### 2. Resolve and confirm associated entities

Use Crustdata public-company, people, job, and social signals to suggest a company, founder profiles, founder accounts, and other companies associated with those founders. Present candidates with their evidence and confidence. A provider reviewer confirms or rejects each association before it enters monitoring. Keep the source and confirmation history with each relationship.

### 3. Apply provider guardrails

Copy the current provider template when a merchant is enrolled, then allow provider-only per-merchant overrides. Guardrails describe the merchant's approved business boundaries, such as business model, products, categories, markets, and known domains where the provider has supplied that information.

Guardrail evaluation compares observed evidence with the approved profile. It does not silently rewrite the approved profile. Guardrail rollout and migration behavior are outside the current MVP flow.

### 4. Collect and normalize signals

Use the source and cadence appropriate to each signal type.

| Signal | Initial collection approach | Notes |
| --- | --- | --- |
| Website, products, and policies | Separate website-change monitoring source, represented behind an adapter | Daily snapshots are a reasonable prototype default. Crustdata is not assumed to provide website-change detection |
| Company, people, jobs, and public social activity | Crustdata APIs and Watcher capabilities where available | Use event-driven updates where supported and periodic API refreshes otherwise. Cadence should be configurable |
| Transactions, refunds, and disputes | Optional provider data connector | Enriches prioritization and context. The public/domain flow must work without it |
| Provider merchant profile and CRM/risk case | Provider connector boundary | Import approved records and eventually write cases into the provider's system. Simulate this boundary in the prototype |

Normalize collected items into evidence records with the observed value, source, source URL or identifier, observation time, collection time, and any available confidence or change context. Preserve provenance so a reviewer can inspect the evidence behind every finding.

### 5. Evaluate against profile and guardrails

For each new or changed signal, associate it with the confirmed merchant, company, or founder entities it concerns. Compare it with the approved profile and active guardrails. The evaluator should distinguish:

- **Potential risk deviation** when evidence suggests activity outside the provider's approved boundaries. Prioritize this for risk review.
- **Growth or expansion signal** when the business appears to be scaling or entering an adjacent area while remaining within guardrails. Route this as a lower-priority relationship-manager prompt.
- **Needs verification** when identity, association, or evidence is ambiguous. Ask the provider to review instead of treating the public signal as verified fact.

Signals such as hiring or a founder post can be meaningful indicators of direction, but they need context and evidence. A public association can prompt an ownership or identity check. It cannot complete that check.

### 6. Create an evidence-backed case

Each case should include the merchant and party roles, what changed, the supporting evidence and provenance, the relevant approved profile or guardrail, why the change may matter, confidence or uncertainty, priority, and a suggested next step. The provider's reviewer decides whether to request information, investigate, change a risk status, or take any merchant action.

The product should provide a future case-sink interface for provider risk and CRM systems, such as an API or webhook-based connector with external case IDs and status synchronization. In the prototype, demonstrate the integration boundary using sample Razorpay-like PA and Dodo-like MoR records. Clearly label provider data and case delivery as sample or simulated. Do not imply that either provider is currently connected.

## Party relationships

Keep the monitored business and its role explicit instead of assuming every provider relationship has the same seller structure.

- **PA/submerchant model** — The merchant sells to the buyer. The PA facilitates payment and settlement. The monitored party is the merchant/submerchant whose approved profile is held by the provider.
- **MoR/supplier model** — The MoR sells to the buyer and pays a supplier. The monitored party may be the MoR, the supplier, or both according to the provider's risk responsibility and approved record. Store the role of each party and the relationship between them.

The RBI PA direction is a market-specific regulatory reference. Whether an MoR's actual activities fall within the PA definition depends on its activities, not the label it uses. The product should make market and relationship configuration explicit and avoid presenting a product classification as legal advice. [RBI Master Direction on Payment Aggregators](https://rbi.org.in/Scripts/BS_ViewMasterDirections.aspx?Id=12896)

## Boundaries and non-goals

- Do not conduct or attest KYC, verify beneficial ownership, or treat public-profile matches as verified identity.
- Do not automatically change the provider's approved profile or merchant status.
- Do not make final risk, compliance, underwriting, or merchant-action decisions.
- Do not require payment/refund/dispute integration for the first public/domain signal flow.
- Do not build live Razorpay, Dodo, or CRM integrations as part of the prototype. Keep realistic connector contracts and clearly mark simulated behavior.
- Do not assume Crustdata provides website monitoring. Keep website detection as a separate source adapter.
- Defer growth-led product prioritization and detailed UI design until the fundamental risk-review flow and target market/product direction are validated.

## Validation criteria

The MVP concept is ready to move toward fast execution when a walkthrough demonstrates that:

1. A provider backend can import a new merchant using a stable provider record and domain, and provider staff can edit and approve its identity mapping in the table.
2. Related companies and founder profiles appear as unconfirmed candidates until a provider reviewer confirms them.
3. A provider template and merchant override determine which evidence is inside or outside the guardrail.
4. A changed website or public company signal can create a risk case with traceable evidence and a useful reviewer next step.
5. An in-guardrail expansion signal can be represented as a separate growth prompt.
6. PA/submerchant and MoR/supplier relationships are both understandable without conflating who sells, who supplies, and who processes payment.
7. Optional payment data can enrich a case without blocking public/domain monitoring.
8. The provider remains responsible for KYC, ownership verification, risk decisions, and merchant actions.
9. The prototype shows how cases could reach a provider risk/CRM system while accurately labeling all simulated integrations.
10. Only provider/MoR-side staff access the platform. Merchant records enter through a provider-side backend connection, and monitoring continues without merchant interaction.

## Reference points

- [Dodo Payments verification process](https://docs.dodopayments.com/miscellaneous/verification-process)
- [Dodo Payments review and monitoring policy](https://docs.dodopayments.com/miscellaneous/review-monitoring-policy)
- [Razorpay business website details](https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details)
- [Razorpay webhooks](https://razorpay.com/docs/webhooks)
- [Crustdata API specifications](https://github.com/crustdata/openAPI-specifications)
- [Crustdata Watcher](https://crustdata.com/apis/watcher)
- [Crustdata Company Data API](https://crustdata.com/company-data-api)

## Flow diagrams

These four diagrams describe connected views of the same MVP. The monitoring flow shows the decision path. The data and integration flow shows system boundaries. The provider SaaS flow shows the operator-facing surfaces. The PA/MoR diagram explains party roles independently of the product architecture.

They are coherent with the plan. The data and integration view and provider SaaS view overlap intentionally. One describes connectors and services, while the other describes who uses the product and what they do there. All prototype connectors use sample or simulated data. Dotted connections are optional or future integrations. Monitoring status should show the last check and source cadence rather than imply guaranteed real-time coverage.

### 1. Monitoring flow

```mermaid
flowchart LR
  subgraph Enrollment
    A[Provider backend record<br/>Merchant ID and approved domain] --> B[Create monitored merchant]
    B --> C[Find company and founder candidates<br/>with supporting public evidence]
    C --> D{Provider confirms association?}
    D -->|Confirm| E[Add confirmed entities to watchlist]
    D -->|Reject| F[Keep candidate unmonitored]
    G[Provider guardrail template] --> H[Copy to merchant<br/>Add provider-only overrides]
  end

  subgraph Continuous monitoring
    E --> I[Collect public signals<br/>at source-appropriate cadence]
    I --> J[Compare evidence with approved profile and guardrails]
    H --> J
    K[Optional payment, refund, and dispute data] -. Enrichment .-> J
    J --> L{Review outcome}
    L --> M[Potential risk deviation]
    L --> N[In-guardrail growth prompt]
    L --> O[Needs verification]
    M --> P[Evidence-backed provider case]
    N --> P
    O --> P
    P --> Q[Provider reviewer decides next step]
  end
```

### 2. Data and integration flow

```mermaid
flowchart LR
  subgraph Provider systems
    A[Approved onboarding and account records]
    B[Provider guardrail template]
    C[Optional transaction, refund, and dispute data]
    D[Provider risk or CRM system]
  end

  subgraph Signal sources
    E[Crustdata adapter<br/>Company, people, jobs, public activity]
    F[Website monitoring adapter]
  end

  subgraph Intelligence services
    G[Provider backend connector<br/>Sample or simulated in prototype]
    H[Tenant and merchant records]
    I[Evidence normalization and provenance]
    J[Guardrail evaluator<br/>India-first, PA/MoR-aware]
    K[Prioritized case service]
  end

  subgraph Provider/MoR SaaS
    L[Connections and merchant records]
    M[Guardrails]
    N[Monitoring status]
    O[Flags and cases]
  end

  A --> G --> H
  B --> M
  E --> I
  F --> I
  C -. Optional enrichment .-> I
  H --> J
  I --> J
  M --> J
  J --> K
  H --> L
  K --> N
  K --> O
  O -. Future API or webhook<br/>simulated in prototype .-> D
```

Crustdata and website-monitoring connections are source adapters in the prototype architecture. Their inclusion does not imply that a live connection is already configured.

### 3. PA and MoR party roles

```mermaid
flowchart LR
  subgraph PA or submerchant relationship
    Buyer1[Buyer] -->|Buys from| Merchant[Merchant or submerchant]
    Buyer1 -->|Pays for purchase| PA[Payment aggregator]
    PA -->|Settles collected funds| Merchant
    Merchant -->|Delivers product or service| Buyer1
  end

  subgraph Merchant of record relationship
    Buyer2[Buyer] -->|Buys from and pays| MoR[Merchant of record]
    MoR -->|Checkout payment| PSP[Payment provider]
    PSP -->|Processes and settles| MoR
    MoR -->|Pays supplier proceeds| Supplier[Product supplier]
    Supplier -->|Delivers product or service| Buyer2
  end
```

The monitored party follows the provider's approved record and risk responsibility. In the PA flow this is generally the merchant/submerchant record. In the MoR flow it may be the MoR, supplier, or both. Store the role and relationship explicitly.

### 4. Provider-side SaaS flow

```mermaid
flowchart LR
  subgraph Existing provider onboarding
    Merchant[Merchant] -->|Participates in provider onboarding| Onboarding[Provider onboarding]
    Onboarding --> Record[Approved merchant record<br/>ID, domain, business profile]
  end

  subgraph Public and provider signals
    Crustdata[Crustdata public signals]
    Website[Website monitoring source]
    Payments[Optional payment data]
  end

  subgraph Provider/MoR SaaS platform
    SaaS[Provider-only intelligence platform]
    Connections[Connections and merchant records]
    Guardrails[Guardrails]
    Monitoring[Monitoring status<br/>Recent activity and last checked]
    Cases[Flags and cases<br/>Evidence, priority, review state]
    SaaS --> Connections
    SaaS --> Guardrails
    SaaS --> Monitoring
    SaaS --> Cases
  end

  Record -->|Backend import<br/>sample or simulated in prototype| SaaS
  Crustdata --> SaaS
  Website --> SaaS
  Payments -. Optional enrichment .-> SaaS
  Staff[Provider/MoR staff] <--> Connections
  Staff <--> Guardrails
  Staff <--> Monitoring
  Staff <--> Cases
  Cases -. Future risk or CRM sync<br/>simulated in prototype .-> CRM[Provider risk or CRM system]
```

The merchant takes part only in the provider's existing onboarding flow. The intelligence platform imports the resulting approved record from the provider backend. Merchants do not log in or provide ongoing input.
