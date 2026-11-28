// The 15 research streams in data.json, by index. One table drives the page
// builder, the patch applier, and the patch validator so they cannot drift.
export const STREAMS = [
  { idx: 0,  key: 'power-pages',       label: 'Power Pages',      short: 'Power Pages',         type: 'Low-code website / portal builder',  formerly: 'Adxstudio Portals → Dynamics 365 Portals → Power Apps portals' },
  { idx: 1,  key: 'power-apps',        label: 'Power Apps',       short: 'Power Apps',          type: 'Low-code application development',   formerly: 'PowerApps (2015–2020)' },
  { idx: 2,  key: 'power-automate',    label: 'Power Automate',   short: 'Power Automate',      type: 'Workflow automation & RPA',          formerly: 'Microsoft Flow (2016–2019)' },
  { idx: 3,  key: 'dataverse',         label: 'Dataverse',        short: 'Dataverse',           type: 'Cloud data platform',                formerly: 'Common Data Service; briefly “Dataflex” (2020)' },
  { idx: 4,  key: 'power-bi',          label: 'Power BI',         short: 'Power BI',            type: 'Business intelligence & analytics',  formerly: 'Power BI for Office 365 (2013–2015)' },
  { idx: 5,  key: 'power-fx',          label: 'Power Fx',         short: 'Power Fx',            type: 'Low-code formula language',          formerly: 'Canvas-app formulas' },
  { idx: 6,  key: 'conversational-ai', label: 'Copilot Studio',   short: 'Copilot Studio',      type: 'Conversational AI & agents',         formerly: 'Power Virtual Agents (2019–2023)' },
  { idx: 7,  key: 'brand-strategy',    label: 'Brand & strategy', short: 'Brand & strategy',    type: 'Platform history' },
  { idx: 8,  key: 'ai-copilot',        label: 'AI & Copilot',     short: 'AI & Copilot era',    type: 'AI capabilities' },
  { idx: 9,  key: 'timeline',          label: 'Conferences',      short: 'Conferences',         type: 'Chronology' },
  { idx: 10, key: 'analyst-market',    label: 'Analyst & market', short: 'Analyst & market',    type: 'Market reception' },
  { idx: 11, key: 'press-coverage',    label: 'Press',            short: 'Press coverage',      type: 'Media reception' },
  { idx: 12, key: 'licensing',         label: 'Licensing',        short: 'Licensing & pricing', type: 'Commercial history' },
  { idx: 13, key: 'governance-alm',    label: 'Governance & ALM', short: 'Governance & ALM',    type: 'Administration & lifecycle' },
  { idx: 14, key: 'community-sources', label: 'Community',        short: 'Community & sources', type: 'Historiography' },
];

export const fileFor = (key) => (key === 'main' ? 'index.html' : `${key}.html`);

export const SOURCE_TYPES = ['official', 'press', 'analyst', 'community', 'primary-archive', 'conference'];
