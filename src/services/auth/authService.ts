import { db } from '../db';
import { User, Address } from '../../types';

export const authService = {
  login: async (email: string, passwordHash: string): Promise<{ user: User; token: string }> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const users = db.getUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user || user.passwordHash !== passwordHash) {
      db.addLog('Auth', 'Login failed: Invalid credentials', { email });
      throw new Error('Invalid email or password.');
    }

    db.setCurrentUser(user);
    db.addLog('Auth', `Login successful: ${user.firstName} ${user.lastName}`, { userId: user.userId });
    db.addAnalytics('Checkout Start', undefined, { step: 'login', userId: user.userId });

    // Mock token
    const token = `jwt_mock_token_${user.userId}_${Date.now()}`;
    return { user, token };
  },

  register: async (
    firstName: string,
    lastName: string,
    email: string,
    passwordHash: string,
    phone: string
  ): Promise<{ user: User; token: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const users = db.getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      db.addLog('Auth', 'Registration failed: Email already exists', { email });
      throw new Error('An account with this email already exists.');
    }

    const newUser: User = {
      userId: 'usr_' + Math.random().toString(36).substr(2, 9),
      firstName,
      lastName,
      email,
      passwordHash,
      phone,
      addresses: [],
      profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80', // Default luxury profile silhouette
      wishlistIds: [],
      orderIds: [],
    };

    users.push(newUser);
    db.saveUsers(users);
    db.setCurrentUser(newUser);

    db.addLog('Auth', `User registered successfully: ${firstName} ${lastName}`, { userId: newUser.userId });

    const token = `jwt_mock_token_${newUser.userId}_${Date.now()}`;
    return { user: newUser, token };
  },

  logout: async (): Promise<void> => {
    const user = db.getCurrentUser();
    if (user) {
      db.addLog('Auth', `User logged out: ${user.firstName} ${user.lastName}`, { userId: user.userId });
    }
    db.setCurrentUser(null);
  },

  getCurrentUser: (): User | null => {
    return db.getCurrentUser();
  },

  updateProfile: async (
    userId: string,
    firstName: string,
    lastName: string,
    phone: string,
    addresses: Address[]
  ): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const users = db.getUsers();
    const userIndex = users.findIndex((u) => u.userId === userId);

    if (userIndex === -1) {
      throw new Error('User not found.');
    }

    const updatedUser = {
      ...users[userIndex],
      firstName,
      lastName,
      phone,
      addresses,
    };

    users[userIndex] = updatedUser;
    db.saveUsers(users);

    const currentUser = db.getCurrentUser();
    if (currentUser && currentUser.userId === userId) {
      db.setCurrentUser(updatedUser);
    }

    db.addLog('Auth', `Profile updated: ${firstName} ${lastName}`, { userId });
    return updatedUser;
  },

  forgotPassword: async (email: string): Promise<string> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const users = db.getUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      db.addLog('Auth', `Password recovery requested for non-existing email: ${email}`);
      throw new Error('No account found with this email.');
    }

    db.addLog('Auth', `Password recovery email simulated sent to: ${email}`, { email });
    return 'Password reset code has been sent to your email.';
  },

  resetPassword: async (email: string, newPasswordHash: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const users = db.getUsers();
    const userIndex = users.findIndex((u) => u.email.toLowerCase() === email.toLowerCase());

    if (userIndex === -1) {
      throw new Error('User not found.');
    }

    users[userIndex].passwordHash = newPasswordHash;
    db.saveUsers(users);
    db.addLog('Auth', `Password reset successful for: ${email}`, { email });
  },
};
