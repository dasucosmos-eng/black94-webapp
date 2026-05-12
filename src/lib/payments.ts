/**
 * payments.ts — Razorpay payment integration for premium subscriptions
 *
 * Provides plan definitions and a payment initiation function.
 * On web, Razorpay checkout is not available — returns an error.
 */

// ── Types ──────────────────────────────────────────────────────────────────

export interface PaymentPlan {
  id: string;
  name: string;
  amount: number; // in paise (e.g., 49900 = ₹499)
  currency: string;
  duration: 'monthly' | 'yearly';
  features: string[];
}

// ── Plan definitions ───────────────────────────────────────────────────────

export const PLANS: PaymentPlan[] = [
  {
    id: 'premium',
    name: 'Premium',
    amount: 44900, // ₹449/month
    currency: 'INR',
    duration: 'monthly',
    features: [
      '25 posts per day',
      '10 stories per day',
      '50 shop products',
      '100 CRM leads',
      'Analytics dashboard',
      'Priority support',
      'Paid ads access',
      'Affiliate program',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    amount: 159900, // ₹1599/month
    currency: 'INR',
    duration: 'monthly',
    features: [
      'Unlimited posts per day',
      'Unlimited stories per day',
      '500 shop products',
      '500 CRM leads',
      'Advanced analytics dashboard',
      'Dedicated support',
      'Paid ads access',
      'Affiliate program',
      'Custom branding',
      'API access',
    ],
  },
];

// ── Payment initiation ────────────────────────────────────────────────────

interface InitiatePaymentOptions {
  plan: PaymentPlan;
  userId: string;
  userEmail: string;
  userPhone?: string;
  userName?: string;
}

interface PaymentResult {
  success: boolean;
  paymentId?: string;
  error?: string;
}

/**
 * Initiates a Razorpay payment for the given plan.
 *
 * On web, this returns an error since native Razorpay checkout is not available.
 * Integrate Razorpay web SDK (`checkout.razorpay.com`) for web support.
 */
export async function initiatePayment(
  options: InitiatePaymentOptions,
): Promise<PaymentResult> {
  // Web does not support react-native-razorpay.
  // Integrate the Razorpay web SDK for web payment support.
  return {
    success: false,
    error: 'Web payment is not yet configured. Please use the mobile app for premium subscriptions.',
  };
}

// ── Helpers ───────────────────────────────────────────────────────────────

/**
 * Formats an amount in paise to a human-readable INR string.
 * Example: 49900 → "₹499"
 */
export function formatAmount(paise: number): string {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

/**
 * Finds a plan by its ID.
 */
export function getPlanById(planId: string): PaymentPlan | undefined {
  return PLANS.find((p) => p.id === planId);
}
