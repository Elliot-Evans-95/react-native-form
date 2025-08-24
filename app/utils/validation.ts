import { z } from 'zod/v4';

export const validateIBAN = (iban: string): boolean => {
    if (!iban || iban.length !== 34) {
        return false;
    }

    return true
};

export const validateSWIFTCode = (swift: string): boolean => {
    if (!swift || swift.includes(' ')) {
        return false;
    }

    return true
};

export const domesticTransferSchema = z.object({
  recipientName: z
    .string()
    .min(1, 'Recipient name is required')
    .min(2, 'Recipient name must be at least 2 characters')
    .max(50, 'Recipient name cannot exceed 50 characters'),

  accountNumber: z
    .string()
    .min(1, 'Account number is required')
    .min(8, 'Account number must be at least 8 digits')
    .max(20, 'Account number cannot exceed 20 digits'),

  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num >= 0.01;
    }, 'Amount must be greater than 0')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num <= 999999.99;
    }, 'Amount cannot exceed 999,999.99'),
});

export const internationalTransferSchema = z.object({
  recipientName: z
    .string()
    .min(1, 'Recipient name is required')
    .min(2, 'Recipient name must be at least 2 characters')
    .max(50, 'Recipient name cannot exceed 50 characters'),

  accountNumber: z
    .string()
    .min(1, 'Account number is required')
    .min(8, 'Account number must be at least 8 digits')
    .max(20, 'Account number cannot exceed 20 digits'),

  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num >= 0.01;
    }, 'Amount must be greater than 0')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num <= 999999.99;
    }, 'Amount cannot exceed 999,999.99'),

  iban: z
    .string()
    .min(1, 'IBAN is required')
    .length(34, 'IBAN must be exactly 34 characters')
    .refine(validateIBAN, 'Invalid IBAN format'),

  swiftCode: z
    .string()
    .min(1, 'SWIFT code is required')
    .min(8, 'SWIFT code must be at least 8 characters')
    .max(11, 'SWIFT code cannot exceed 11 characters')
    .refine(validateSWIFTCode, 'Invalid SWIFT code format'),
});
