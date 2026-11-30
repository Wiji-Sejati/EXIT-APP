export interface NavItem {
  label: string;
  path: string;
  iconName: string;
}

export interface UserProfile {
  id: string;
  name: string;
  nickname: string;
  email: string;
  phone: string;
  role: 'investor' | 'admin';
  roleLabel: string;
  verified: boolean;
  verificationStatus: {
    identity: string;
    bankAccount: string;
    investorStatus: string;
  };
  riskProfile: {
    type: string;
    description: string;
  };
  address: string;
}
