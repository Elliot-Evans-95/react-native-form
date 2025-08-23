export const validationRules = {
  recipientName: {
    required: 'Recipient name is required',
    minLength: {
      value: 2,
      message: 'Recipient name must be at least 2 characters',
    },
    maxLength: {
      value: 50,
      message: 'Recipient name cannot exceed 50 characters',
    },
  },

  accountNumber: {
    required: 'Account number is required',
    minLength: {
      value: 8,
      message: 'Account number must be at least 8 digits',
    },
    maxLength: {
      value: 20,
      message: 'Account number cannot exceed 20 digits',
    },
  },

  amount: {
    required: 'Amount is required',
    min: {
      value: 0.01,
      message: 'Amount must be greater than 0',
    },
    max: {
      value: 999999.99,
      message: 'Amount cannot exceed 999,999.99',
    },
  },

  iban: {
    required: 'IBAN is required',
    minLength: {
      value: 34,
      message: 'IBAN must be at least 34 characters',
    },
    maxLength: {
      value: 34,
      message: 'IBAN cannot exceed 34 characters',
    },
  },

  swiftCode: {
    required: 'SWIFT code is required',
      minLength: {
          value: 34,
          message: 'SWIFT must be at least 34 characters',
      },
      maxLength: {
          value: 34,
          message: 'SWIFT cannot exceed 34 characters',
      },
  },
};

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

export const formatAmount = (amount: string): string => {
  const numericValue = parseFloat(amount);
  if (isNaN(numericValue)) return amount;

  return numericValue.toLocaleString('en-GB', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};
