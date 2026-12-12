export type RiskLevel = 'Low' | 'Medium' | 'High';

export type IndicatorSeverity = 'low' | 'medium' | 'high';

export type MessageChannel = 'sms' | 'whatsapp' | 'email' | 'social' | 'other';

export interface AnalysisIndicator {
  id: string;
  title: string;
  severity: IndicatorSeverity;
  /** Concrete observed text or URL fragment extracted from the user input */
  evidence: string;
  /** Plain-English interpretation of why this signal matters */
  explanation: string;
  /** Distinguishes AI interpretation from deterministic structural/text checks */
  source: 'ai-interpretation' | 'structural-rule';
}

export interface MessageAnalysisResult {
  kind: 'message';
  channel: MessageChannel;
  characterCount: number;
  riskLevel: RiskLevel;
  riskScore: number;
  summary: string;
  impersonationTarget: string | null;
  extractedUrls: string[];
  detectedIndicators: AnalysisIndicator[];
  recommendedActions: string[];
  assessmentNote: string;
  analyzedAt: string;
}

export interface ParsedUrlStructure {
  submittedInput: string;
  protocol: string;
  hasExplicitProtocol: boolean;
  hostname: string;
  subdomains: string;
  registrableDomain: string;
  port: string;
  path: string;
  queryParamCount: number;
}

export interface UrlAnalysisResult {
  kind: 'url';
  riskLevel: RiskLevel;
  riskScore: number;
  summary: string;
  parsedStructure: ParsedUrlStructure;
  checksPerformed: string[];
  checksNotPerformed: string[];
  detectedIndicators: AnalysisIndicator[];
  recommendedActions: string[];
  assessmentNote: string;
  analyzedAt: string;
}

export type AnyAnalysisResult = MessageAnalysisResult | UrlAnalysisResult;
