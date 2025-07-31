export interface User {
  // Basic user information
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  
  // Profile information
  avatar?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  
  // Address information
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  
  // Wedding specific information
  weddingDate?: Date;
  weddingLocation?: string;
  guestCount?: number;
  budget?: number;
  
  // Preferences
  dietaryRestrictions?: string[];
  cuisinePreferences?: string[];
  specialRequests?: string;
  
  // Account status
  isActive: boolean;
  isVerified: boolean;
  role: 'customer' | 'vendor' | 'admin';
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
  
  // Vendor specific fields (if user is a vendor)
  vendorInfo?: {
    businessName: string;
    businessDescription: string;
    specialties: string[];
    yearsOfExperience: number;
    certifications: string[];
    insuranceInfo: string;
    availability: {
      monday: boolean;
      tuesday: boolean;
      wednesday: boolean;
      thursday: boolean;
      friday: boolean;
      saturday: boolean;
      sunday: boolean;
    };
    serviceAreas: string[];
    pricing: {
      minPrice: number;
      maxPrice: number;
      pricePerPerson: number;
    };
  };
}

// User creation interface (for registration)
export interface CreateUserRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  role?: 'customer' | 'vendor';
}

// User update interface
export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  avatar?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  weddingDate?: Date;
  weddingLocation?: string;
  guestCount?: number;
  budget?: number;
  dietaryRestrictions?: string[];
  cuisinePreferences?: string[];
  specialRequests?: string;
}

// User authentication response
export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// User login request
export interface LoginRequest {
  email: string;
  password: string;
}

// Password reset request
export interface PasswordResetRequest {
  email: string;
}

// Password change request
export interface PasswordChangeRequest {
  currentPassword: string;
  newPassword: string;
}
