export interface DemoPresetItem {
  id: string;
  name: string;
  subtitle: string;
  rail: 'LOCAL_BANK';
  expectedBadge: 'VERIFIED' | 'TAMPERED' | 'DUPLICATE';
  description: string;
  payload: any;
  receiptVisual?: {
    senderName: string;
    senderBank: string;
    senderBankCode: string;
    receiverName: string;
    receiverBank: string;
    receiverAccount: string;
    amount: number;
    amountFormatted: string;
    currency: string;
    timestamp: string;
    sessionId: string;
    remarks: string;
    forgeryNotes?: string[];
  };
}

export const MOCK_DEMO_PRESETS: DemoPresetItem[] = [
  {
    id: 'demo-1-valid-gtb-150k',
    name: 'Demo 1: Valid GTBank ₦150k Receipt',
    subtitle: 'NIBSS 000013 | Anchored in Receipt Registry',
    rail: 'LOCAL_BANK',
    expectedBadge: 'VERIFIED',
    description: 'A genuine ₦150,000 GTBank-to-OPay transfer. Demonstrates 30-digit NIBSS Session ID decoding, timestamp match within 0s, high entropy, and generates a SHA-256 fingerprint anchored in the local receipt registry.',
    payload: {
      sessionId: '000013260315143022100004998231',
      senderBank: 'Guaranty Trust Bank (GTBank)',
      senderName: 'Chibuike Okonkwo',
      receiverBank: 'OPay Digital Services Limited',
      receiverName: 'Lekki Gadget Depot Ltd',
      receiverAccount: '9012345678',
      amount: 150000,
      currency: 'NGN',
      receiptTimestamp: '2026-03-15T14:30:22+01:00',
      claimantMerchant: 'Lekki Gadget Depot Ltd'
    },
    receiptVisual: {
      senderName: 'Chibuike Okonkwo',
      senderBank: 'Guaranty Trust Bank',
      senderBankCode: '000013',
      receiverName: 'Lekki Gadget Depot Ltd',
      receiverBank: 'OPay Digital Services Limited',
      receiverAccount: '9012345678',
      amount: 150000,
      amountFormatted: '₦150,000.00',
      currency: 'NGN',
      timestamp: '15 Mar 2026, 02:30:22 PM',
      sessionId: '000013260315143022100004998231',
      remarks: 'iPhone 15 Pro Purchase — Verified Receipt'
    }
  },
  {
    id: 'demo-2-fake-opay-alert',
    name: 'Demo 2: Fake OPay Alert (Session ID Timestamp Mismatch)',
    subtitle: 'Visual timestamp differs by 8,400s + Mismatched Bank Routing Code',
    rail: 'LOCAL_BANK',
    expectedBadge: 'TAMPERED',
    description: 'A spoofed fake-alert receipt generated using an APK tool. The visual receipt banner displays GTBank, but digits 1-6 encode Access Bank (000014), the timestamp claims today while the session ID date is years in the past, and serial ends with 111111111111 repeating dummy digits. Replay protection locks immediately.',
    payload: {
      sessionId: '000014240101000000111111111111',
      senderBank: 'Guaranty Trust Bank (GTBank)',
      senderName: 'Adeola Bakare (Spoofed)',
      receiverBank: 'OPay Digital Services Limited',
      receiverName: 'Emmanuel Chukwuma (Store Owner)',
      receiverAccount: '8034567890',
      amount: 85000,
      currency: 'NGN',
      receiptTimestamp: '2026-11-04T14:30:00+01:00',
      simulatedTamperScore: 24,
      flaggedSoftware: 'CANVA / FAKE ALERT APK GENERATOR'
    },
    receiptVisual: {
      senderName: 'Adeola Bakare',
      senderBank: 'Guaranty Trust Bank (Spoofed Banner)',
      senderBankCode: '000014 (Access Bank Mismatch!)',
      receiverName: 'Emmanuel Chukwuma',
      receiverBank: 'OPay Digital Services',
      receiverAccount: '8034567890',
      amount: 85000,
      amountFormatted: '₦85,000.00',
      currency: 'NGN',
      timestamp: '04 Nov 2026, 02:30:00 PM',
      sessionId: '000014240101000000111111111111',
      remarks: 'Fake alert generator export — Replay Locked',
      forgeryNotes: [
        'Receipt banner claims GTBank, but NIBSS digits 1-6 mathematically decode to Access Bank (000014)',
        'Visual receipt timestamp differs from cryptographic NIBSS timestamp by >8,400s',
        'Serial digits 19-30 are 111111111111 (Entropy: 0.0 bits - Synthetic repetition signature)',
        'Binary metadata tag: CANVA / FAKE ALERT APK GENERATOR',
        'Replay Protection: Payout aborted, merchant protected'
      ]
    }
  },
  {
    id: 'demo-4-reused-receipt-replay',
    name: 'Demo 4: Re-Used Receipt Double-Spend Attack Trap',
    subtitle: 'Re-submits Demo 1 receipt to Victoria Island Branch to trigger Amber Interception',
    rail: 'LOCAL_BANK',
    expectedBadge: 'DUPLICATE',
    description: 'Simulates a buyer presenting the genuine Demo 1 receipt a second time to claim merchandise at a different merchant branch. The anti-replay registry identifies the matching SHA-256 fingerprint and intercepts the double-spend in real time with an amber alert.',
    payload: {
      sessionId: '000013260315143022100004998231',
      senderBank: 'Guaranty Trust Bank (GTBank)',
      senderName: 'Chibuike Okonkwo',
      receiverBank: 'OPay Digital Services Limited',
      receiverName: 'Lekki Gadget Depot Ltd',
      receiverAccount: '9012345678',
      amount: 150000,
      currency: 'NGN',
      receiptTimestamp: '2026-03-15T14:30:22+01:00',
      claimantMerchant: 'Victoria Island Branch (Replay Attempt)'
    }
  }
];
