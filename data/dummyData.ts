export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  avatar: string;
  bankAccountNumber: string;
  accountType: 'Savings' | 'Current' | 'Fixed Deposit';
  lastLogin: Date;
}

export interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'payment' | 'withdrawal' | 'deposit';
  amount: number;
  recipient: string;
  date: Date;
  status: 'completed' | 'pending' | 'failed';
  description: string;
  category: 'transfer' | 'payment' | 'withdrawal' | 'deposit' | 'airtime' | 'bill' | 'agency' | 'atm';
  location?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'bank';
  name: string;
  last4: string;
  isDefault: boolean;
  accountType: 'Savings' | 'Current' | 'Fixed Deposit';
  balance: number;
}

export interface QuickAction {
  id: string;
  title: string;
  icon: string;
  action: string;
}

export const userData: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+254 700 000 000',
  balance: 25000.00,
  avatar: 'https://via.placeholder.com/100x100/0052CC/FFFFFF?text=JD',
  bankAccountNumber: '1234567890',
  accountType: 'Savings',
  lastLogin: new Date(),
};

export const transactions: Transaction[] = [
  {
    id: '1',
    type: 'sent',
    amount: 5000.00,
    recipient: 'Jane Smith',
    date: new Date('2024-01-15'),
    status: 'completed',
    description: 'Rent payment',
    category: 'transfer',
  },
  {
    id: '2',
    type: 'received',
    amount: 15000.00,
    recipient: 'Salary',
    date: new Date('2024-01-10'),
    status: 'completed',
    description: 'Monthly salary',
    category: 'deposit',
  },
  {
    id: '3',
    type: 'payment',
    amount: 2500.00,
    recipient: 'Electricity Bill',
    date: new Date('2024-01-08'),
    status: 'completed',
    description: 'Utility payment',
    category: 'bill',
  },
  {
    id: '4',
    type: 'sent',
    amount: 3000.00,
    recipient: 'Mike Johnson',
    date: new Date('2024-01-05'),
    status: 'completed',
    description: 'Loan repayment',
    category: 'transfer',
  },
  {
    id: '5',
    type: 'withdrawal',
    amount: 2000.00,
    recipient: 'ATM Withdrawal',
    date: new Date('2024-01-12'),
    status: 'completed',
    description: 'Cash withdrawal',
    category: 'atm',
    location: 'Nairobi CBD ATM',
  },
  {
    id: '6',
    type: 'withdrawal',
    amount: 1500.00,
    recipient: 'Agency Withdrawal',
    date: new Date('2024-01-14'),
    status: 'completed',
    description: 'Cash withdrawal',
    category: 'agency',
    location: 'Westlands Agency',
  },
  {
    id: '7',
    type: 'payment',
    amount: 500.00,
    recipient: 'Safaricom',
    date: new Date('2024-01-16'),
    status: 'completed',
    description: 'Airtime purchase',
    category: 'airtime',
  },
  {
    id: '8',
    type: 'deposit',
    amount: 8000.00,
    recipient: 'Cash Deposit',
    date: new Date('2024-01-17'),
    status: 'completed',
    description: 'Cash deposit',
    category: 'deposit',
    location: 'Family Bank Westlands',
  },
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: '1',
    type: 'bank',
    name: 'Family Bank Savings Account',
    last4: '7890',
    isDefault: true,
    accountType: 'Savings',
    balance: 25000.00,
  },
  {
    id: '2',
    type: 'bank',
    name: 'Family Bank Current Account',
    last4: '4567',
    isDefault: false,
    accountType: 'Current',
    balance: 150000.00,
  },
  {
    id: '3',
    type: 'bank',
    name: 'Family Bank Fixed Deposit',
    last4: '2345',
    isDefault: false,
    accountType: 'Fixed Deposit',
    balance: 500000.00,
  },
];

export const quickActions: QuickAction[] = [
  {
    id: '1',
    title: 'My Account',
    icon: '🏦',
    action: 'account',
  },
  {
    id: '2',
    title: 'Loans',
    icon: '💳',
    action: 'loans',
  },
  {
    id: '3',
    title: 'Goals',
    icon: '🎯',
    action: 'goals',
  },
  {
    id: '4',
    title: 'Manage Cards',
    icon: '💳',
    action: 'cards',
  },
  {
    id: '5',
    title: 'Insurance',
    icon: '🛡️',
    action: 'insurance',
  },
  {
    id: '6',
    title: 'Settings',
    icon: '⚙️',
    action: 'settings',
  },
];
