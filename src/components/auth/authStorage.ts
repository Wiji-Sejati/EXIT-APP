import { UserProfile } from '@/types';
import { saveUserProfile } from '@/services/userService';

export interface RegisteredAccountRecord {
  email: string;
  password: string;
  profile: UserProfile;
}

const ACCOUNTS_STORAGE_KEY = 'exit_registered_accounts';

export function getRegisteredAccounts(): RegisteredAccountRecord[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function registerAccount(record: RegisteredAccountRecord): void {
  const existing = getRegisteredAccounts().filter(
    (item) => item.email.toLowerCase() !== record.email.toLowerCase()
  );
  existing.push({
    ...record,
    email: record.email.toLowerCase(),
  });
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage quota errors
  }
  // Aktifkan sesi langsung melalui userService tanpa mengubah logika userService.ts
  saveUserProfile(record.profile);
}

export function findRegisteredAccountByEmail(
  email: string
): RegisteredAccountRecord | undefined {
  const normalized = email.trim().toLowerCase();
  return getRegisteredAccounts().find((acc) => acc.email === normalized);
}

export function maskNik(nik: string): string {
  const digits = nik.replace(/\D/g, '');
  if (digits.length < 4) return '****************';
  return `${digits.slice(0, 4)}${'*'.repeat(Math.max(4, digits.length - 4))}`;
}
