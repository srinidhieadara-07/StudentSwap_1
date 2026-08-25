import { z } from 'zod';
import { POPULAR_UNIVERSITIES } from '@/lib/data/universities';

// Extract all known SRM university domains dynamically
const EXTRACTED_DOMAINS = POPULAR_UNIVERSITIES.flatMap((u) => u.popularDomains);

// Approved SRM domains collection
export const DEFAULT_APPROVED_DOMAINS = Array.from(
  new Set([
    ...EXTRACTED_DOMAINS,
    'srmist.edu.in',
    'srmap.edu.in',
    'srmuniversity.ac.in',
    'srmuniv.ac.in',
    'srmus.edu.in',
  ])
);

/**
 * Validates if an email is an official SRM University student email address.
 * Exclusively accepts:
 * - SRM Institute of Science and Technology (@srmist.edu.in and campus subdomains)
 * - SRM University AP (@srmap.edu.in)
 * - SRM University Delhi-NCR Sonepat (@srmuniversity.ac.in)
 * - SRM University Sikkim (@srmus.edu.in)
 * - Legacy SRM domains (@srmuniv.ac.in)
 * Rejects non-SRM emails and personal accounts.
 */
export function isAllowedCollegeEmail(email: string, customApprovedList: string[] = DEFAULT_APPROVED_DOMAINS): boolean {
  if (!email || !email.includes('@')) return false;
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const domain = parts[1].toLowerCase().trim();
  if (!domain || !domain.includes('.')) return false;

  // Check strictly against SRM approved domains or subdomains
  const isSrmDomain = customApprovedList.some((allowed) => {
    const cleanAllowed = allowed.toLowerCase().trim();
    return domain === cleanAllowed || domain.endsWith('.' + cleanAllowed);
  });

  return isSrmDomain;
}

// 1. Auth Schemas
export const SignUpSchema = z.object({
  email: z
    .string()
    .email('Please enter a valid email address')
    .refine((email) => isAllowedCollegeEmail(email), {
      message: 'Please enter your official SRM University student email address (e.g. netid@srmist.edu.in or @srmap.edu.in).',
    }),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Za-z]/, 'Password must contain at least one letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  full_name: z.string().min(2, 'Please enter your full name (minimum 2 characters)'),
  college: z.string().min(2, 'Please enter or select your SRM campus'),
  course: z.string().optional(),
  graduation_year: z.coerce.number().min(2020).max(2035).optional().nullable(),
});

export const LoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const MagicLinkSchema = z.object({
  email: z
    .string()
    .email('Please enter a valid email address')
    .refine((email) => isAllowedCollegeEmail(email), {
      message: 'Please enter your official SRM University student email address (e.g. netid@srmist.edu.in).',
    }),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const ResetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Za-z]/, 'Password must contain at least one letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

// 2. Profile Schema
export const ProfileUpdateSchema = z.object({
  full_name: z.string().min(2, 'Full name must be at least 2 characters'),
  college: z.string().min(2, 'College name is required'),
  course: z.string().optional().nullable(),
  graduation_year: z.coerce.number().min(2020).max(2035).optional().nullable(),
  campus_location: z.string().optional().nullable(),
  bio: z.string().max(500, 'Bio cannot exceed 500 characters').optional().nullable(),
  avatar_url: z.string().url('Invalid avatar URL').optional().nullable().or(z.literal('')),
});

// 3. Listing Schema
export const ListingSchema = z
  .object({
    title: z.string().min(3, 'Title must be at least 3 characters').max(120, 'Title cannot exceed 120 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters').max(3000, 'Description cannot exceed 3000 characters'),
    category_id: z.string().min(1, 'Please select a category'),
    condition: z.enum(['new', 'like_new', 'good', 'fair', 'not_applicable'], {
      errorMap: () => ({ message: 'Please select a valid item condition' }),
    }),
    exchange_type: z.enum(['sale', 'trade', 'free', 'service'], {
      errorMap: () => ({ message: 'Please select a valid exchange type' }),
    }),
    price: z.coerce.number().min(0, 'Price must be 0 or greater').default(0),
    campus_location: z.string().min(2, 'Please provide a pickup campus location (e.g. Main Library, North Quad)'),
    images: z.array(z.string()).min(1, 'Please provide at least one photo of the item').max(8, 'Maximum 8 photos allowed'),
  })
  .refine(
    (data) => {
      if (data.exchange_type === 'free') {
        return data.price === 0;
      }
      if (data.exchange_type === 'trade') {
        return data.price === 0;
      }
      if (data.exchange_type === 'sale') {
        return data.price > 0;
      }
      return true;
    },
    {
      message: 'For items for sale, price must be greater than 0. For free/trade items, price must be ₹0.',
      path: ['price'],
    }
  );

// 4. Message Schema
export const MessageSchema = z.object({
  conversation_id: z.string().uuid('Invalid conversation ID'),
  content: z.string().min(1, 'Message cannot be empty').max(2000, 'Message cannot exceed 2000 characters'),
});

// 5. Safety Report Schema
export const SafetyReportSchema = z.object({
  target_type: z.enum(['listing', 'user', 'message']),
  target_id: z.string().min(1, 'Target ID is required'),
  reason: z.enum(['prohibited_item', 'scam_fraud', 'harassment', 'inaccurate_misleading', 'safety_concern', 'other']),
  details: z.string().max(1000, 'Details cannot exceed 1000 characters').optional().nullable(),
});
