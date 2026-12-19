const STORAGE_KEY = 'contextcon-merchant-intelligence-session-v1';

const iconPaths = {
  logo: '<path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5"/><path d="M12 7.5a4.5 4.5 0 1 0 4.5 4.5"/><path d="M12 11.5a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1Z"/><path d="M14.5 3.8h5.7v5.7"/>',
  merchants: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17M8 13h3M8 16h7"/>',
  shield: '<path d="M12 3 19 6v5.2c0 4.4-2.8 7.8-7 9.8-4.2-2-7-5.4-7-9.8V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
  pulse: '<path d="M3 12h4l2.2-6 4.2 12 2.2-6H21"/>',
  cases: '<path d="M5 7.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"/><path d="M9 7.5V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2.5M3 12h18M10 12v2h4v-2"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.7 9a7 7 0 0 1 11.8-2L20 12M4 12l2.5 5a7 7 0 0 0 11.8-2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  edit: '<path d="m14 5 5 5M4 20l4.2-.8L19 8.4 15.6 5 4.8 15.8 4 20Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  users: '<path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM22 20v-1.5a4 4 0 0 0-3-3.9M16.5 3.6a3.5 3.5 0 0 1 0 6.8"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
};

const icon = (name, extra = '') => `<svg ${extra} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || ''}</svg>`;

function agoIso(minutes) {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

function baseData() {
  return {
    merchants: [
      {
        id: 'merchant-1042', providerId: 'merchant_1042', name: 'Saffron Leaf Foods', legalName: 'Saffron Leaf Foods Private Limited', domain: 'saffronleaf.in', relationship: 'Merchant', source: 'Provider onboarding', crmSystem: 'Salesforce', crmStatus: 'Record mapped', crmRecordId: 'record_1042', mappingStatus: 'Needs approval', status: 'pending', initials: 'SL', hue: 'green', business: 'Packaged foods and pantry items', businessModel: 'D2C retail', categories: ['Packaged foods', 'Grocery'], markets: ['India'], domains: ['saffronleaf.in'], template: 'India · v1.3', updatedAt: agoIso(18),
      },
      {
        id: 'merchant-2087', providerId: 'merchant_2087', name: 'TerraLearn', legalName: 'TerraLearn Technologies Pvt Ltd', domain: 'terralearn.co', relationship: 'Merchant', source: 'CRM import', crmSystem: 'HubSpot', crmStatus: 'Record mapped', crmRecordId: 'record_2087', mappingStatus: 'Approved', status: 'approved', initials: 'TL', hue: 'blue', business: 'Digital education and learning subscriptions', businessModel: 'Digital services', categories: ['Online courses', 'Learning subscriptions'], markets: ['India', 'United States'], domains: ['terralearn.co'], template: 'India · v1.3', updatedAt: agoIso(46),
      },
      {
        id: 'merchant-1118', providerId: 'merchant_1118', name: 'Cirrus Goods', legalName: 'Cirrus Goods Retail Pvt Ltd', domain: 'cirrusgoods.in', relationship: 'Merchant', source: 'Provider onboarding', crmSystem: 'Zoho CRM', crmStatus: 'Record mapped', crmRecordId: 'record_1118', mappingStatus: 'Approved', status: 'approved', initials: 'CG', hue: 'amber', business: 'Home goods and decor', businessModel: 'D2C retail', categories: ['Home goods', 'Decor'], markets: ['India'], domains: ['cirrusgoods.in'], template: 'India · v1.3', updatedAt: agoIso(92),
      },
      {
        id: 'merchant-2091', providerId: 'merchant_2091', name: 'Fieldnote Digital', legalName: 'Fieldnote Digital Services LLP', domain: '', relationship: 'Merchant', source: 'CRM import', crmSystem: 'HubSpot', crmStatus: 'Needs mapping', mappingStatus: 'Missing domain', status: 'pending', initials: 'FD', hue: 'violet', business: 'B2B productivity software', businessModel: 'SaaS', categories: ['Productivity software'], markets: ['India', 'United States'], domains: [], template: 'India · v1.3', updatedAt: agoIso(124),
      },
      {
        id: 'merchant-1124', providerId: 'merchant_1124', name: 'Mosaic Pantry', legalName: 'Mosaic Pantry Foods Pvt Ltd', domain: 'mosaicpantry.in', relationship: 'Merchant', source: 'Provider onboarding', crmSystem: 'Salesforce', crmStatus: 'Record mapped', crmRecordId: 'record_1124', mappingStatus: 'Approved', status: 'approved', initials: 'MP', hue: 'rose', business: 'Staple foods and pantry goods', businessModel: 'D2C retail', categories: ['Staple foods', 'Grocery'], markets: ['India'], domains: ['mosaicpantry.in'], template: 'India · v1.3', updatedAt: agoIso(190),
      },
    ],
    entities: [
      { id: 'entity-tl-domain', merchantId: 'merchant-2087', name: 'terralearn.co', type: 'Merchant domain', relationship: 'Approved domain', status: 'confirmed', source: 'Provider record · sample', signal: 'No material change detected', signalType: 'stable', fit: 'within', observedAt: agoIso(11), lastCheckedAt: agoIso(11), cadence: 'Daily website check', confidence: 100, sourceHealth: 'Healthy · sample', detail: 'The approved merchant domain was checked. No material product or policy change was detected in this sample snapshot.', evidenceUrl: 'https://evidence.example/terralearn/domain-check', nextStep: 'Continue monitoring the approved domain.' },
      { id: 'entity-tl-founder', merchantId: 'merchant-2087', name: 'Anika Rao', type: 'Founder profile', relationship: 'Founder · provider-confirmed', status: 'confirmed', source: 'Crustdata Watcher', signal: 'Hiring six curriculum designers in India', signalType: 'growth', fit: 'growth', observedAt: agoIso(34), lastCheckedAt: agoIso(34), cadence: 'Event update · sample', confidence: 92, sourceHealth: 'Healthy · sample', detail: 'A public company update and several education-content roles suggest the team is expanding within the approved digital education category.', evidenceUrl: 'https://evidence.example/terralearn/hiring-signal', nextStep: 'Relationship manager may review expansion potential.' },
      { id: 'entity-tl-related', merchantId: 'merchant-2087', name: 'StudySpring Learning Labs', type: 'Related company', relationship: 'Founder-associated company · provider-confirmed', status: 'confirmed', source: 'Crustdata Company Data', signal: 'New learning subscription announced', signalType: 'growth', fit: 'within', observedAt: agoIso(82), lastCheckedAt: agoIso(82), cadence: 'Periodic refresh · sample', confidence: 88, sourceHealth: 'Healthy · sample', detail: 'A confirmed founder-associated company announced a new learning subscription. The activity appears related to the merchant’s approved education business.', evidenceUrl: 'https://evidence.example/studyspring/product-update', nextStep: 'Review as a potential growth signal.' },
      { id: 'entity-tl-candidate', merchantId: 'merchant-2087', name: 'BrightCourse Labs', type: 'Related company', relationship: 'Possible founder association', status: 'candidate', source: 'Crustdata Company Data', signal: 'Public profile match needs confirmation', signalType: 'candidate', fit: 'candidate', observedAt: agoIso(26), lastCheckedAt: agoIso(26), cadence: 'Candidate only · not monitored', confidence: 71, sourceHealth: 'Candidate', detail: 'A public profile suggests a possible association with the confirmed founder. The relationship remains unconfirmed and the company is not being monitored.', evidenceUrl: 'https://evidence.example/brightcourse/candidate-match', nextStep: 'Confirm or reject the association before monitoring.' },
      { id: 'entity-cg-domain', merchantId: 'merchant-1118', name: 'cirrusgoods.in', type: 'Merchant domain', relationship: 'Approved domain', status: 'confirmed', source: 'Website monitor', signal: 'Air purifier products added to the storefront', observedCategory: 'Air purifiers', signalType: 'risk', fit: 'outside', observedAt: agoIso(17), lastCheckedAt: agoIso(17), cadence: 'Daily website check · sample', confidence: 96, sourceHealth: 'Healthy · sample', detail: 'A new air-purifier category is visible on the approved domain.', guardrailAssessment: 'This category is outside the merchant’s currently approved categories: Home goods, Decor.', evidenceUrl: 'https://evidence.example/cirrusgoods/catalog-change', nextStep: 'Risk reviewer should compare the product evidence with the approved business profile.' },
      { id: 'entity-cg-founder-candidate', merchantId: 'merchant-1118', name: 'Rohan Mehta', type: 'Founder profile', relationship: 'Possible founder match', status: 'candidate', source: 'Crustdata People Data', signal: 'Candidate identity awaiting provider confirmation', signalType: 'candidate', fit: 'candidate', observedAt: agoIso(69), lastCheckedAt: agoIso(69), cadence: 'Candidate only · not monitored', confidence: 64, sourceHealth: 'Candidate', detail: 'The profile may match a founder associated with this merchant. Public information is insufficient to confirm the relationship.', evidenceUrl: 'https://evidence.example/cirrusgoods/founder-candidate', nextStep: 'Ask the provider’s onboarding or risk team to confirm the association.' },
      { id: 'entity-mp-domain', merchantId: 'merchant-1124', name: 'mosaicpantry.in', type: 'Merchant domain', relationship: 'Approved domain', status: 'confirmed', source: 'Website monitor', signal: 'No material change detected', signalType: 'stable', fit: 'within', observedAt: agoIso(52), lastCheckedAt: agoIso(52), cadence: 'Daily website check', confidence: 100, sourceHealth: 'Healthy · sample', detail: 'The latest sample snapshot matches the approved pantry and staple-food profile.', evidenceUrl: 'https://evidence.example/mosaicpantry/domain-check', nextStep: 'Continue monitoring the approved domain.' },
    ],
    cases: [
      { id: 'CASE-24018', merchantId: 'merchant-1118', entityId: 'entity-cg-domain', type: 'Risk deviation', priority: 'High', title: 'New product category on approved domain', summary: 'Air purifier products appear outside the approved home-goods profile.', source: 'Website monitor', guardrail: 'Approved categories · Home goods, Decor', status: 'New', owner: 'Unassigned', ownerInitials: '—', crmStatus: 'Not synced', createdAt: agoIso(17), confidence: 96, recommendation: 'Compare the observed product pages with the approved merchant profile and decide whether further review is needed.', evidence: 'The sample website snapshot shows air purifier products in a newly added category. The approved profile lists home goods and decor. Public web evidence indicates a possible change and does not establish ownership or intent.' },
      { id: 'CASE-24021', merchantId: 'merchant-2087', entityId: 'entity-tl-founder', type: 'Growth signal', priority: 'Medium', title: 'Hiring indicates education team expansion', summary: 'Six curriculum-design roles suggest expansion within the approved education category.', source: 'Crustdata Watcher', guardrail: 'Within approved category · Digital education', status: 'New', owner: 'Priya Shah', ownerInitials: 'PS', crmStatus: 'Prepared', createdAt: agoIso(34), confidence: 92, recommendation: 'Relationship manager may review the expansion signal and assess whether a follow-up is useful.', evidence: 'A public company update and job listings show six curriculum-design roles in India. The observed activity appears consistent with the approved digital-education profile.' },
      { id: 'CASE-24024', merchantId: 'merchant-2087', entityId: 'entity-tl-candidate', type: 'Verification', priority: 'Low', title: 'Confirm possible related-company association', summary: 'BrightCourse Labs is a public-profile candidate and is not monitored.', source: 'Crustdata Company Data', guardrail: 'Association confirmation required', status: 'Needs review', owner: 'Unassigned', ownerInitials: '—', crmStatus: 'Not synced', createdAt: agoIso(26), confidence: 71, recommendation: 'Confirm or reject the association using provider-held records before enabling monitoring.', evidence: 'A public profile contains a possible association to the confirmed founder. Public information can prompt a provider check but cannot verify the relationship.' },
    ],
    integrations: {
      merchantBackend: 'Connected · sample',
      crm: 'Connected · sample',
      crustdata: 'Sample feed',
      website: 'Sample feed',
      payments: 'Not connected',
      lastSync: agoIso(8),
      syncCount: 0,
    },
    providerTemplate: {
      version: '1.3',
      market: 'India',
      checks: ['Domain and website changes', 'Products and policy drift', 'New markets or business models', 'Confirmed company and founder activity'],
      riskFirst: true,
    },
  };
}

function loadState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.merchants) && Array.isArray(saved.entities) && Array.isArray(saved.cases)) {
      const cleanDemoLabel = (value = '') => String(value).replace(/\s*·\s*demo\b/gi, '').replace(/\bdemo\b/gi, '').replace(/\s{2,}/g, ' ').trim();
      saved.merchants.forEach((merchant) => {
        merchant.relationship = 'Merchant';
        merchant.providerId = String(merchant.providerId || '').replace(/^(?:pa|mor)_demo_(.+)$/i, 'merchant_$1').replace(/demo/gi, '').replace(/__+/g, '_').replace(/^_+|_+$/g, '').trim();
        merchant.template = cleanDemoLabel(String(merchant.template || '').replace(/\s+(?:PA|MoR)\b/gi, ''));
        const oldSystem = String(merchant.crmSystem || '');
        merchant.crmSystem = /razorpay/i.test(oldSystem) ? 'Salesforce' : /dodo/i.test(oldSystem) ? 'HubSpot' : /zoho/i.test(oldSystem) ? 'Zoho CRM' : cleanDemoLabel(oldSystem.replace(/\s*CRM\b/gi, '')) || 'Salesforce';
        if (/connected/i.test(merchant.crmStatus || '') && /sample|demo/i.test(merchant.crmStatus || '')) merchant.crmStatus = 'Record mapped';
        else merchant.crmStatus = cleanDemoLabel(merchant.crmStatus || '');
      });
      saved.entities.forEach((entity) => {
        entity.source = cleanDemoLabel(entity.source || '');
        entity.sourceHealth = cleanDemoLabel(entity.sourceHealth || '');
      });
      saved.cases.forEach((caseItem) => {
        caseItem.source = cleanDemoLabel(caseItem.source || '');
        if (/synced/i.test(caseItem.crmStatus || '') && /demo|sample/i.test(caseItem.crmStatus || '')) caseItem.crmStatus = 'Prepared';
        else caseItem.crmStatus = cleanDemoLabel(caseItem.crmStatus || '');
        if (caseItem.externalCaseId) caseItem.externalCaseId = cleanDemoLabel(caseItem.externalCaseId);
      });
      if (saved.integrations) {
        for (const key of ['merchantBackend', 'crm', 'crustdata', 'website', 'payments']) {
          if (saved.integrations[key] && /connected/i.test(saved.integrations[key]) && /sample|demo/i.test(saved.integrations[key])) saved.integrations[key] = 'Sample';
          else saved.integrations[key] = cleanDemoLabel(saved.integrations[key] || '');
        }
      }
      if (saved.providerTemplate) saved.providerTemplate.version = cleanDemoLabel(saved.providerTemplate.version || '');
      try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch { /* retain migrated state in memory */ }
      return saved;
    }
  } catch { /* use sample state */ }
  return baseData();
}

let data = loadState();
if (!data.providerTemplate) data.providerTemplate = baseData().providerTemplate;
let activePage = 'connections';
let filters = { connections: 'all', guardrails: 'all', monitoring: 'all', monitoringSource: 'all', cases: 'open', casePriority: 'all' };
let searchQuery = '';
let expandedMonitoringMerchantId = null;
let activeDrawer = null;
let toastTimer;

function persist() {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* local demo may run with storage disabled */ }
}

function createTemplateSnapshot(merchant, baseline = merchant) {
  const template = data.providerTemplate || baseData().providerTemplate;
  const versionFromRecord = merchant.template?.match(/v([\d.]+)/)?.[1];
  return {
    version: versionFromRecord || template.version,
    market: template.market,
    checks: [...(template.checks || [])],
    riskFirst: template.riskFirst !== false,
    copiedAt: merchant.approvedAt || new Date().toISOString(),
    businessModel: baseline.businessModel,
    markets: [...(baseline.markets || [])],
    business: baseline.business,
    categories: [...(baseline.categories || [])],
    domains: [...(baseline.domains || [])],
    policies: [...(baseline.policies || [])],
  };
}

const seededMerchants = new Map(baseData().merchants.map((merchant) => [merchant.id, merchant]));
let migratedTemplateSnapshots = false;
for (const merchant of data.merchants) {
  if (merchant.status !== 'approved' || merchant.templateSnapshot) continue;
  const baseline = merchant.hasOverride ? (seededMerchants.get(merchant.id) || merchant) : merchant;
  merchant.templateSnapshot = createTemplateSnapshot(merchant, baseline);
  migratedTemplateSnapshots = true;
}
if (migratedTemplateSnapshots) persist();

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function merchantById(id) { return data.merchants.find((merchant) => merchant.id === id); }
function entityById(id) { return data.entities.find((entity) => entity.id === id); }
function caseById(id) { return data.cases.find((caseItem) => caseItem.id === id); }
function activeMerchantCount() { return data.merchants.filter((merchant) => merchant.status === 'approved').length; }
function pendingMerchantCount() { return data.merchants.filter((merchant) => merchant.status === 'pending').length; }
function openCaseCount() { return data.cases.filter((caseItem) => caseItem.status !== 'Reviewed' && caseItem.status !== 'Closed').length; }
function candidateCount() { return data.entities.filter((entity) => entity.status === 'candidate').length; }
function rejectedCandidateCount() { return data.entities.filter((entity) => entity.status === 'rejected').length; }

function relativeTime(iso) {
  if (!iso || Number.isNaN(new Date(iso).getTime())) return '—';
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60_000));
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function exactTime(iso) {
  if (!iso || Number.isNaN(new Date(iso).getTime())) return 'Not recorded';
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(iso));
}

function latestSignalCheck() {
  const checks = data.entities.filter((entity) => entity.status === 'confirmed' && entity.lastCheckedAt).map((entity) => entity.lastCheckedAt);
  return checks.length ? checks.sort((a, b) => new Date(b) - new Date(a))[0] : null;
}

function merchantName(id) { return merchantById(id)?.name || 'Unknown merchant'; }
function normalizeCategory(value = '') {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/s\b/g, '');
}
function activeGuardrailSummary(merchant) {
  return [
    `Categories · ${(merchant.categories || []).join(', ') || 'none specified'}`,
    `Markets · ${(merchant.markets || []).join(', ') || 'none specified'}`,
    `Business model · ${merchant.businessModel || 'none specified'}`,
    `Domains · ${(merchant.domains || []).join(', ') || 'none specified'}`,
    `Policies · ${(merchant.policies || []).join(', ') || 'none specified'}`,
  ].join(' · ');
}
function nextCaseId() {
  const highest = data.cases.reduce((max, item) => Math.max(max, Number(item.id.match(/CASE-(\d+)/)?.[1] || 0)), 0);
  return `CASE-${highest + 1}`;
}
function reevaluateMerchantSignals(merchant) {
  const now = new Date().toISOString();
  const relatedEntities = data.entities.filter((entity) => entity.merchantId === merchant.id && entity.status === 'confirmed');
  const updatedCases = [];
  for (const entity of relatedEntities) {
    const checks = merchant.templateSnapshot?.checks || data.providerTemplate?.checks || [];
    const assessments = [];
    const categoryMatches = (observed, allowedValues) => (allowedValues || []).some((value) => {
      const normalized = normalizeCategory(value);
      const normalizedObserved = normalizeCategory(observed);
      return normalized && normalizedObserved && (normalized === normalizedObserved || normalized.includes(normalizedObserved) || normalizedObserved.includes(normalized));
    });
    if (entity.observedCategory && checks.includes('Products and policy drift')) {
      const allowed = categoryMatches(entity.observedCategory, merchant.categories);
      assessments.push(allowed
        ? `Observed category “${entity.observedCategory}” is within approved categories.`
        : `Observed category “${entity.observedCategory}” is outside approved categories.`);
    }
    if (entity.observedPolicy && checks.includes('Products and policy drift')) {
      const allowed = categoryMatches(entity.observedPolicy, merchant.policies);
      assessments.push(allowed
        ? `Observed policy “${entity.observedPolicy}” is within approved policies.`
        : `Observed policy “${entity.observedPolicy}” is outside approved policies.`);
    }
    if ((entity.observedMarket || entity.observedBusinessModel) && checks.includes('New markets or business models')) {
      if (entity.observedMarket) assessments.push((merchant.markets || []).some((market) => normalizeCategory(market) === normalizeCategory(entity.observedMarket))
        ? `Observed market “${entity.observedMarket}” is approved.`
        : `Observed market “${entity.observedMarket}” is outside approved markets.`);
      if (entity.observedBusinessModel) assessments.push(normalizeCategory(merchant.businessModel) === normalizeCategory(entity.observedBusinessModel)
        ? `Observed business model “${entity.observedBusinessModel}” matches the approved model.`
        : `Observed business model “${entity.observedBusinessModel}” differs from the approved model.`);
    }
    if (checks.includes('Domain and website changes') && (entity.observedDomain || entity.type === 'Merchant domain')) {
      const observedDomain = normalizeDomain(entity.observedDomain || entity.name);
      const approvedDomains = (merchant.domains || []).map(normalizeDomain);
      const allowed = approvedDomains.includes(observedDomain);
      assessments.push(allowed ? `Observed domain “${observedDomain}” is approved.` : `Observed domain “${observedDomain}” is outside approved domains.`);
    }
    if (assessments.length) {
      const outside = assessments.some((assessment) => /outside|differs from/i.test(assessment));
      entity.fit = outside ? 'outside' : entity.signalType === 'growth' ? 'growth' : 'within';
      entity.guardrailAssessment = assessments.join(' ');
      entity.lastGuardrailCheckAt = now;
    }
    const linkedRiskCases = data.cases.filter((caseItem) => caseItem.entityId === entity.id && caseItem.type === 'Risk deviation');
    if (entity.fit === 'outside' && linkedRiskCases.length === 0) {
      const activeGuardrail = activeGuardrailSummary(merchant);
      data.cases.unshift({
        id: nextCaseId(), merchantId: merchant.id, entityId: entity.id, type: 'Risk deviation', priority: entity.confidence >= 90 ? 'High' : 'Medium',
        title: `Observed activity outside approved guardrails`, summary: `${entity.signal} may fall outside the merchant’s current approved profile.`,
        source: entity.source, guardrail: activeGuardrail, currentGuardrail: activeGuardrail, status: 'New', owner: 'Unassigned', ownerInitials: '—', crmStatus: 'Not synced',
        createdAt: entity.observedAt, updatedAt: now, confidence: entity.confidence,
        recommendation: 'Compare the observed evidence with the approved merchant profile and decide whether further review is needed.',
        evidence: `${entity.detail} Public evidence indicates a possible change and does not establish ownership or intent.`,
      });
    }
    for (const caseItem of linkedRiskCases) {
      caseItem.currentGuardrail = activeGuardrailSummary(merchant);
      caseItem.currentAssessment = entity.guardrailAssessment || 'The signal was rechecked against the current guardrails.';
      caseItem.reassessmentNeeded = true;
      caseItem.status = 'Needs re-review';
      if (caseItem.crmStatus?.includes('Synced')) caseItem.crmStatus = 'Update required';
      caseItem.updatedAt = now;
      updatedCases.push(caseItem.id);
    }
  }
  return { entitiesChecked: relatedEntities.length, casesForReview: updatedCases.length };
}

function normalizeDomain(value = '') {
  return String(value).trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].replace(/\.$/, '');
}
function isValidDomain(value = '') {
  const domain = normalizeDomain(value);
  return domain.length <= 253 && /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(domain);
}
function merchantMark(merchant) {
  const illustrations = {
    'merchant-1042': 'saffron',
    'merchant-2087': 'learn',
    'merchant-1118': 'goods',
    'merchant-2091': 'fieldnote',
    'merchant-1124': 'pantry',
  };
  const kind = illustrations[merchant.id] || (merchant.name?.toLowerCase().includes('pantry') ? 'pantry' : 'goods');
  return `<span class="merchant-logo merchant-avatar avatar-${kind}" role="img" aria-label="${escapeHtml(merchant.name)} illustration"></span>`;
}

function statusClass(status = '') {
  const text = status.toLowerCase();
  if (text.includes('needs approval') || text.includes('ready to approve') || text.includes('missing') || text.includes('needs review') || text.includes('needs mapping') || text.includes('candidate')) return 'status-review';
  if (text === 'approved' || text === 'active' || text.includes('watch')) return 'status-approved';
  if (text.includes('connected') || text.includes('healthy') || text.includes('synced')) return 'status-connected';
  if (text.includes('error') || text.includes('issue') || text.includes('outside')) return 'status-issue';
  if (text.includes('pending') || text.includes('new')) return 'status-pending';
  return 'status-neutral';
}

function pill(text, className = '') {
  return `<span class="status-pill ${className || statusClass(text)}">${escapeHtml(text)}</span>`;
}

function fitPill(fit) {
  const copy = { within: 'Within guardrails', outside: 'Potential deviation', growth: 'Growth signal', candidate: 'Not monitored', stable: 'Within guardrails', pending: 'Waiting for first signal' };
  const cls = { within: 'fit-within', outside: 'fit-outside', growth: 'status-info', candidate: 'fit-candidate', stable: 'fit-within', pending: 'status-neutral' };
  return `<span class="fit-pill ${cls[fit] || 'status-neutral'}">${copy[fit] || 'Needs review'}</span>`;
}

function priorityPill(priority) {
  const cls = priority === 'High' ? 'priority-high' : priority === 'Medium' ? 'priority-medium' : 'priority-low';
  return `<span class="priority-pill ${cls}">${escapeHtml(priority)}</span>`;
}

function pageMeta(page) {
  const meta = {
    connections: { title: 'Connections & merchants' },
    guardrails: { title: 'Guardrails' },
    monitoring: { title: 'Monitoring' },
    cases: { title: 'Flags & cases' },
  };
  return meta[page];
}

function navItem(page, label, iconName, badge = '') {
  return `<button class="nav-link ${activePage === page ? 'active' : ''}" data-action="navigate" data-page="${page}" aria-current="${activePage === page ? 'page' : 'false'}">${icon(iconName)}<span>${label}</span>${badge ? `<span class="nav-badge">${badge}</span>` : ''}</button>`;
}

function renderShell(content) {
  const meta = pageMeta(activePage);
  document.title = `ContextCon — ${meta.title}`;
  document.getElementById('app').innerHTML = `
    <div class="app-shell">
      <aside class="sidebar" aria-label="Main navigation">
        <div class="brand"><span class="brand-mark">${icon('logo')}</span><span class="brand-name">ContextCon<span class="brand-caption">Merchant intelligence</span></span></div>
        <button class="workspace-switcher" type="button" aria-label="Current workspace, Northstar Payments">
          <span class="workspace-avatar">N</span><span class="workspace-meta"><span class="workspace-label">Workspace · India</span><span class="workspace-title">Northstar Payments</span></span>${icon('chevron', 'class="workspace-chevron"')}
        </button>
        <nav class="main-nav">
          ${navItem('connections', 'Connections & merchants', 'merchants', pendingMerchantCount() || '')}
          ${navItem('guardrails', 'Guardrails', 'shield')}
          ${navItem('monitoring', 'Monitoring', 'pulse', candidateCount() || '')}
          ${navItem('cases', 'Flags & cases', 'cases', openCaseCount() || '')}
        </nav>
        <div class="sidebar-spacer"></div>
        <div class="sidebar-bottom"><span class="avatar-small profile-avatar avatar-priya" role="img" aria-label="Illustrated portrait of Priya Shah"></span><span class="sidebar-profile"><strong>Priya Shah</strong><small>Risk operations</small></span></div>
      </aside>
      <div class="main-area">
        <main id="page-view" class="page-content">${content}</main>
      </div>
    </div>
    <div class="toast-region" id="toast-region" aria-live="polite" aria-atomic="false"></div>`;
}

function pageHeading({ title, action = '' }) {
  return `<div class="page-heading"><h1>${escapeHtml(title)}</h1><div class="heading-actions">${action}</div></div>`;
}

function merchantCell(merchant) {
  return `<div class="merchant-cell"><div class="merchant-primary">${merchantMark(merchant)}<span><span class="merchant-name">${escapeHtml(merchant.name)}</span><span class="merchant-domain">${escapeHtml(merchant.domain || 'Domain missing')}</span></span></div></div>`;
}

function pageSearch() {
  return `<label class="table-search">${icon('search')}<input data-page-search type="search" placeholder="Search this table" value="${escapeHtml(searchQuery)}" aria-label="Search this table" /></label>`;
}

function segmented(options, selected, key) {
  return `<div class="segmented" role="tablist">${options.map((option) => `<button class="segment-button ${selected === option.value ? 'active' : ''}" role="tab" aria-selected="${selected === option.value}" data-action="filter" data-filter-key="${key}" data-filter-value="${option.value}">${option.label}</button>`).join('')}</div>`;
}

function connectionStrip() {
  const statuses = [
    'Provider records',
    'CRM',
    'Public data',
    'Website',
    'Payments',
  ];
  return `<div class="connection-strip" aria-label="Data sources">${statuses.map((name) => `<span class="connection-chip"><strong>${escapeHtml(name)}</strong></span>`).join('')}</div>`;
}

function isSafeCrmUrl(value, optional = false) {
  if (!value) return optional;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password && !url.search && !url.hash;
  } catch {
    return false;
  }
}

function renderConnections() {
  const items = data.merchants.filter((merchant) => {
    if (filters.connections === 'approval' && merchant.status !== 'pending') return false;
    if (filters.connections === 'monitoring' && merchant.status !== 'approved') return false;
    if (filters.connections === 'crm' && !merchant.crmStatus.toLowerCase().includes('mapping')) return false;
    const query = searchQuery.trim().toLowerCase();
    return !query || [merchant.name, merchant.domain, merchant.providerId, merchant.relationship, merchant.crmSystem, merchant.source].some((value) => value.toLowerCase().includes(query));
  });
  const action = `<button class="button button-primary" data-action="add-merchant">${icon('plus')}Add merchant</button><button class="button button-secondary" data-action="sync-records">${icon('refresh')}Sync records</button>`;
  const tabs = [
    { value: 'all', label: `All merchants ${data.merchants.length}` },
    { value: 'approval', label: `Needs approval ${pendingMerchantCount()}` },
    { value: 'monitoring', label: `Monitoring ${activeMerchantCount()}` },
    { value: 'crm', label: 'System mapping' },
  ];
  const table = items.length ? items.map((merchant) => `
    <tr>
      <td>${merchantCell(merchant)}</td>
      <td><span class="mono">${escapeHtml(merchant.providerId)}</span><span class="secondary-cell">${escapeHtml(merchant.source)}</span></td>
      <td><span class="primary-cell">${escapeHtml(merchant.crmSystem)}</span><span class="secondary-cell">${escapeHtml(merchant.crmStatus)}</span></td>
      <td>${pill(merchant.mappingStatus)}</td>
      <td><div class="row-action"><button class="text-action" data-action="edit-merchant" data-id="${merchant.id}">Edit</button>${merchant.status === 'pending' ? `<button class="text-action" ${!merchant.providerId || !merchant.domain ? 'disabled aria-disabled="true" title="Add the provider merchant ID and domain first"' : ''} data-action="approve-merchant" data-id="${merchant.id}">Approve</button>` : `<button class="text-action" data-action="view-merchant" data-id="${merchant.id}">View</button>`}</div></td>
    </tr>`).join('') : `<tr><td colspan="5"><div class="empty-state"><strong>No matching merchant records</strong>Try a different search or filter.</div></td></tr>`;

  return `${pageHeading({ title: 'Connections & merchants', action })}
    ${connectionStrip()}
    <section class="table-section" aria-label="Merchant records">
      <div class="section-toolbar"><div class="toolbar-left">${segmented(tabs, filters.connections, 'connections')}</div><div class="toolbar-right">${pageSearch()}<select class="select-control" data-sort="connections" aria-label="Sort merchant records"><option value="recent">Recently updated</option><option value="name">Merchant name</option></select></div></div>
      <div class="table-frame"><div class="table-scroll"><table class="connections-table"><thead><tr><th>Merchant / domain</th><th>Provider record</th><th>CRM system</th><th>Identity mapping</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>${table}</tbody></table></div></div>
    </section>`;
}

function renderGuardrails() {
  const items = data.merchants.filter((merchant) => {
    if (filters.guardrails === 'overrides' && !merchant.hasOverride) return false;
    const query = searchQuery.trim().toLowerCase();
    return !query || [merchant.name, merchant.domain, merchant.providerId, merchant.business, merchant.relationship].some((value) => (value || '').toLowerCase().includes(query));
  });
  const tabs = [
    { value: 'all', label: `All merchants ${data.merchants.length}` },
    { value: 'overrides', label: 'With overrides' },
  ];
  const action = `<button class="button button-secondary" data-action="template-info">${icon('layers')}Edit template</button>`;
  const rows = items.length ? items.map((merchant) => {
    const categories = merchant.categories || [];
    const markets = merchant.markets || [];
    return `<tr>
      <td>${merchantCell(merchant)}</td>
      <td><span class="primary-cell">${escapeHtml(merchant.template)}</span></td>
      <td><span class="primary-cell">${escapeHtml(merchant.businessModel)}</span><span class="secondary-cell">${escapeHtml(merchant.business)}</span></td>
      <td>${categories.slice(0, 2).map((category) => `<span class="source-pill">${escapeHtml(category)}</span>`).join(' ')}${categories.length > 2 ? `<span class="secondary-cell">+${categories.length - 2} more</span>` : ''}</td>
      <td>${markets.map((market) => `<span class="source-pill">${escapeHtml(market)}</span>`).join(' ')}</td>
      <td>${merchant.hasOverride ? pill('Merchant override', 'status-info') : pill('Inherited template', 'status-neutral')}<span class="secondary-cell">${escapeHtml(merchant.domains?.join(', ') || 'Add approved domain')}</span></td>
      <td><button class="text-action guardrail-edit" aria-label="Edit guardrails for ${escapeHtml(merchant.name)}" title="Edit guardrails" data-action="edit-guardrail" data-id="${merchant.id}">Edit</button></td>
    </tr>`;
  }).join('') : `<tr><td colspan="7"><div class="empty-state"><strong>No merchants match</strong>Try another filter.</div></td></tr>`;
  return `${pageHeading({ title: 'Guardrails', action })}
    <section class="table-section" aria-label="Merchant guardrails"><div class="section-toolbar"><div class="toolbar-left">${segmented(tabs, filters.guardrails, 'guardrails')}</div><div class="toolbar-right">${pageSearch()}</div></div>
      <div class="table-frame"><div class="table-scroll"><table class="guardrails-table"><thead><tr><th>Merchant</th><th>Template</th><th>Approved business</th><th>Products & categories</th><th>Markets</th><th>Applied rules</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>${rows}</tbody></table></div></div>
    </section>`;
}

function entityBadge(entity) {
  const style = entity.type.includes('Founder') ? 'person' : entity.type.includes('company') || entity.type.includes('Company') ? 'company' : '';
  const label = entity.type.includes('Founder') ? 'P' : entity.type.includes('company') || entity.type.includes('Company') ? 'C' : 'D';
  return `<span class="entity-type-icon ${style}">${label}</span>`;
}

function renderMonitoring() {
  const items = data.entities.filter((entity) => {
    const merchant = merchantById(entity.merchantId);
    if (!merchant) return false;
    if (merchant.status !== 'approved' && entity.status !== 'candidate') return false;
    if (filters.monitoring === 'confirmed' && entity.status !== 'confirmed') return false;
    if (filters.monitoring === 'candidates' && entity.status !== 'candidate') return false;
    if (filters.monitoring === 'deviations' && entity.fit !== 'outside') return false;
    if (filters.monitoringSource === 'public' && !entity.source.includes('Crustdata')) return false;
    if (filters.monitoringSource === 'website' && !entity.type.toLowerCase().includes('domain')) return false;
    const query = searchQuery.trim().toLowerCase();
    return !query || [entity.name, entity.type, entity.relationship, entity.signal, merchant.name, merchant.domain].some((value) => (value || '').toLowerCase().includes(query));
  });
  const tabs = [
    { value: 'all', label: `All merchants ${new Set(data.entities.filter((entity) => merchantById(entity.merchantId)?.status === 'approved' || entity.status === 'candidate').map((entity) => entity.merchantId)).size}` },
    { value: 'confirmed', label: 'Monitoring' },
    { value: 'candidates', label: `Needs confirmation ${candidateCount()}` },
    { value: 'deviations', label: 'Potential deviations' },
  ];
  const grouped = new Map();
  for (const entity of items) {
    if (!grouped.has(entity.merchantId)) grouped.set(entity.merchantId, []);
    grouped.get(entity.merchantId).push(entity);
  }
  const precedence = { outside: 0, candidate: 1, growth: 2, within: 3, stable: 3, pending: 4 };
  const rows = grouped.size ? [...grouped.entries()].map(([merchantId, visibleEntities]) => {
    const merchant = merchantById(merchantId);
    const allEntities = data.entities.filter((entity) => entity.merchantId === merchantId);
    const trackedCount = allEntities.filter((entity) => entity.status === 'confirmed').length;
    const candidateAssociations = allEntities.filter((entity) => entity.status === 'candidate').length;
    const flaggedEntities = visibleEntities.filter((entity) => entity.fit === 'outside' || entity.fit === 'growth' || entity.status === 'candidate');
    const latestFlagged = flaggedEntities.sort((a, b) => new Date(b.observedAt) - new Date(a.observedAt))[0];
    const highestFit = visibleEntities.slice().sort((a, b) => (precedence[a.fit] ?? 5) - (precedence[b.fit] ?? 5))[0];
    const overall = visibleEntities.some((entity) => entity.fit === 'outside')
      ? pill('Review required', 'status-review')
      : visibleEntities.some((entity) => entity.status === 'candidate')
        ? pill('Needs confirmation', 'status-review')
        : visibleEntities.some((entity) => entity.status === 'confirmed')
          ? pill('Monitoring', 'status-approved')
          : pill('Pending', 'status-neutral');
    const expanded = expandedMonitoringMerchantId === merchantId;
    const associationCount = `${trackedCount} tracked${candidateAssociations ? ` · ${candidateAssociations} candidate${candidateAssociations === 1 ? '' : 's'}` : ''}`;
    const master = `<tr class="monitoring-merchant-row row-clickable ${expanded ? 'expanded' : ''}" data-action="toggle-monitoring-merchant" data-id="${escapeHtml(merchantId)}" aria-expanded="${expanded}">
      <td><div class="monitoring-merchant-summary"><span class="monitoring-chevron">${icon('chevron')}</span>${merchantMark(merchant)}<span class="monitoring-summary-name"><span class="merchant-name">${escapeHtml(merchant.name)}</span><span class="merchant-domain">${escapeHtml(merchant.domain || 'Domain missing')}</span></span></div></td>
      <td><span class="primary-cell">${escapeHtml(associationCount)}</span></td>
      <td>${latestFlagged ? `<div class="signal-title">${escapeHtml(latestFlagged.signal)}</div><span class="signal-source">${escapeHtml(latestFlagged.name)} · ${relativeTime(latestFlagged.observedAt)}</span>` : '<span class="secondary-cell">No flagged activity</span>'}</td>
      <td>${fitPill(highestFit?.fit || 'pending')}</td>
      <td>${overall}</td>
    </tr>`;
    if (!expanded) return master;
    const details = visibleEntities.map((entity) => `<tr class="monitoring-detail-row row-clickable" data-action="open-entity" data-id="${escapeHtml(entity.id)}">
      <td><div class="monitoring-detail-identity">${entityBadge(entity)}<span><span class="entity-label">${escapeHtml(entity.name)}</span><span class="merchant-domain">${escapeHtml(entity.type)}</span></span></div></td>
      <td><span class="primary-cell">${escapeHtml(entity.relationship)}</span>${entity.status === 'candidate' ? `<span class="secondary-cell">${pill('Candidate · not watched', 'status-review')}</span>` : ''}</td>
      <td><div class="signal-title">${escapeHtml(entity.signal)}</div><span class="signal-source">${escapeHtml(entity.source)}</span></td>
      <td>${fitPill(entity.fit)}<span class="updated-cell" title="Observed ${escapeHtml(exactTime(entity.observedAt))}">${relativeTime(entity.observedAt)}</span></td>
      <td>${entity.status === 'candidate' ? `<div class="row-action"><button class="text-action" data-action="confirm-entity" data-id="${escapeHtml(entity.id)}">Confirm</button><button class="text-action danger" data-action="reject-entity" data-id="${escapeHtml(entity.id)}">Reject</button></div>` : `<span class="live-indicator">${escapeHtml(entity.sourceHealth.replace(/ · sample$/i, ''))}</span>`}</td>
    </tr>`).join('');
    return master + details;
  }).join('') : `<tr><td colspan="5"><div class="empty-state"><strong>No monitored activity matches</strong>Try a different search or view.</div></td></tr>`;
  const action = `<button class="button button-secondary" data-action="refresh-signals">${icon('refresh')}Refresh</button>`;
  return `${pageHeading({ title: 'Monitoring', action })}
    <section class="table-section" aria-label="Monitored entities"><div class="section-toolbar"><div class="toolbar-left">${segmented(tabs, filters.monitoring, 'monitoring')}</div><div class="toolbar-right">${pageSearch()}<select class="select-control" data-sort="monitoring" aria-label="Filter source"><option value="all" ${filters.monitoringSource === 'all' ? 'selected' : ''}>All sources</option><option value="public" ${filters.monitoringSource === 'public' ? 'selected' : ''}>Public signals</option><option value="website" ${filters.monitoringSource === 'website' ? 'selected' : ''}>Website monitor</option></select></div></div>
      <div class="table-frame"><div class="table-scroll"><table class="monitoring-table"><thead><tr><th>Merchant / entity</th><th>Association</th><th>Latest activity</th><th>Guardrail check · last observed</th><th>State</th></tr></thead><tbody>${rows}</tbody></table></div></div>
    </section>`;
}

function renderCases() {
  const items = data.cases.filter((caseItem) => {
    if (filters.cases === 'risk' && caseItem.type !== 'Risk deviation') return false;
    if (filters.cases === 'growth' && caseItem.type !== 'Growth signal') return false;
    if (filters.cases === 'verification' && caseItem.type !== 'Verification') return false;
    if (filters.cases === 'open' && ['Reviewed', 'Closed'].includes(caseItem.status)) return false;
    if (filters.casePriority !== 'all' && caseItem.priority !== filters.casePriority) return false;
    const merchant = merchantById(caseItem.merchantId);
    const query = searchQuery.trim().toLowerCase();
    return !query || [caseItem.id, caseItem.title, caseItem.summary, caseItem.type, caseItem.priority, merchant?.name, merchant?.domain].some((value) => (value || '').toLowerCase().includes(query));
  }).sort((a, b) => {
    const order = { High: 0, Medium: 1, Low: 2 };
    return (order[a.priority] ?? 3) - (order[b.priority] ?? 3);
  });
  const tabs = [
    { value: 'open', label: `Open ${openCaseCount()}` },
    { value: 'risk', label: 'Risk' },
    { value: 'growth', label: 'Growth' },
    { value: 'verification', label: 'Verification' },
  ];
  const rows = items.length ? items.map((caseItem) => {
    const merchant = merchantById(caseItem.merchantId);
    return `<tr class="row-clickable" data-action="open-case" data-id="${caseItem.id}">
      <td>${priorityPill(caseItem.priority)}<span class="case-id">${escapeHtml(caseItem.id)}</span></td>
      <td>${merchant ? merchantCell(merchant) : '<span class="merchant-name">Unknown merchant</span>'}</td>
      <td><div class="case-main"><div class="case-title">${escapeHtml(caseItem.title)}</div></div></td>
      <td><span class="role-pill">${escapeHtml(caseItem.type)}</span><span class="secondary-cell">${escapeHtml(caseItem.source)}</span></td>
      <td>${pill(caseItem.status)}</td>
      <td>${caseItem.owner === 'Unassigned' ? '<span class="primary-cell">Unassigned</span>' : `<span class="owner-chip"><span class="owner-avatar avatar-priya" role="img" aria-label="Illustrated portrait of Priya Shah"></span>${escapeHtml(caseItem.owner)}</span>`}</td>
      <td>${pill(caseItem.crmStatus.includes('Synced') ? 'Synced' : caseItem.crmStatus.includes('Prepared') ? 'Prepared' : 'Pending', caseItem.crmStatus.includes('Synced') ? 'sync-synced' : 'sync-not-synced')}</td>
      <td><span class="updated-cell" title="${escapeHtml(exactTime(caseItem.updatedAt || caseItem.createdAt))}">${relativeTime(caseItem.updatedAt || caseItem.createdAt)}</span></td>
    </tr>`;
  }).join('') : `<tr><td colspan="8"><div class="empty-state"><strong>No cases in this view</strong>Try another case type or search.</div></td></tr>`;
  return `${pageHeading({ title: 'Flags & cases' })}
    <section class="table-section" aria-label="Cases"><div class="section-toolbar"><div class="toolbar-left">${segmented(tabs, filters.cases, 'cases')}</div><div class="toolbar-right">${pageSearch()}<select class="select-control" data-sort="cases" aria-label="Filter priority"><option value="all" ${filters.casePriority === 'all' ? 'selected' : ''}>All priorities</option><option value="High" ${filters.casePriority === 'High' ? 'selected' : ''}>High priority</option><option value="Medium" ${filters.casePriority === 'Medium' ? 'selected' : ''}>Medium priority</option><option value="Low" ${filters.casePriority === 'Low' ? 'selected' : ''}>Low priority</option></select></div></div>
      <div class="table-frame"><div class="table-scroll"><table class="cases-table"><thead><tr><th>Priority / case</th><th>Merchant</th><th>What changed</th><th>Case type</th><th>Review state</th><th>Owner</th><th>CRM sync</th><th>Updated</th></tr></thead><tbody>${rows}</tbody></table></div></div></section>`;
}

function renderPage() {
  const content = {
    connections: renderConnections,
    guardrails: renderGuardrails,
    monitoring: renderMonitoring,
    cases: renderCases,
  }[activePage]();
  document.getElementById('page-view').innerHTML = content;
}

function renderApp() {
  const content = {
    connections: renderConnections,
    guardrails: renderGuardrails,
    monitoring: renderMonitoring,
    cases: renderCases,
  }[activePage]();
  renderShell(content);
}

function panelMarkup(title, subtitle, body, footer = '', modal = false) {
  return `<div class="overlay ${modal ? 'modal-wrap' : ''}" data-overlay="true"><section class="${modal ? 'modal' : 'drawer'}" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
    <header class="panel-header"><div><h2 class="panel-title">${escapeHtml(title)}</h2><p class="panel-subtitle">${escapeHtml(subtitle)}</p></div><button class="close-button" data-action="close-panel" aria-label="Close">${icon('x')}</button></header>
    <div class="panel-body">${body}</div>${footer ? `<footer class="panel-footer">${footer}</footer>` : ''}</section></div>`;
}

function openPanel(title, subtitle, body, footer = '', modal = false) {
  activeDrawer = { title, subtitle, body, footer, modal };
  document.getElementById('overlay-root').innerHTML = panelMarkup(title, subtitle, body, footer, modal);
  const firstFocusable = document.querySelector('#overlay-root input, #overlay-root select, #overlay-root textarea, #overlay-root button');
  firstFocusable?.focus({ preventScroll: true });
}

function addMerchantPanel() {
  const existingProviderIds = new Set(data.merchants.map((merchant) => merchant.providerId));
  const existingDomains = new Set(data.merchants.map((merchant) => normalizeDomain(merchant.domain || '')));
  const crmSetup = data.integrations.crmSetup || {};
  let merchantSuffix = 1206;
  while (existingProviderIds.has(`merchant_${merchantSuffix}`) || existingDomains.has(`willowpantry${merchantSuffix}.in`)) merchantSuffix += 1;
  const merchantName = `Willow Pantry ${merchantSuffix}`;
  const providerId = `merchant_${merchantSuffix}`;
  const website = `https://willowpantry${merchantSuffix}.in`;
  const selectedCrm = crmSetup.product || 'Salesforce';
  const crmProducts = ['Salesforce', 'HubSpot', 'Zoho CRM', 'Custom API'];
  const crmOptions = crmProducts.map((product) => `<option ${selectedCrm === product ? 'selected' : ''}>${escapeHtml(product)}</option>`).join('');
  const body = `<form data-form="add-merchant"><div class="form-grid">
    <div class="field full"><label for="new-merchant-name">Merchant name</label><input id="new-merchant-name" name="name" value="${escapeHtml(merchantName)}" required /></div>
    <div class="field"><label for="new-provider-id">Provider merchant ID</label><input id="new-provider-id" name="providerId" value="${escapeHtml(providerId)}" required /></div>
    <div class="field full"><label for="new-domain">Merchant website / approved domain</label><input id="new-domain" name="domain" value="${escapeHtml(website)}" placeholder="https://merchant-site.in or merchant-site.in" required /><small>Use the website approved by the provider.</small></div>
    <div class="field full"><label for="new-business">Approved business profile</label><textarea id="new-business" name="business" required>Shelf-stable snacks, pantry bundles, and regional pickles sold directly to consumers in India.</textarea></div>
    <div class="field full"><label for="new-categories">Approved products or categories</label><input id="new-categories" name="categories" value="Packaged snacks, Pantry foods" placeholder="Packaged foods, Grocery" required /></div>
    <details class="crm-inline-section" open>
      <summary><span>CRM setup</span><small>${crmSetup.product ? `Using ${escapeHtml(crmSetup.product)}` : 'Optional connection and record mapping'}</small></summary>
      <div class="crm-inline-grid">
        <div class="field"><label for="new-crm-product">CRM system</label><select id="new-crm-product" name="crmProduct">${crmOptions}</select></div>
        <div class="field"><label for="new-crm-record-id">CRM record ID</label><input id="new-crm-record-id" name="crmRecordId" value="record_${merchantSuffix}" placeholder="CRM record ID" /></div>
        <div class="field full"><label for="new-crm-workspace-url">CRM workspace URL</label><input id="new-crm-workspace-url" name="workspaceUrl" type="url" value="${escapeHtml(crmSetup.workspaceUrl || '')}" placeholder="https://your-company.crm.com" /><small>HTTPS address only. Leave blank to configure later.</small></div>
        <div class="field full"><label for="new-crm-api-url">API endpoint URL <span class="crm-optional">Optional</span></label><input id="new-crm-api-url" name="apiUrl" type="url" value="${escapeHtml(crmSetup.apiUrl || '')}" placeholder="https://api.your-crm.com/v1" /></div>
      </div>
      <p class="crm-inline-note">Saved in this browser only. No credentials are collected and no API request is sent.</p>
    </details>
  </div></form>`;
  const footer = `<button class="button button-secondary" data-action="close-panel">Cancel</button><button class="button button-primary" data-action="create-merchant">${icon('plus')}Add merchant</button>`;
  openPanel('Add merchant', 'Provider record', body, footer);
}

function closePanel() {
  activeDrawer = null;
  document.getElementById('overlay-root').innerHTML = '';
}

function showToast(message, type = 'success') {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'error' : ''}`;
  toast.innerHTML = `<span class="toast-icon">${type === 'error' ? '!' : '✓'}</span><span>${escapeHtml(message)}</span>`;
  region.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

function editMerchantPanel(merchantId) {
  const merchant = merchantById(merchantId);
  if (!merchant) return;
  const crmProducts = ['Salesforce', 'HubSpot', 'Zoho CRM', 'Custom API'];
  const crmOptions = crmProducts.map((product) => `<option ${merchant.crmSystem === product ? 'selected' : ''}>${escapeHtml(product)}</option>`).join('');
  const body = `<form data-form="merchant" data-id="${merchant.id}"><div class="form-grid">
    <div class="field full"><label for="merchant-name">Merchant name</label><input id="merchant-name" name="name" value="${escapeHtml(merchant.name)}" required /></div>
    <div class="field"><label for="provider-id">Provider merchant ID</label><input id="provider-id" name="providerId" value="${escapeHtml(merchant.providerId)}" required /></div>
    <div class="field full"><label for="merchant-domain">Approved merchant domain</label><input id="merchant-domain" name="domain" value="${escapeHtml(merchant.domain)}" placeholder="example.in" required /></div>
    <div class="field full"><label for="business-profile">Approved business profile</label><textarea id="business-profile" name="business">${escapeHtml(merchant.business)}</textarea></div>
    <div class="field"><label for="merchant-crm-system">CRM system</label><select id="merchant-crm-system" name="crmProduct">${crmOptions}</select></div>
    <div class="field"><label for="merchant-crm-record">CRM record ID</label><input id="merchant-crm-record" name="crmRecordId" value="${escapeHtml(merchant.crmRecordId || '')}" placeholder="CRM record ID" /></div>
  </div></form>`;
  const footer = `<button class="button button-secondary" data-action="close-panel">Cancel</button><button class="button button-primary" data-action="save-merchant" data-id="${merchant.id}">${icon('check')}Save changes</button>`;
  openPanel('Edit merchant record', merchant.providerId, body, footer);
}

function editGuardrailPanel(merchantId) {
  const merchant = merchantById(merchantId);
  if (!merchant) return;
  const body = `<form data-form="guardrail" data-id="${merchant.id}"><div class="form-grid">
    <div class="field full"><label>Merchant</label><input class="readonly-field" value="${escapeHtml(merchant.name)} · ${escapeHtml(merchant.domain || 'domain missing')}" readonly /></div>
    <div class="field"><label for="business-model">Approved business model</label><input id="business-model" name="businessModel" value="${escapeHtml(merchant.businessModel)}" /></div>
    <div class="field"><label for="market-list">Allowed markets</label><input id="market-list" name="markets" value="${escapeHtml((merchant.markets || []).join(', '))}" /></div>
    <div class="field full"><label for="business-description">Approved business profile</label><textarea id="business-description" name="business">${escapeHtml(merchant.business)}</textarea></div>
    <div class="field full"><label for="categories">Approved products and categories</label><textarea id="categories" name="categories">${escapeHtml((merchant.categories || []).join(', '))}</textarea></div>
    <div class="field full"><label for="domains">Approved domains</label><input id="domains" name="domains" value="${escapeHtml((merchant.domains || []).join(', '))}" placeholder="example.in" /></div>
  </div></form>`;
  const footer = `<button class="button button-secondary" data-action="reset-guardrail" data-id="${merchant.id}">Clear override</button><span style="flex:1"></span><button class="button button-secondary" data-action="close-panel">Cancel</button><button class="button button-primary" data-action="save-guardrail" data-id="${merchant.id}">${icon('check')}Save guardrails</button>`;
  openPanel('Edit merchant guardrails', `${merchant.name} · provider-only settings`, body, footer);
}

function entityPanel(entityId) {
  const entity = entityById(entityId);
  if (!entity) return;
  const merchant = merchantById(entity.merchantId);
  const isCandidate = entity.status === 'candidate';
  const body = `<div class="case-summary-row">${merchant ? merchantCell(merchant) : ''}${isCandidate ? pill('Candidate · not monitored', 'status-review') : pill('Confirmed association', 'status-approved')}</div>
    <div class="case-detail-grid"><div class="detail-box"><div class="detail-label">Entity type</div><div class="detail-value">${escapeHtml(entity.type)}</div></div><div class="detail-box"><div class="detail-label">Relationship</div><div class="detail-value">${escapeHtml(entity.relationship)}</div></div><div class="detail-box"><div class="detail-label">Guardrail fit</div><div class="detail-value">${fitPill(entity.fit)}</div></div><div class="detail-box"><div class="detail-label">Match confidence</div><div class="detail-value">${entity.confidence}% · ${escapeHtml(entity.source)}</div></div></div>
    <h3 class="panel-title" style="font-size:12px;margin:17px 0 8px">Latest observed signal</h3><div class="evidence-card"><div class="evidence-head"><span>${escapeHtml(entity.signal)}</span>${fitPill(entity.fit)}</div><div class="evidence-body">${escapeHtml(entity.detail)}<div class="evidence-meta"><span>Observed ${escapeHtml(exactTime(entity.observedAt))}</span><span>Cadence ${escapeHtml(entity.cadence)}</span><span>Source ${escapeHtml(entity.sourceHealth)}</span></div><div class="evidence-meta"><a class="evidence-link" href="${escapeHtml(entity.evidenceUrl)}" target="_blank" rel="noopener noreferrer">View sample evidence ${icon('external')}</a></div></div></div>
    ${entity.guardrailAssessment ? `<div class="detail-box"><div class="detail-label">Current guardrail assessment</div><div class="detail-value">${escapeHtml(entity.guardrailAssessment)}</div></div>` : ''}
    <div class="detail-box"><div class="detail-label">Suggested next step</div><div class="detail-value">${escapeHtml(entity.nextStep)}</div></div>
    ${isCandidate ? `<hr class="panel-divider"><div class="helper-box"><strong>Candidate associations are never watched by default.</strong> Confirm only when the provider can validate this relationship through its own records or review process.</div>` : ''}`;
  let footer = `<button class="button button-secondary" data-action="close-panel">Close</button>`;
  if (isCandidate) footer += `<span style="flex:1"></span><button class="button button-danger" data-action="reject-entity" data-id="${entity.id}">Reject</button><button class="button button-primary" data-action="confirm-entity" data-id="${entity.id}">${icon('check')}Confirm association</button>`;
  openPanel(entity.name, `${merchant?.name || 'Merchant'} · ${entity.source}`, body, footer);
}

function casePanel(caseId) {
  const caseItem = caseById(caseId);
  if (!caseItem) return;
  const merchant = merchantById(caseItem.merchantId);
  const entity = entityById(caseItem.entityId);
  const riskExplanation = caseItem.type === 'Risk deviation' ? 'Potential risk deviation. The provider reviewer decides what action, if any, is appropriate.' : caseItem.type === 'Growth signal' ? 'Potential expansion opportunity. The relationship manager decides whether follow-up is useful.' : 'Association needs provider confirmation. This signal does not verify ownership.';
  const reassessmentNote = caseItem.reassessmentNeeded ? `<div class="helper-box"><strong>Guardrails changed since this case was created.</strong> The original finding is preserved. The current entity check is ${entity?.fit === 'within' ? 'within the updated guardrails' : entity?.fit === 'outside' ? 'still outside the updated guardrails' : 'awaiting an updated assessment'}. Review the current context before deciding the case outcome. The provider retains the risk decision.</div>` : '';
  const body = `<div class="case-summary-row">${priorityPill(caseItem.priority)}<span class="role-pill">${escapeHtml(caseItem.type)}</span>${pill(caseItem.status)}</div>
    ${reassessmentNote}
    <div class="case-detail-grid"><div class="detail-box"><div class="detail-label">Merchant</div><div class="detail-value">${escapeHtml(merchant?.name || 'Unknown merchant')}</div></div><div class="detail-box"><div class="detail-label">Provider merchant ID</div><div class="detail-value mono">${escapeHtml(merchant?.providerId || '—')}</div></div><div class="detail-box"><div class="detail-label">Observed entity</div><div class="detail-value">${escapeHtml(entity?.name || '—')}</div></div><div class="detail-box"><div class="detail-label">Confidence</div><div class="detail-value">${caseItem.confidence}% · ${escapeHtml(caseItem.source)}</div></div></div>
    <h3 class="panel-title" style="font-size:12px;margin:17px 0 8px">What changed</h3><div class="evidence-card"><div class="evidence-head"><span>${escapeHtml(caseItem.title)}</span>${priorityPill(caseItem.priority)}</div><div class="evidence-body">${escapeHtml(caseItem.evidence)}<div class="evidence-meta"><span>Observed ${escapeHtml(exactTime(caseItem.createdAt))}</span><span>Source ${escapeHtml(caseItem.source)}</span></div>${entity?.evidenceUrl ? `<div class="evidence-meta"><a class="evidence-link" href="${escapeHtml(entity.evidenceUrl)}" target="_blank" rel="noopener noreferrer">Open sample evidence ${icon('external')}</a></div>` : ''}</div></div>
    <div class="case-detail-grid"><div class="detail-box"><div class="detail-label">Guardrail context at case creation</div><div class="detail-value">${escapeHtml(caseItem.guardrail)}</div></div><div class="detail-box"><div class="detail-label">Why it may matter</div><div class="detail-value">${escapeHtml(riskExplanation)}</div></div></div>
    ${caseItem.reassessmentNeeded ? `<div class="detail-box"><div class="detail-label">Current guardrail check</div><div class="detail-value">${escapeHtml(caseItem.currentGuardrail || '')}. ${escapeHtml(caseItem.currentAssessment || '')}</div></div>` : ''}
    <div class="detail-box"><div class="detail-label">Suggested next step</div><div class="detail-value">${escapeHtml(caseItem.recommendation)}</div></div>
    <hr class="panel-divider"><div class="case-summary-row">${pill(caseItem.crmStatus, caseItem.crmStatus.includes('Synced') ? 'sync-synced' : 'sync-not-synced')}<span class="secondary-cell">CRM delivery</span></div>`;
  const footer = `<button class="button button-secondary" data-action="close-panel">Close</button><span style="flex:1"></span>${caseItem.status !== 'Reviewed' && caseItem.status !== 'Closed' ? `<button class="button button-secondary" data-action="update-case-status" data-id="${caseItem.id}" data-status="Reviewed">Mark reviewed</button>` : `<button class="button button-secondary" data-action="update-case-status" data-id="${caseItem.id}" data-status="New">Reopen</button>`}<button class="button button-primary" data-action="sync-case" data-id="${caseItem.id}">${icon('refresh')}${caseItem.crmStatus.includes('Synced') ? 'Sync again' : 'Send to CRM'}</button>`;
  openPanel(caseItem.title, `${caseItem.id} · ${merchant?.name || 'Merchant'} · ${caseItem.type}`, body, footer);
}

function merchantInfoPanel(merchantId) {
  const merchant = merchantById(merchantId);
  if (!merchant) return;
  const relatedEntities = data.entities.filter((entity) => entity.merchantId === merchant.id);
  const body = `<div class="case-summary-row">${merchantCell(merchant)}${pill(merchant.mappingStatus)}</div><div class="case-detail-grid"><div class="detail-box"><div class="detail-label">Provider ID</div><div class="detail-value mono">${escapeHtml(merchant.providerId)}</div></div><div class="detail-box"><div class="detail-label">Relationship</div><div class="detail-value">${escapeHtml(merchant.relationship)}</div></div><div class="detail-box"><div class="detail-label">Approved business</div><div class="detail-value">${escapeHtml(merchant.business)}</div></div><div class="detail-box"><div class="detail-label">CRM status</div><div class="detail-value">${escapeHtml(merchant.crmStatus)}</div></div></div><h3 class="panel-title" style="font-size:12px;margin:17px 0 8px">Entity associations</h3>${relatedEntities.map((entity) => `<div class="detail-box" style="margin-bottom:8px"><div class="case-summary-row">${entityBadge(entity)}<strong style="font-size:10px;color:#34443a">${escapeHtml(entity.name)}</strong>${pill(entity.status === 'candidate' ? 'Candidate' : 'Confirmed')}</div><div class="secondary-cell">${escapeHtml(entity.relationship)}</div></div>`).join('') || '<p class="page-subtitle">No associated entities yet.</p>'}`;
  const footer = `<button class="button button-secondary" data-action="close-panel">Close</button><span style="flex:1"></span><button class="button button-secondary" data-action="edit-merchant" data-id="${merchant.id}">${icon('edit')}Edit record</button>${merchant.status === 'pending' && merchant.providerId && merchant.domain ? `<button class="button button-primary" data-action="approve-merchant" data-id="${merchant.id}">${icon('check')}Approve</button>` : ''}`;
  openPanel(merchant.name, `${merchant.providerId} · ${merchant.source}`, body, footer);
}

function templateInfoPanel() {
  const template = data.providerTemplate || { version: '1.3', market: 'India', checks: [], riskFirst: true };
  const checks = ['Domain and website changes', 'Products and policy drift', 'New markets or business models', 'Confirmed company and founder activity'];
  const signalOptions = checks.map((check, index) => {
    const inputId = `template-check-${index}`;
    return `<label class="template-option-row" for="${inputId}"><input id="${inputId}" class="template-option-input" type="checkbox" name="checks" value="${escapeHtml(check)}" ${template.checks.includes(check) ? 'checked' : ''} /><span class="template-option-label">${escapeHtml(check)}</span></label>`;
  }).join('');
  const body = `<form data-form="template" class="template-info-form"><div class="form-grid template-info-grid">
    <div class="field"><label for="template-market">Market</label><select id="template-market" name="market"><option ${template.market === 'India' ? 'selected' : ''}>India</option></select></div>
    <fieldset class="field full template-option-group"><legend class="template-option-legend">Signal categories to evaluate</legend><div class="template-option-grid">${signalOptions}</div></fieldset>
    <fieldset class="field full template-option-group"><legend class="template-option-legend">Risk prioritization</legend><div class="template-option-grid template-option-grid-single"><label class="template-option-row" for="template-risk-first"><input id="template-risk-first" class="template-option-input" type="checkbox" name="riskFirst" ${template.riskFirst ? 'checked' : ''} /><span class="template-option-label">Prioritize out-of-guardrail risk deviations</span></label></div></fieldset>
  </div></form>`;
  const footer = `<button class="button button-secondary" data-action="close-panel">Cancel</button><button class="button button-primary" data-action="save-template">${icon('check')}Save template</button>`;
  openPanel('Default guardrail template', `Provider-managed baseline · version ${template.version}`, body, footer);
}

function addMonitoringForMerchant(merchant) {
  const exists = data.entities.some((entity) => entity.merchantId === merchant.id && entity.type === 'Merchant domain');
  if (exists || merchant.status !== 'approved' || !merchant.domain) return;
  data.entities.push({
    id: `entity-${merchant.id}-domain`, merchantId: merchant.id, name: merchant.domain, type: 'Merchant domain', relationship: 'Approved domain', status: 'confirmed', source: 'Website monitor', signal: 'Monitoring setup started', signalType: 'stable', fit: 'pending', observedAt: new Date().toISOString(), lastCheckedAt: new Date().toISOString(), cadence: 'Daily website check · sample', confidence: 100, sourceHealth: 'Healthy', detail: 'The approved domain was added to the sample monitoring set after the provider approved the merchant record mapping.', evidenceUrl: 'https://evidence.example/monitoring/initial-domain', nextStep: 'Review updates as evidence arrives.'
  });
}

function approveMerchant(merchantId) {
  const merchant = merchantById(merchantId);
  if (!merchant) return;
  if (!merchant.providerId.trim() || !isValidDomain(merchant.domain)) {
    showToast('Add a stable provider ID and valid approved domain before approval.', 'error');
    return;
  }
  merchant.status = 'approved';
  merchant.mappingStatus = 'Approved';
  merchant.updatedAt = new Date().toISOString();
  addMonitoringForMerchant(merchant);
  persist();
  closePanel();
  renderApp();
  showToast('Record mapping approved. Domain monitoring setup has started.');
}

function confirmEntity(entityId, confirm = true) {
  const entity = entityById(entityId);
  if (!entity) return;
  const merchant = merchantById(entity.merchantId);
  if (!merchant || merchant.status !== 'approved') {
    showToast('Approve the merchant record before confirming associated entities.', 'error');
    return;
  }
  entity.status = confirm ? 'confirmed' : 'rejected';
  entity.fit = confirm ? 'pending' : 'candidate';
  entity.sourceHealth = confirm ? 'Healthy' : 'Rejected';
  entity.relationship = confirm ? entity.relationship.replace('Possible ', '').replace('candidate', 'provider-confirmed') : 'Rejected by provider';
  entity.cadence = confirm ? 'Event or periodic update · sample' : 'Not monitored';
  entity.signal = confirm ? 'Association confirmed · waiting for first signal' : 'Association rejected · not monitored';
  if (confirm) entity.detail = 'The provider confirmed this association. Monitoring is now enabled. The first signal evaluation will determine guardrail fit.';
  entity.lastCheckedAt = new Date().toISOString();
  if (confirm) {
    const hasCase = data.cases.some((caseItem) => caseItem.entityId === entity.id && caseItem.type === 'Verification' && caseItem.status !== 'Reviewed');
    if (hasCase) {
      const caseItem = data.cases.find((item) => item.entityId === entity.id && item.type === 'Verification');
      if (caseItem) caseItem.status = 'Reviewed';
    }
  }
  persist();
  closePanel();
  renderApp();
  showToast(confirm ? `${entity.name} confirmed and added to monitoring.` : `${entity.name} rejected and kept outside monitoring.`);
}

function syncSampleRecords() {
  data.integrations.lastSync = new Date().toISOString();
  data.integrations.syncCount += 1;
  let added = 0;
  if (!data.merchants.some((merchant) => merchant.id === 'merchant-1136')) {
    data.merchants.unshift({
      id: 'merchant-1136', providerId: 'merchant_1136', name: 'Juniper Home', legalName: 'Juniper Home Retail Pvt Ltd', domain: 'juniperhome.in', relationship: 'Merchant', source: 'Provider onboarding', crmSystem: 'Salesforce', crmStatus: 'Sample', mappingStatus: 'Needs approval', status: 'pending', initials: 'JH', hue: 'green', business: 'Home organization and storage products', businessModel: 'D2C retail', categories: ['Home organization', 'Storage'], markets: [data.providerTemplate?.market || 'India'], domains: ['juniperhome.in'], template: `${data.providerTemplate?.market || 'India'} · v${data.providerTemplate?.version || '1.3'}`, updatedAt: new Date().toISOString(),
    });
    added = 1;
  }
  persist();
  renderApp();
  showToast(added ? 'Backend sync complete. 1 sample onboarding record added.' : 'Backend sync complete. No new sample records found.');
}

function renderAllAndKeepSearch(input) {
  const selectionStart = input.selectionStart;
  const selectionEnd = input.selectionEnd;
  searchQuery = input.value;
  renderPage();
  const replacement = document.querySelector('[data-page-search]');
  if (replacement) {
    replacement.focus();
    replacement.setSelectionRange(selectionStart, selectionEnd);
  }
}

document.addEventListener('click', (event) => {
  const nav = event.target.closest('[data-action="navigate"]');
  if (nav) {
    activePage = nav.dataset.page;
    searchQuery = '';
    renderApp();
    return;
  }
  const target = event.target.closest('[data-action]');
  if (!target) {
    if (event.target.classList.contains('overlay')) closePanel();
    return;
  }
  const { action, id } = target.dataset;
  if (action === 'filter') {
    filters[target.dataset.filterKey] = target.dataset.filterValue;
    renderPage();
  } else if (action === 'toggle-monitoring-merchant') {
    expandedMonitoringMerchantId = expandedMonitoringMerchantId === id ? null : id;
    renderPage();
  } else if (action === 'add-merchant') {
    addMerchantPanel();
  } else if (action === 'create-merchant') {
    const form = document.querySelector('form[data-form="add-merchant"]');
    if (!form || !form.reportValidity()) return;
    const values = new FormData(form);
    const providerId = String(values.get('providerId') || '').trim();
    const domain = normalizeDomain(values.get('domain') || '');
    if (!isValidDomain(domain)) {
      showToast('Enter a valid merchant domain.', 'error');
      return;
    }
    if (data.merchants.some((merchant) => merchant.providerId === providerId)) {
      showToast('That provider merchant ID is already in use.', 'error');
      return;
    }
    const crmProduct = String(values.get('crmProduct') || data.integrations.crmSetup?.product || 'Salesforce');
    const crmRecordId = String(values.get('crmRecordId') || '').trim();
    const workspaceUrl = String(values.get('workspaceUrl') || '').trim();
    const apiUrl = String(values.get('apiUrl') || '').trim();
    if (!isSafeCrmUrl(workspaceUrl, true) || !isSafeCrmUrl(apiUrl, true)) {
      showToast('Use valid HTTPS URLs without credentials or query tokens.', 'error');
      return;
    }
    const name = String(values.get('name') || '').trim();
    const relationship = 'Merchant';
    const market = data.providerTemplate?.market || 'India';
    const categories = String(values.get('categories') || '').split(',').map((value) => value.trim()).filter(Boolean);
    const crmConfigured = Boolean(workspaceUrl || data.integrations.crmSetup?.workspaceUrl);
    const merchant = {
      id: `merchant-${Date.now()}`, providerId, name, legalName: name, domain, relationship,
      source: 'Manual entry', crmSystem: crmProduct, crmRecordId, crmStatus: crmRecordId ? (crmConfigured ? 'Mapping ready' : 'Connection needed') : 'Record mapping needed', mappingStatus: 'Needs approval', status: 'pending',
      initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase(), hue: 'blue',
      business: String(values.get('business') || '').trim(), businessModel: 'Not specified', categories, markets: [market], domains: [domain],
      template: `${market} · v${data.providerTemplate?.version || '1.3'}`, updatedAt: new Date().toISOString(),
    };
    data.integrations.crmSetup = {
      ...(data.integrations.crmSetup || {}),
      product: crmProduct,
      workspaceUrl: workspaceUrl || data.integrations.crmSetup?.workspaceUrl || '',
      apiUrl: apiUrl || data.integrations.crmSetup?.apiUrl || '',
      scopes: ['merchant_records', 'risk_cases'],
      status: crmConfigured ? 'Configured locally' : 'Setup needed',
      savedAt: new Date().toISOString(),
    };
    data.merchants.unshift(merchant);
    activePage = 'connections';
    filters.connections = 'approval';
    searchQuery = '';
    persist();
    closePanel();
    renderApp();
    showToast('Merchant added. Approve the record to start monitoring.');
  } else if (action === 'sync-records') {
    syncSampleRecords();
  } else if (action === 'edit-merchant') {
    editMerchantPanel(id);
  } else if (action === 'view-merchant') {
    merchantInfoPanel(id);
  } else if (action === 'approve-merchant') {
    approveMerchant(id);
  } else if (action === 'save-merchant') {
    const form = document.querySelector(`form[data-form="merchant"][data-id="${CSS.escape(id)}"]`);
    if (form && !form.reportValidity()) return;
    const values = new FormData(form);
    const merchant = merchantById(id);
    if (!merchant) return;
    const nextProviderId = String(values.get('providerId') || '').trim();
    if (data.merchants.some((item) => item.id !== id && item.providerId === nextProviderId)) {
      showToast('That provider merchant ID is already mapped to another record.', 'error');
      return;
    }
    const oldDomain = merchant.domain;
    merchant.name = String(values.get('name') || '').trim();
    merchant.providerId = nextProviderId;
    merchant.domain = normalizeDomain(values.get('domain') || '');
    merchant.relationship = String(values.get('relationship') || merchant.relationship);
    merchant.crmSystem = String(values.get('crmProduct') || merchant.crmSystem || 'Salesforce');
    merchant.crmRecordId = String(values.get('crmRecordId') || '').trim();
    merchant.crmStatus = merchant.crmRecordId ? 'Record mapped' : 'Needs mapping';
    merchant.business = String(values.get('business') || '').trim();
    if (!merchant.domains) merchant.domains = [];
    if (oldDomain && merchant.domains.includes(oldDomain)) merchant.domains = merchant.domains.map((domain) => domain === oldDomain ? merchant.domain : domain).filter(Boolean);
    else if (merchant.domain && !merchant.domains.includes(merchant.domain)) merchant.domains = [...merchant.domains, merchant.domain];
    merchant.mappingStatus = merchant.providerId && isValidDomain(merchant.domain) ? (merchant.status === 'approved' ? 'Approved' : 'Ready to approve') : 'Missing or invalid mapping input';
    merchant.updatedAt = new Date().toISOString();
    persist();
    closePanel();
    renderApp();
    showToast('Merchant record changes saved.');
  } else if (action === 'edit-guardrail') {
    editGuardrailPanel(id);
  } else if (action === 'save-guardrail') {
    const form = document.querySelector(`form[data-form="guardrail"][data-id="${CSS.escape(id)}"]`);
    if (!form) return;
    const values = new FormData(form);
    const merchant = merchantById(id);
    if (!merchant) return;
    if (!merchant.hasOverride && !merchant.templateSnapshot) {
      merchant.templateSnapshot = { businessModel: merchant.businessModel, markets: merchant.markets.slice(), business: merchant.business, categories: merchant.categories.slice(), domains: merchant.domains.slice() };
    }
    merchant.businessModel = String(values.get('businessModel') || '').trim();
    merchant.markets = String(values.get('markets') || '').split(',').map((value) => value.trim()).filter(Boolean);
    merchant.business = String(values.get('business') || '').trim();
    merchant.categories = String(values.get('categories') || '').split(',').map((value) => value.trim()).filter(Boolean);
    merchant.domains = String(values.get('domains') || '').split(',').map((value) => value.trim().replace(/^https?:\/\//, '').replace(/\/$/, '')).filter(Boolean);
    merchant.hasOverride = true;
    merchant.updatedAt = new Date().toISOString();
    reevaluateMerchantSignals(merchant);
    persist();
    closePanel();
    renderApp();
    showToast(`Guardrails saved for ${merchant.name}. Existing signals were rechecked and affected cases remain for provider review.`);
  } else if (action === 'reset-guardrail') {
    const merchant = merchantById(id);
    if (!merchant) return;
    if (merchant.templateSnapshot) {
      Object.assign(merchant, {
        businessModel: merchant.templateSnapshot.businessModel,
        markets: merchant.templateSnapshot.markets,
        business: merchant.templateSnapshot.business,
        categories: merchant.templateSnapshot.categories,
        domains: merchant.templateSnapshot.domains,
      });
    }
    merchant.hasOverride = false;
    merchant.updatedAt = new Date().toISOString();
    reevaluateMerchantSignals(merchant);
    persist();
    closePanel();
    renderApp();
    showToast('Merchant override cleared. Inherited template remains active.');
  } else if (action === 'template-info') {
    templateInfoPanel();
  } else if (action === 'save-template') {
    const form = document.querySelector('form[data-form="template"]');
    if (!form) return;
    const values = new FormData(form);
    const currentVersion = data.providerTemplate?.version || '1.3';
    const [major = '1', minor = '3'] = currentVersion.split('.');
    data.providerTemplate = {
      version: `${major}.${Number(minor) + 1}`,
      market: String(values.get('market') || 'India'),
      checks: values.getAll('checks'),
      riskFirst: values.has('riskFirst'),
    };
    persist();
    closePanel();
    renderApp();
    showToast(`Provider template updated to v${data.providerTemplate.version}. Existing merchant guardrails were left unchanged.`);
  } else if (action === 'open-entity') {
    entityPanel(id);
  } else if (action === 'confirm-entity') {
    confirmEntity(id, true);
  } else if (action === 'reject-entity') {
    confirmEntity(id, false);
  } else if (action === 'open-case') {
    casePanel(id);
  } else if (action === 'sync-case') {
    const caseItem = caseById(id);
    if (!caseItem) return;
    caseItem.crmStatus = 'Prepared';
    caseItem.externalCaseId = `CRM-${caseItem.id.split('-').pop()}`;
    caseItem.crmSyncedAt = new Date().toISOString();
    persist();
    casePanel(id);
    renderPage();
    showToast(`Case ${caseItem.id} prepared for CRM delivery. No live request was sent.`);
  } else if (action === 'update-case-status') {
    const caseItem = caseById(id);
    if (!caseItem) return;
    caseItem.status = target.dataset.status;
    if (caseItem.status === 'Reviewed') caseItem.reassessmentNeeded = false;
    caseItem.updatedAt = new Date().toISOString();
    persist();
    casePanel(id);
    renderPage();
    showToast(`Case status updated to ${caseItem.status}.`);
  } else if (action === 'refresh-signals') {
    data.entities.forEach((entity) => {
      if (entity.status === 'confirmed') entity.lastCheckedAt = new Date().toISOString();
    });
    persist();
    renderApp();
    showToast('Sample monitoring feed refreshed.');
  } else if (action === 'close-panel') {
    closePanel();
  } else if (action === 'notify-template') {
    showToast('Template editing is represented by merchant-level overrides in this prototype.');
  }
});

document.addEventListener('input', (event) => {
  if (event.target.matches('[data-page-search]')) renderAllAndKeepSearch(event.target);
});

document.addEventListener('change', (event) => {
  if (event.target.matches('[data-sort="connections"]')) {
    data.merchants.sort((a, b) => event.target.value === 'name' ? a.name.localeCompare(b.name) : new Date(b.updatedAt) - new Date(a.updatedAt));
    persist();
    renderPage();
  }
  if (event.target.matches('[data-sort="monitoring"]')) {
    filters.monitoringSource = event.target.value;
    renderPage();
  }
  if (event.target.matches('[data-sort="cases"]')) {
    filters.casePriority = event.target.value;
    renderPage();
  }
});

document.addEventListener('submit', (event) => {
  if (event.target.matches('form[data-form]')) event.preventDefault();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && activeDrawer) closePanel();
  if (event.key === 'Enter' && event.target.matches('[data-page-search]')) event.preventDefault();
});

renderApp();
