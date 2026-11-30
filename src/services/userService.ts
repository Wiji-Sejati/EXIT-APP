import userMockData from '@/mock/user.json';
import { UserProfile } from '@/types';

const STORAGE_KEY = 'exit_auth';

export const getUserProfile = (): UserProfile => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return { ...userMockData, ...parsed } as UserProfile;
    } catch {
      return userMockData as UserProfile;
    }
  }
  return userMockData as UserProfile;
};

export const saveUserProfile = (data: Partial<UserProfile>): UserProfile => {
  const current = getUserProfile();
  const updated = { ...current, ...data };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const logoutUser = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const isUserAuthenticated = (): boolean => {
  return !!localStorage.getItem(STORAGE_KEY);
};
