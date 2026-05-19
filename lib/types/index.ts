// User roles
export type UserRole = 'admin' | 'artist' | 'customer';

// Commission status
export type CommissionStatus = 
  | 'inquiry'
  | 'quoted'
  | 'deposit_pending'
  | 'in_progress'
  | 'revision'
  | 'final_pending'
  | 'completed'
  | 'cancelled';

// Art tier/style
export type ArtTier = 'sketch' | 'illustration' | 'painting' | 'animation';

// User type
export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

// Commission type
export interface Commission {
  id: string;
  clientId: string;
  artistId: string;
  title: string;
  description: string;
  tier: ArtTier;
  status: CommissionStatus;
  budget: number;
  depositAmount: number;
  depositPaid: boolean;
  dueDate: string;
  attachments: string[];
  notes: string;
  revisions: Revision[];
  createdAt: string;
  updatedAt: string;
}

// Revision type
export interface Revision {
  id: string;
  commissionId: string;
  content: string;
  attachments: string[];
  feedback?: string;
  createdAt: string;
}

// Quote type
export interface Quote {
  id: string;
  commissionId: string;
  artistId: string;
  amount: number;
  description: string;
  deliveryDays: number;
  validUntil: string;
  accepted: boolean;
  createdAt: string;
}

// Payment type
export interface Payment {
  id: string;
  commissionId: string;
  amount: number;
  type: 'deposit' | 'final';
  stripePaymentId: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}
