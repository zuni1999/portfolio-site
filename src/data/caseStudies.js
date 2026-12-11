const files = import.meta.glob('./cases/*.json', { import: 'default' })
export const caseOrder = ['r3p', 'thakeel', 'esg', 'kluger', 'hdl', 'dustro', 'kean', 'athletes', 'gotai', 'get-sponsor', 'career-domains', 'septem-systems', 'aswad-labs']
export const caseNames = ['R3P', 'Thakeel Al-Arabia', 'ESG Tree', 'Kluger IoT', 'HDL Smart Building', 'Dustro', 'Kean Fire Safety', 'Athletes Only', 'GotAI', 'Get Sponsor', 'Career Domains', 'Septem Systems', 'Aswad Labs']
export const loadCaseStudy = slug => files[`./cases/${slug}.json`]?.()
