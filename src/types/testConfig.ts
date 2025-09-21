export type StimulusType = 'numbers' | 'words' | 'mixed' | 'visual' | 'audio';

export interface TestConfig {
  stimulusType: StimulusType;
  sequenceLength: number;
  repetitions: number;
  displayTime: number;     // ms, unbounded
  feedbackTime: number;    // ms
  instantFeedback: boolean;
  randomization: boolean;
  wordLength?: { min: number; max: number };
  numberRange?: { min?: string; max?: string }; // strings/BigInt-safe
  numberFormatPattern?: string; // e.g. "XXX XXX XXX" or "XXX,XXX,XXX"
  shortcuts?: Record<'submit'|'start'|'pause'|'back'|'next'|'repeat', string>;
  uploadedStimuliUrl?: string;
}
