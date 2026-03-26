
export type VoiceName = 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';

export enum ToneStyle {
  PROFESSIONAL = 'Profesional',
  ENERGETIC = 'Energetik',
  CALM = 'Tenang & Lembut',
  AUTHORITATIVE = 'Wibawa',
  FRIENDLY = 'Ramah & Santai',
  DRAMATIC = 'Dramatik'
}

export enum IntonationStyle {
  FLAT = 'Datar',
  DYNAMIC = 'Dinamis',
  EMPHATIC = 'Menekankan',
  QUESTIONING = 'Bertanya',
  NARRATIVE = 'Bercerita'
}

export enum VOPurpose {
  MARKETING = 'Iklan/Marketing',
  E_LEARNING = 'E-Learning',
  AUDIOBOOK = 'Narasi Buku',
  PODCAST = 'Intro/Outro Podcast',
  EXPLAINER = 'Video Penjelasan'
}

export interface VOConfig {
  voiceName: VoiceName;
  style: ToneStyle;
  intonation: IntonationStyle;
  purpose: VOPurpose;
  speed: number;
  text: string;
}

export interface GeneratedAudio {
  id: string;
  blob: Blob;
  url: string;
  config: VOConfig;
  timestamp: number;
}
