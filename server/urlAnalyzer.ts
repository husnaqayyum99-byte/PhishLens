import type {
  AnalysisIndicator,
  IndicatorSeverity,
  ParsedUrlStructure,
  RiskLevel,
  UrlAnalysisResult,
} from '../src/types/analysis.ts';

interface BrandReference {
  name: string;
  coreTokens: string[];
  officialDomains: string[];
}

const BRAND_REFERENCES: BrandReference[] = [
  { name: 'Easypaisa', coreTokens: ['easypaisa'], officialDomains: ['easypaisa.com.pk'] },
  { name: 'JazzCash', coreTokens: ['jazzcash'], officialDomains: ['jazzcash.com.pk'] },
  { name: 'Jazz', coreTokens: ['jazz'], officialDomains: ['jazz.com.pk'] },
  { name: 'HBL', coreTokens: ['hbl', 'habibbank'], officialDomains: ['hbl.com', 'hblibank.com'] },
  { name: 'Meezan Bank', coreTokens: ['meezanbank', 'meezan'], officialDomains: ['meezanbank.com'] },
  { name: 'UBL', coreTokens: ['ubldigital', 'ubl'], officialDomains: ['ubldigital.com'] },
  { name: 'MCB Bank', coreTokens: ['mcb'], officialDomains: ['mcb.com.pk'] },
  { name: 'Bank Alfalah', coreTokens: ['bankalfalah', 'alfalah'], officialDomains: ['bankalfalah.com'] },
  { name: 'Allied Bank', coreTokens: ['alliedbank', 'abl'], officialDomains: ['abl.com'] },
  { name: 'Askari Bank', coreTokens: ['askaribank'], officialDomains: ['askaribank.com'] },
  { name: 'Faysal Bank', coreTokens: ['faysalbank'], officialDomains: ['faysalbank.com'] },
  { name: 'NayaPay', coreTokens: ['nayapay'], officialDomains: ['nayapay.com'] },
  { name: 'SadaPay', coreTokens: ['sadapay'], officialDomains: ['sadapay.pk'] },
  { name: 'NADRA', coreTokens: ['nadra'], officialDomains: ['nadra.gov.pk'] },
  { name: 'BISP / Ehsaas', coreTokens: ['bisp', 'ehsaas'], officialDomains: ['bisp.gov.pk'] },
  { name: 'HEC Pakistan', coreTokens: ['hec'], officialDomains: ['hec.gov.pk'] },
  { name: 'FBR', coreTokens: ['fbr'], officialDomains: ['fbr.gov.pk'] },
  { name: 'PTA', coreTokens: ['pta'], officialDomains: ['pta.gov.pk'] },
  { name: 'Telenor', coreTokens: ['telenor'], officialDomains: ['telenor.com.pk'] },
  { name: 'Zong', coreTokens: ['zong'], officialDomains: ['zong.com.pk'] },
  { name: 'Ufone', coreTokens: ['ufone'], officialDomains: ['ufone.com'] },
  { name: 'PTCL', coreTokens: ['ptcl'], officialDomains: ['ptcl.com.pk'] },
  { name: 'Daraz', coreTokens: ['daraz'], officialDomains: ['daraz.pk'] },
  { name: 'WhatsApp', coreTokens: ['whatsapp'], officialDomains: ['whatsapp.com', 'wa.me'] },
  { name: 'Google', coreTokens: ['google'], officialDomains: ['google.com', 'accounts.google.com'] },
  { name: 'Microsoft', coreTokens: ['microsoft'], officialDomains: ['microsoft.com', 'login.microsoftonline.com'] },
  { name: 'PayPal', coreTokens: ['paypal'], officialDomains: ['paypal.com'] },
  { name: 'Facebook', coreTokens: ['facebook'], officialDomains: ['facebook.com', 'fb.com'] },
  { name: 'LinkedIn', coreTokens: ['linkedin'], officialDomains: ['linkedin.com'] },
];

const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'ow.ly',
  'is.gd',
  'buff.ly',
  'rebrand.ly',
  'cutt.ly',
  'rb.gy',
  'shorturl.at',
  'tiny.cc',
  'surl.li',
  'lnkd.in',
  'bitly.com',
  'clk.sh',
  'short.io',
]);

const HIGH_ABUSE_TLDS = new Set([
  'xyz',
  'top',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'buzz',
  'click',
  'loan',
  'win',
  'icu',
  'vip',
  'cfd',
  'sbs',
  'cyou',
  'work',
  'support',
  'quest',
  'monster',
]);

const MULTI_PART_SUFFIXES = new Set([
  'com.pk',
  'org.pk',
  'edu.pk',
  'gov.pk',
  'net.pk',
  'co.uk',
  'org.uk',
  'ac.uk',
  'gov.uk',
  'com.au',
  'co.in',
  'com.br',
]);

const SUSPICIOUS_PATH_KEYWORDS = [
  'otp',
  'mpin',
  'pin',
  'cnic',
  'kyc',
  'verify',
  'verification',
  'suspend',
  'suspended',
  'blocked',
  'reward',
  'prize',
  'winner',
  'scholarship',
  'stipend',
  'grant',
  'bisp',
  'ehsaas',
  'login',
  'signin',
  'password',
  'reset',
  'update-account',
  'claim',
  'bonus',
  'recruitment',
];

const SUSPICIOUS_QUERY_PARAMS = [
  'redirect',
  'redirect_uri',
  'next',
  'url',
  'dest',
  'destination',
  'return',
  'callback',
  'continue',
  'otp',
  'token',
  'pin',
];

const DANGEROUS_SCHEMES = ['javascript:', 'data:', 'vbscript:', 'file:'];

function extractRegistrableDomain(hostname: string): { registrableDomain: string; subdomains: string } {
  const cleanHost = hostname.toLowerCase().replace(/\.$/, '');
  const parts = cleanHost.split('.').filter(Boolean);
  if (parts.length <= 2) {
    return { registrableDomain: cleanHost, subdomains: '' };
  }
  const lastTwo = `${parts[parts.length - 2]}.${parts[parts.length - 1]}`;
  if (MULTI_PART_SUFFIXES.has(lastTwo) && parts.length >= 3) {
    const registrableDomain = `${parts[parts.length - 3]}.${lastTwo}`;
    const subdomains = parts.slice(0, parts.length - 3).join('.');
    return { registrableDomain, subdomains };
  }
  const registrableDomain = lastTwo;
  const subdomains = parts.slice(0, parts.length - 2).join('.');
  return { registrableDomain, subdomains };
}

function isIpv4(hostname: string): boolean {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (!ipv4Regex.test(hostname)) return false;
  return hostname.split('.').every((octet) => {
    const num = Number(octet);
    return num >= 0 && num <= 255;
  });
}

function isIpv6(hostname: string): boolean {
  return hostname.startsWith('[') && hostname.endsWith(']') && hostname.includes(':');
}

function normalizeHomoglyphs(input: string): string {
  return input
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/rn/g, 'm')
    .replace(/vv/g, 'w');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export class UrlValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UrlValidationError';
  }
}

export function analyzeUrlStructure(rawInput: string): UrlAnalysisResult {
  if (typeof rawInput !== 'string') {
    throw new UrlValidationError('Please enter a URL as text.');
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new UrlValidationError('Please paste or type a URL before analyzing.');
  }
  if (trimmed.length > 2048) {
    throw new UrlValidationError('The submitted URL is longer than the 2,048-character limit.');
  }
  if (/\s/.test(trimmed)) {
    throw new UrlValidationError('URLs cannot contain spaces. Please check that you pasted a single link.');
  }

  const lowerTrimmed = trimmed.toLowerCase();
  const matchedDangerousScheme = DANGEROUS_SCHEMES.find((scheme) => lowerTrimmed.startsWith(scheme));
  if (matchedDangerousScheme) {
    return {
      kind: 'url',
      riskLevel: 'High',
      riskScore: 95,
      summary: `This input uses the "${matchedDangerousScheme}" scheme instead of a standard web address, which can execute script or load embedded content in a browser.`,
      parsedStructure: {
        submittedInput: trimmed,
        protocol: matchedDangerousScheme.replace(':', ''),
        hasExplicitProtocol: true,
        hostname: '(none — script or local scheme)',
        subdomains: '',
        registrableDomain: '(none)',
        port: '',
        path: trimmed.slice(matchedDangerousScheme.length, 80),
        queryParamCount: 0,
      },
      checksPerformed: [
        'Protocol & scheme safety validation',
        'Domain and host structure parsing',
      ],
      checksNotPerformed: [
        'PhishLens PK did not open, execute, or fetch this URL',
        'Live DNS resolution, SSL certificates, and external threat feeds were not queried',
      ],
      detectedIndicators: [
        {
          id: 'dangerous-scheme',
          title: 'Non-web executable URL scheme detected',
          severity: 'high',
          evidence: `Scheme: ${matchedDangerousScheme}`,
          explanation:
            'Links starting with javascript:, data:, vbscript:, or file: are not normal websites and can run code or trigger unsafe browser behavior if opened.',
          source: 'structural-rule',
        },
      ],
      recommendedActions: [
        'Do not open, copy into your browser address bar, or forward this string.',
        'Delete the message containing this link and block the sender if it arrived unexpectedly.',
      ],
      assessmentNote:
        'This result is based solely on local structural analysis of the submitted text. PhishLens PK never visits or executes submitted links, and this assessment is not a guarantee.',
      analyzedAt: new Date().toISOString(),
    };
  }

  const hasExplicitProtocol = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  const candidateForParsing = hasExplicitProtocol ? trimmed : `http://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidateForParsing);
  } catch {
    throw new UrlValidationError(
      'That does not look like a valid web address. Example format: https://example.com/verify'
    );
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new UrlValidationError(
      `Unsupported protocol "${parsed.protocol}". Only standard http:// or https:// web links can be inspected.`
    );
  }

  if (!parsed.hostname || (!parsed.hostname.includes('.') && !isIpv6(parsed.hostname) && parsed.hostname !== 'localhost')) {
    throw new UrlValidationError('The URL does not include a valid domain name or host address.');
  }

  const hostname = parsed.hostname.toLowerCase();
  const isIpAddress = isIpv4(hostname) || isIpv6(hostname);
  const { registrableDomain, subdomains } = isIpAddress
    ? { registrableDomain: hostname, subdomains: '' }
    : extractRegistrableDomain(hostname);

  const parsedStructure: ParsedUrlStructure = {
    submittedInput: trimmed,
    protocol: hasExplicitProtocol ? parsed.protocol.replace(':', '') : 'unspecified (missing)',
    hasExplicitProtocol,
    hostname,
    subdomains,
    registrableDomain,
    port: parsed.port,
    path: parsed.pathname || '/',
    queryParamCount: Array.from(parsed.searchParams.keys()).length,
  };

  const indicators: AnalysisIndicator[] = [];
  let score = 0;

  const addIndicator = (
    id: string,
    title: string,
    severity: IndicatorSeverity,
    points: number,
    evidence: string,
    explanation: string
  ) => {
    score += points;
    indicators.push({
      id,
      title,
      severity,
      evidence,
      explanation,
      source: 'structural-rule',
    });
  };

  // 1. Protocol / HTTPS check
  if (!hasExplicitProtocol) {
    addIndicator(
      'missing-protocol',
      'No protocol specified (http:// or https://)',
      'low',
      8,
      `Submitted text: "${trimmed.slice(0, 80)}"`,
      'Without an explicit https:// prefix, it is harder to verify whether the link uses an encrypted connection. Always confirm https:// in official bookmarks.'
    );
  } else if (parsed.protocol === 'http:') {
    addIndicator(
      'insecure-http',
      'Unencrypted HTTP protocol (no HTTPS)',
      'medium',
      22,
      `Protocol: http:// on host "${hostname}"`,
      'Legitimate banks, wallets, universities, and government portals use HTTPS encryption. Entering passwords or OTPs on an HTTP page exposes them in transit.'
    );
  }

  // 2. Credential / @ trick
  if (parsed.username || parsed.password || trimmed.includes('@')) {
    addIndicator(
      'userinfo-at-symbol',
      'Embedded "@" symbol masking the true destination',
      'high',
      38,
      `Userinfo component before "@": "${parsed.username || '(present)'}" -> actual host "${hostname}"`,
      'Attackers place a trusted domain before "@" (for example, https://hbl.com@evil-site.xyz) so you only notice the trusted name, while the browser actually connects to the host after "@".'
    );
  }

  // 3. IP-address-based URL
  if (isIpAddress || hostname === 'localhost') {
    addIndicator(
      'ip-address-host',
      'Raw IP address used instead of a domain name',
      'high',
      36,
      `Host: ${hostname}`,
      'Recognized institutions and employers serve pages on official domain names, not raw numeric IP addresses. Phishing kits often host fake login forms on temporary servers by IP.'
    );
  }

  // 4. URL Shortener
  if (URL_SHORTENERS.has(registrableDomain) || URL_SHORTENERS.has(hostname)) {
    addIndicator(
      'url-shortener',
      'URL shortener obscures the final destination',
      'medium',
      25,
      `Shortener domain: ${registrableDomain}`,
      'Shortened links hide the real website address until clicked. Scammers commonly use shorteners in SMS and WhatsApp messages so recipients cannot spot a fake domain beforehand.'
    );
  }

  // 5. Punycode / IDN homograph
  if (hostname.includes('xn--')) {
    addIndicator(
      'punycode-idn',
      'Internationalized Punycode domain ("xn--")',
      'high',
      32,
      `Hostname contains Punycode label: ${hostname}`,
      'Domains starting with "xn--" encode non-ASCII characters and can visually imitate familiar Latin letters (homograph spoofing). Inspect the domain very carefully.'
    );
  }

  // 6. Brand / Lookalike / Misleading Subdomain Checks
  if (!isIpAddress) {
    const matchedOfficial = BRAND_REFERENCES.find((brand) =>
      brand.officialDomains.some(
        (official) => registrableDomain === official || hostname === official || hostname.endsWith(`.${official}`)
      )
    );

    if (!matchedOfficial) {
      const hostLabels = hostname.split('.');
      const registrableBase = registrableDomain.split('.')[0] ?? '';
      const normalizedRegistrableBase = normalizeHomoglyphs(registrableBase);

      let brandMatched = false;

      // Check misleading subdomain containing a known brand or .com/.pk decoy
      if (subdomains) {
        for (const brand of BRAND_REFERENCES) {
          const hitToken = brand.coreTokens.find(
            (token) => token.length >= 3 && subdomains.includes(token)
          );
          if (hitToken) {
            brandMatched = true;
            addIndicator(
              'misleading-subdomain-brand',
              `Brand name "${brand.name}" placed in subdomain instead of main domain`,
              'high',
              40,
              `Subdomain: "${subdomains}" · True domain: "${registrableDomain}"`,
              `This link places "${hitToken}" in the subdomain to look like ${brand.name}, but the actual website controlling the page is "${registrableDomain}". Official sites use their own domain (${brand.officialDomains[0]}).`
            );
            break;
          }
        }
      }

      // Check brand name embedded in a non-official registrable domain (e.g., easypaisa-claim-pk.xyz)
      if (!brandMatched) {
        for (const brand of BRAND_REFERENCES) {
          const hitToken = brand.coreTokens.find(
            (token) =>
              token.length >= 4 &&
              (registrableBase.includes(token) || normalizedRegistrableBase.includes(token))
          );
          if (hitToken) {
            brandMatched = true;
            addIndicator(
              'lookalike-brand-domain',
              `Domain contains "${brand.name}" keyword on an unofficial domain`,
              'high',
              36,
              `Domain: "${registrableDomain}" (Official example: ${brand.officialDomains[0]})`,
              `Phishing campaigns frequently register extra words around a trusted name (such as "-verify", "-pk", or "-reward"). Verify whether "${registrableDomain}" is officially published by ${brand.name}.`
            );
            break;
          }
        }
      }

      // Check Levenshtein typosquatting against major brand tokens (for tokens >= 5 chars)
      if (!brandMatched && registrableBase.length >= 4) {
        for (const brand of BRAND_REFERENCES) {
          const typoMatch = brand.coreTokens.find((token) => {
            if (token.length < 5) return false;
            const distRaw = levenshtein(registrableBase, token);
            const distNorm = levenshtein(normalizedRegistrableBase, token);
            return (distRaw > 0 && distRaw <= 2) || (distNorm >= 0 && distNorm <= 2 && registrableBase !== token);
          });
          if (typoMatch) {
            addIndicator(
              'typosquatting-domain',
              `Spelling closely mimics "${brand.name}"`,
              'high',
              38,
              `Submitted domain "${registrableDomain}" resembles "${brand.officialDomains[0]}"`,
              `Small spelling tweaks or character swaps (like "0" for "o" or "1" for "l") are a classic lookalike technique designed to fool quick reading on mobile screens.`
            );
            break;
          }
        }
      }

      // Check decoy structure like ".com." inside subdomain (e.g., bank.com.verify.xyz)
      if (subdomains && /\b(com|org|gov|edu|pk)\b/.test(subdomains)) {
        addIndicator(
          'decoy-tld-subdomain',
          'Subdomain mimics a full website address',
          'high',
          28,
          `Subdomain portion "${subdomains}" includes ".com/.gov/.pk" before "${registrableDomain}"`,
          'Placing ".com" or ".gov" inside a subdomain tricks readers into stopping early, while the browser actually loads the domain on the far right.'
        );
      }

      // Check excessive subdomains
      const subdomainParts = subdomains ? subdomains.split('.').filter(Boolean) : [];
      if (subdomainParts.length >= 3 || hostLabels.length >= 5) {
        addIndicator(
          'excessive-subdomains',
          'Unusually deep subdomain chain',
          'medium',
          16,
          `Hostname has ${hostLabels.length} dot-separated levels: ${hostname}`,
          'Legitimate consumer links rarely need three or more nested subdomains. Attackers often stack subdomains to push the real domain out of view on mobile screens.'
        );
      }
    }
  }

  // 7. High-abuse / uncommon TLD
  const tld = registrableDomain.split('.').pop() ?? '';
  if (!isIpAddress && HIGH_ABUSE_TLDS.has(tld)) {
    addIndicator(
      'uncommon-tld',
      `High-abuse top-level domain (.${tld})`,
      'medium',
      16,
      `TLD: .${tld} on "${registrableDomain}"`,
      `While .${tld} domains are not automatically malicious, inexpensive top-level domains are disproportionately used in disposable scam campaigns compared to official .pk, .gov.pk, .edu.pk, or .com domains.`
    );
  }

  // 8. Suspicious path / query keywords
  const fullPathAndQuery = `${parsed.pathname}${parsed.search}`.toLowerCase();
  const matchedKeywords = SUSPICIOUS_PATH_KEYWORDS.filter((kw) => fullPathAndQuery.includes(kw));
  if (matchedKeywords.length > 0) {
    const severity: IndicatorSeverity = matchedKeywords.length >= 2 ? 'high' : 'medium';
    const points = matchedKeywords.length >= 2 ? 22 : 12;
    addIndicator(
      'suspicious-keywords',
      'Credential, verification, or reward terms in URL path',
      severity,
      points,
      `Matched terms: ${matchedKeywords.slice(0, 5).join(', ')}`,
      'Words related to OTPs, PINs, CNIC verification, account suspension, rewards, or scholarships in an unfamiliar link often lead to credential-harvesting forms.'
    );
  }

  // 9. Open-redirect / sensitive query parameters
  const paramKeys = Array.from(parsed.searchParams.keys()).map((k) => k.toLowerCase());
  const suspiciousParamsFound = paramKeys.filter((k) => SUSPICIOUS_QUERY_PARAMS.includes(k));
  if (suspiciousParamsFound.length > 0) {
    addIndicator(
      'suspicious-query-params',
      'Redirect or sensitive query parameters present',
      'medium',
      14,
      `Parameters: ${suspiciousParamsFound.map((p) => `?${p}=`).join(', ')}`,
      'Parameters like redirect=, url=, or next= can forward you to another site after clicking, or pass sensitive session tokens.'
    );
  }

  // 10. Non-standard port or excessive length / percent encoding
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    addIndicator(
      'non-standard-port',
      `Non-standard network port (:${parsed.port})`,
      'medium',
      18,
      `Port :${parsed.port} on ${hostname}`,
      'Official public websites almost always use standard web ports (80 or 443). Unusual port numbers frequently point to temporary or unauthorized servers.'
    );
  }

  const percentEncodedCount = (trimmed.match(/%[0-9a-fA-F]{2}/g) || []).length;
  if (trimmed.length > 140 || percentEncodedCount >= 6) {
    addIndicator(
      'length-or-encoding',
      'Long or heavily encoded URL string',
      'low',
      8,
      `Length: ${trimmed.length} chars · Encoded sequences: ${percentEncodedCount}`,
      'Very long or heavily percent-encoded links make it difficult to read where the link actually goes on a mobile screen.'
    );
  }

  const clampedScore = Math.min(100, Math.max(0, score));
  let riskLevel: RiskLevel = 'Low';
  if (clampedScore >= 60) {
    riskLevel = 'High';
  } else if (clampedScore >= 25) {
    riskLevel = 'Medium';
  }

  let summary: string;
  if (riskLevel === 'High') {
    summary = `Multiple high-risk structural patterns were detected in this URL (actual domain: ${registrableDomain}). Treat this link as suspicious and avoid opening it.`;
  } else if (riskLevel === 'Medium') {
    summary = `Some structural warning signs were detected in this URL (domain: ${registrableDomain}). Verify the sender through an official app or website before clicking.`;
  } else {
    summary = `No obvious structural phishing traps were flagged in the link syntax (domain: ${registrableDomain}). However, a clean-looking URL does not guarantee a trustworthy page—always confirm the sender.`;
  }

  const recommendedActions: string[] = [];
  if (riskLevel === 'High') {
    recommendedActions.push(
      'Do not tap or open this link, even out of curiosity.',
      'If the link claims to be from a bank, mobile wallet, university, or government office, open their official app or type their known website manually.',
      'Never enter your OTP, PIN/MPIN, CNIC number, or password on any page reached from an unsolicited message.'
    );
  } else if (riskLevel === 'Medium') {
    recommendedActions.push(
      'Pause before clicking and check who sent the link and why.',
      'If it is a shortened link or uses HTTP instead of HTTPS, avoid entering any personal or login details.',
      'Contact the organization directly using a verified phone number or official website.'
    );
  } else {
    recommendedActions.push(
      'Confirm that you expected this link from a trusted sender—legitimate-looking domains can still host deceptive forms or compromised pages.',
      'Check the address bar again if you visit an official portal, and never share OTPs or PINs.'
    );
  }

  return {
    kind: 'url',
    riskLevel,
    riskScore: clampedScore,
    summary,
    parsedStructure,
    checksPerformed: [
      'Protocol and HTTPS encryption check',
      'Registrable domain vs. subdomain separation',
      'URL shortener and raw IP-address check',
      'Lookalike spelling and brand keyword check (Pakistani & global services)',
      'Punycode / IDN homograph and "@" credential-masking check',
      'Path keywords, query parameters, and non-standard port check',
    ],
    checksNotPerformed: [
      'PhishLens PK did not open, visit, or execute this URL',
      'Live DNS records, WHOIS age, SSL certificates, and external threat-intelligence feeds were not queried',
    ],
    detectedIndicators: indicators,
    recommendedActions,
    assessmentNote:
      'This result reflects automated structural checks on the link text only. It is an assistive risk assessment, not a live website verification or security guarantee.',
    analyzedAt: new Date().toISOString(),
  };
}
