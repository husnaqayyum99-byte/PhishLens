import type { MessageAnalysisResult, MessageChannel } from '../types/analysis';

export interface SampleMessagePreset {
  id: string;
  label: string;
  channel: MessageChannel;
  audience: string;
  text: string;
  demoFallback: Omit<MessageAnalysisResult, 'analyzedAt' | 'characterCount'>;
}

export const SAMPLE_MESSAGES: SampleMessagePreset[] = [
  {
    id: 'bank-otp',
    label: 'Bank / OTP Alert',
    channel: 'sms',
    audience: 'Mobile Banking',
    text: 'URGENT HBL ALERT: Your bank account biometric verification expires in 2 hours and your ATM card will be blocked. Update immediately at http://hbl.com.pk-kyc-update.xyz/verify or reply with the 6-digit OTP sent to your mobile.',
    demoFallback: {
      kind: 'message',
      channel: 'sms',
      riskLevel: 'High',
      riskScore: 94,
      summary:
        'This message combines an artificial 2-hour account suspension deadline with a request to visit an unofficial link and share a 6-digit OTP. Legitimate banks never ask customers to reply with or enter OTPs from an SMS link.',
      impersonationTarget: 'HBL (Habib Bank Limited)',
      extractedUrls: ['http://hbl.com.pk-kyc-update.xyz/verify'],
      detectedIndicators: [
        {
          id: 'demo-bank-1',
          title: 'Requests a sensitive One-Time Password (OTP)',
          severity: 'high',
          evidence: 'reply with the 6-digit OTP sent to your mobile',
          explanation:
            'An OTP is a private security code that authorizes transfers or logins. Anyone asking you to share it is attempting to take over your account.',
          source: 'ai-interpretation',
        },
        {
          id: 'demo-bank-2',
          title: 'Artificial deadline creating panic',
          severity: 'high',
          evidence: 'expires in 2 hours and your ATM card will be blocked',
          explanation:
            'Scammers create immediate fear of losing access to your money so you act without calling your bank first.',
          source: 'ai-interpretation',
        },
        {
          id: 'demo-bank-3',
          title: 'Lookalike domain disguised with bank name',
          severity: 'high',
          evidence: 'http://hbl.com.pk-kyc-update.xyz/verify',
          explanation:
            'Although "hbl.com" appears at the start, the actual website domain is "pk-kyc-update.xyz" over unencrypted HTTP.',
          source: 'structural-rule',
        },
      ],
      recommendedActions: [
        'Do not click the link or reply to this SMS.',
        'Never share any 4-digit or 6-digit OTP with callers or via text.',
        'Open your official HBL Mobile app or call the helpline printed on the back of your debit card to confirm your account status.',
      ],
      assessmentNote:
        'Clearly labeled offline demonstration result (used only when live AI service is unavailable). Always treat unexpected OTP requests as high risk.',
    },
  },
  {
    id: 'wallet-prize',
    label: 'JazzCash / Easypaisa Claim',
    channel: 'whatsapp',
    audience: 'Mobile Wallet',
    text: 'Mubarak ho! Your number has won Rs. 50,000 JazzCash Independence Bonus. To receive funds in your wallet today, confirm your CNIC and 4-digit MPIN here: https://bit.ly/jazz-bonus-claim26. Offer valid till 6 PM only.',
    demoFallback: {
      kind: 'message',
      channel: 'whatsapp',
      riskLevel: 'High',
      riskScore: 96,
      summary:
        'This WhatsApp message uses a fake cash prize to trick you into entering your CNIC and 4-digit wallet MPIN behind a shortened link. Mobile wallets never require your MPIN to receive money.',
      impersonationTarget: 'JazzCash',
      extractedUrls: ['https://bit.ly/jazz-bonus-claim26'],
      detectedIndicators: [
        {
          id: 'demo-wallet-1',
          title: 'Asks for wallet MPIN to "receive" money',
          severity: 'high',
          evidence: 'confirm your CNIC and 4-digit MPIN',
          explanation:
            'You never need to enter your MPIN or PIN to receive a transfer or bonus. Sharing your MPIN gives attackers direct control over your balance.',
          source: 'ai-interpretation',
        },
        {
          id: 'demo-wallet-2',
          title: 'Unsolicited prize claim with cutoff time',
          severity: 'high',
          evidence: 'won Rs. 50,000 JazzCash Independence Bonus ... valid till 6 PM only',
          explanation:
            'Unexpected cash rewards paired with same-day expiration are designed to override skepticism.',
          source: 'ai-interpretation',
        },
        {
          id: 'demo-wallet-3',
          title: 'Shortened link conceals destination',
          severity: 'medium',
          evidence: 'https://bit.ly/jazz-bonus-claim26',
          explanation:
            'Shortened URLs prevent you from seeing the actual website domain before clicking.',
          source: 'structural-rule',
        },
      ],
      recommendedActions: [
        'Do not click the shortened link or enter your MPIN or CNIC.',
        'Block and report the sender inside WhatsApp.',
        'Check legitimate promotions only inside the official JazzCash or Easypaisa mobile app.',
      ],
      assessmentNote:
        'Clearly labeled offline demonstration result (used only when live AI service is unavailable).',
    },
  },
  {
    id: 'scholarship',
    label: 'Fake Scholarship',
    channel: 'whatsapp',
    audience: 'Students',
    text: 'Final Notice for University Students: HEC Merit Laptop & Stipend Phase-IV registrations close tonight. Pay Rs. 1,500 verification fee via Easypaisa and submit your form at https://hec-portal-grants.top/apply to confirm selection.',
    demoFallback: {
      kind: 'message',
      channel: 'whatsapp',
      riskLevel: 'High',
      riskScore: 91,
      summary:
        'This message impersonates an HEC student grant and asks for an upfront Rs. 1,500 fee on a non-government ".top" website. Official Pakistani government and university scholarships use ".gov.pk" or ".edu.pk" portals and do not collect fees via personal mobile wallets.',
      impersonationTarget: 'HEC Pakistan (Higher Education Commission)',
      extractedUrls: ['https://hec-portal-grants.top/apply'],
      detectedIndicators: [
        {
          id: 'demo-schol-1',
          title: 'Upfront verification fee requested for a grant',
          severity: 'high',
          evidence: 'Pay Rs. 1,500 verification fee via Easypaisa',
          explanation:
            'Legitimate merit scholarships and government laptop schemes do not ask students to send processing fees to mobile wallet numbers.',
          source: 'ai-interpretation',
        },
        {
          id: 'demo-schol-2',
          title: 'Unofficial domain used for government program',
          severity: 'high',
          evidence: 'https://hec-portal-grants.top/apply',
          explanation:
            'Official HEC portals end in ".gov.pk", not ".top".',
          source: 'structural-rule',
        },
      ],
      recommendedActions: [
        'Do not transfer any fee or submit CNIC/academic documents on this site.',
        'Verify any scholarship or laptop announcement on official hec.gov.pk or your university registrar office.',
      ],
      assessmentNote:
        'Clearly labeled offline demonstration result (used only when live AI service is unavailable).',
    },
  },
  {
    id: 'job-offer',
    label: 'Fraudulent Job Offer',
    channel: 'email',
    audience: 'Job Seekers',
    text: 'Congratulations! You have been shortlisted for Remote Data Analyst at TechBridge Global (Salary PKR 185,000/month, no interview required). Send a photo of your CNIC front/back and deposit PKR 3,000 refundable onboarding security before Friday.',
    demoFallback: {
      kind: 'message',
      channel: 'email',
      riskLevel: 'High',
      riskScore: 92,
      summary:
        'This recruitment message promises a high salary with no interview and demands both CNIC images and a PKR 3,000 upfront deposit. Reputable employers never charge candidates a security deposit to start a job.',
      impersonationTarget: 'Unverified Employer (TechBridge Global)',
      extractedUrls: [],
      detectedIndicators: [
        {
          id: 'demo-job-1',
          title: 'Requires upfront "refundable onboarding" payment',
          severity: 'high',
          evidence: 'deposit PKR 3,000 refundable onboarding security',
          explanation:
            'Advance-fee employment scams collect small deposits from many applicants and disappear.',
          source: 'ai-interpretation',
        },
        {
          id: 'demo-job-2',
          title: 'High salary promised without an interview',
          severity: 'medium',
          evidence: 'Salary PKR 185,000/month, no interview required',
          explanation:
            'Skipping standard interviews while promising generous pay is a common lure targeting fresh graduates.',
          source: 'ai-interpretation',
        },
        {
          id: 'demo-job-3',
          title: 'Requests sensitive identity documents early',
          severity: 'high',
          evidence: 'Send a photo of your CNIC front/back',
          explanation:
            'Stolen CNIC photos can be misused to open fraudulent mobile wallets or take out unauthorized digital loans.',
          source: 'ai-interpretation',
        },
      ],
      recommendedActions: [
        'Do not send money or photos of your CNIC.',
        'Research the company’s official website and LinkedIn presence independently.',
        'Verify any job offer directly with a verified HR email matching the company’s official domain.',
      ],
      assessmentNote:
        'Clearly labeled offline demonstration result (used only when live AI service is unavailable).',
    },
  },
  {
    id: 'legit-notice',
    label: 'Routine University Notice',
    channel: 'email',
    audience: 'General',
    text: 'Dear Students, Fall semester course registration closes on Friday at 4:00 PM. Please log in to your official campus LMS portal using your student ID to confirm your timetable. Contact the academic office in Room 204 if you face any scheduling conflicts.',
    demoFallback: {
      kind: 'message',
      channel: 'email',
      riskLevel: 'Low',
      riskScore: 10,
      summary:
        'This notice does not ask for OTPs, passwords, fees, or external shortened links, and directs students to their usual campus portal and physical office. Still verify the sender email domain matches your university.',
      impersonationTarget: null,
      extractedUrls: [],
      detectedIndicators: [
        {
          id: 'demo-legit-1',
          title: 'Normal administrative deadline without sensitive requests',
          severity: 'low',
          evidence: 'log in to your official campus LMS portal ... Contact the academic office in Room 204',
          explanation:
            'No password, OTP, payment, or clickable external link is requested; it points to an existing official portal and in-person office.',
          source: 'ai-interpretation',
        },
      ],
      recommendedActions: [
        'Check the sender’s full email address to ensure it ends with your university’s official .edu.pk domain.',
        'Open your campus portal from your saved bookmark rather than searching unknown links.',
      ],
      assessmentNote:
        'Clearly labeled offline demonstration result. Low risk means few warning signs were found, not a guarantee of authenticity.',
    },
  },
];

export interface SampleUrlPreset {
  id: string;
  label: string;
  url: string;
}

export const SAMPLE_URLS: SampleUrlPreset[] = [
  {
    id: 'lookalike-bank',
    label: 'Lookalike Bank Subdomain',
    url: 'http://hbl.com.kyc-verify-portal.xyz/login?otp=required',
  },
  {
    id: 'wallet-typo',
    label: 'Typosquatted Wallet',
    url: 'https://easypa1sa-reward.top/claim?redirect=https://example.net',
  },
  {
    id: 'shortener',
    label: 'Shortened SMS Link',
    url: 'https://bit.ly/hec-stipend-2026',
  },
  {
    id: 'ip-host',
    label: 'Raw IP Address Link',
    url: 'http://198.51.100.42:8080/ubl/mpin-update',
  },
  {
    id: 'official-example',
    label: 'Standard Official Domain',
    url: 'https://www.hec.gov.pk/english/scholarships',
  },
];

export interface AwarenessExample {
  id: string;
  category: string;
  targetGroup: string;
  channel: string;
  sampleSnippet: string;
  redFlags: string[];
  safeHabit: string;
}

export const AWARENESS_EXAMPLES: AwarenessExample[] = [
  {
    id: 'ex-bank-otp',
    category: 'Bank & Biometric Alerts',
    targetGroup: 'Mobile Banking Users',
    channel: 'SMS / Call',
    sampleSnippet:
      '"Your bank account will be blocked in 2 hours due to incomplete biometric KYC. Click hbl-update.xyz or share your 6-digit OTP to keep your account active."',
    redFlags: [
      'Urgent 2-hour threat designed to cause panic.',
      'Asks for an OTP or ATM PIN—banks never need your OTP to verify your identity.',
      'Domain is ".xyz" instead of the bank’s official domain.',
    ],
    safeHabit:
      'Close the message, open your official banking app directly, or call the helpline number printed on the back of your debit card.',
  },
  {
    id: 'ex-wallet',
    category: 'Mobile Wallet Prize & Reversal Scams',
    targetGroup: 'Easypaisa & JazzCash Users',
    channel: 'WhatsApp / SMS',
    sampleSnippet:
      '"Mistakenly sent Rs. 15,000 to your JazzCash, please return it—or claim your Rs. 50,000 bonus by entering your MPIN on this link."',
    redFlags: [
      'Fake SMS screenshots showing incoming funds that never appear in your official app balance.',
      'Requests to enter your 4-digit MPIN or approve an unexpected wallet prompt to "receive" money.',
    ],
    safeHabit:
      'Always check your live transaction history inside the official Easypaisa/JazzCash app—never trust SMS screenshots alone.',
  },
  {
    id: 'ex-scholarship',
    category: 'Fake Scholarships & Laptop Schemes',
    targetGroup: 'University Students',
    channel: 'WhatsApp Groups',
    sampleSnippet:
      '"HEC / PM Youth Laptop Phase registration closing tonight! Pay Rs. 1,200 verification fee and upload CNIC at hec-grant-apply.top."',
    redFlags: [
      'Asks students for an upfront "verification" or "registration" transfer to a personal wallet.',
      'Uses unofficial domains (.top, .xyz, .click) instead of .gov.pk or .edu.pk.',
    ],
    safeHabit:
      'Confirm scholarship and laptop schemes directly on hec.gov.pk or your university’s official noticeboard.',
  },
  {
    id: 'ex-recruitment',
    category: 'Fraudulent Job Offers',
    targetGroup: 'Job Seekers & Graduates',
    channel: 'Email / LinkedIn / WhatsApp',
    sampleSnippet:
      '"Selected for remote data role at PKR 180,000/mo with no interview. Send CNIC front/back and PKR 3,000 refundable training deposit."',
    redFlags: [
      'Unusually high salary offered without a real interview process.',
      'Requests upfront "refundable" fees or CNIC photos before formal onboarding.',
    ],
    safeHabit:
      'Never pay a fee to get hired, and verify recruiter emails against the employer’s official company domain.',
  },
];
