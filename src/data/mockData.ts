// Mock data for demonstration purposes

export interface Workout {
  id: string;
  name: string;
  category: 'cardio' | 'strength' | 'yoga' | 'hiit' | 'flexibility';
  duration: number; // in minutes
  calories: number;
  exercises: Exercise[];
  date: string;
  completed: boolean;
  notes?: string;
}

export interface Exercise {
  id: string;
  name: string;
  type: 'reps' | 'time' | 'distance';
  sets?: number;
  reps?: number;
  weight?: number; // in kg
  duration?: number; // in seconds
  distance?: number; // in km
  restTime?: number; // in seconds
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  membershipPlan: 'basic' | 'premium' | 'elite';
  membershipStartDate: string;
  membershipEndDate: string;
  status: 'active' | 'expired' | 'suspended';
  totalWorkouts: number;
  joinDate: string;
  lastVisit?: string;
  emergencyContact?: {
    name: string;
    phone: string;
  };
  medicalNotes?: string;
}

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  method: 'card' | 'upi' | 'bank' | 'cash';
  status: 'successful' | 'pending' | 'failed';
  date: string;
  description: string;
  invoiceUrl?: string;
  membershipPlan?: string;
}

export interface ProgressMetric {
  date: string;
  weight?: number;
  bodyFat?: number;
  muscleMass?: number;
  bmi?: number;
  measurements?: {
    chest?: number;
    waist?: number;
    hips?: number;
    biceps?: number;
    thighs?: number;
  };
}

// Mock Members Data
export const mockMembers: Member[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1-555-0101',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face',
    membershipPlan: 'premium',
    membershipStartDate: '2024-01-15',
    membershipEndDate: '2024-12-15',
    status: 'active',
    totalWorkouts: 45,
    joinDate: '2024-01-15',
    lastVisit: '2024-12-10',
    emergencyContact: {
      name: 'Jane Smith',
      phone: '+1-555-0102'
    }
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1-555-0103',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b550?w=64&h=64&fit=crop&crop=face',
    membershipPlan: 'elite',
    membershipStartDate: '2024-02-01',
    membershipEndDate: '2025-02-01',
    status: 'active',
    totalWorkouts: 67,
    joinDate: '2024-02-01',
    lastVisit: '2024-12-11'
  },
  {
    id: '3',
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    phone: '+1-555-0104',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
    membershipPlan: 'basic',
    membershipStartDate: '2024-03-10',
    membershipEndDate: '2024-12-10',
    status: 'expired',
    totalWorkouts: 23,
    joinDate: '2024-03-10',
    lastVisit: '2024-12-05'
  }
];

// Mock Workouts Data
export const mockWorkouts: Workout[] = [
  {
    id: '1',
    name: 'Upper Body Strength',
    category: 'strength',
    duration: 60,
    calories: 320,
    date: '2024-12-10',
    completed: true,
    exercises: [
      {
        id: '1',
        name: 'Bench Press',
        type: 'reps',
        sets: 3,
        reps: 12,
        weight: 80,
        restTime: 90
      },
      {
        id: '2',
        name: 'Pull-ups',
        type: 'reps',
        sets: 3,
        reps: 8,
        restTime: 60
      },
      {
        id: '3',
        name: 'Shoulder Press',
        type: 'reps',
        sets: 3,
        reps: 10,
        weight: 30,
        restTime: 75
      }
    ],
    notes: 'Felt strong today, increased weight on bench press'
  },
  {
    id: '2',
    name: 'Cardio HIIT',
    category: 'hiit',
    duration: 30,
    calories: 280,
    date: '2024-12-09',
    completed: true,
    exercises: [
      {
        id: '4',
        name: 'Burpees',
        type: 'time',
        duration: 30,
        restTime: 30
      },
      {
        id: '5',
        name: 'Mountain Climbers',
        type: 'time',
        duration: 45,
        restTime: 15
      },
      {
        id: '6',
        name: 'Jump Squats',
        type: 'reps',
        reps: 15,
        restTime: 30
      }
    ]
  },
  {
    id: '3',
    name: 'Lower Body Focus',
    category: 'strength',
    duration: 45,
    calories: 250,
    date: '2024-12-12',
    completed: false,
    exercises: [
      {
        id: '7',
        name: 'Squats',
        type: 'reps',
        sets: 4,
        reps: 15,
        weight: 60
      },
      {
        id: '8',
        name: 'Deadlifts',
        type: 'reps',
        sets: 3,
        reps: 10,
        weight: 100
      },
      {
        id: '9',
        name: 'Lunges',
        type: 'reps',
        sets: 3,
        reps: 12
      }
    ]
  }
];

// Mock Payments Data
export const mockPayments: Payment[] = [
  {
    id: '1',
    amount: 59.00,
    currency: 'USD',
    method: 'card',
    status: 'successful',
    date: '2024-12-01',
    description: 'Premium Membership - December 2024',
    invoiceUrl: '#',
    membershipPlan: 'premium'
  },
  {
    id: '2',
    amount: 59.00,
    currency: 'USD',
    method: 'upi',
    status: 'successful',
    date: '2024-11-01',
    description: 'Premium Membership - November 2024',
    invoiceUrl: '#',
    membershipPlan: 'premium'
  },
  {
    id: '3',
    amount: 59.00,
    currency: 'USD',
    method: 'card',
    status: 'pending',
    date: '2024-12-15',
    description: 'Premium Membership - January 2025',
    invoiceUrl: '#',
    membershipPlan: 'premium'
  }
];

// Mock Progress Data
export const mockProgressData: ProgressMetric[] = [
  {
    date: '2024-01-15',
    weight: 75,
    bodyFat: 18,
    muscleMass: 35,
    bmi: 24.2,
    measurements: {
      chest: 100,
      waist: 82,
      biceps: 35,
      thighs: 58
    }
  },
  {
    date: '2024-03-15',
    weight: 73,
    bodyFat: 16,
    muscleMass: 36,
    bmi: 23.5,
    measurements: {
      chest: 102,
      waist: 80,
      biceps: 36,
      thighs: 59
    }
  },
  {
    date: '2024-06-15',
    weight: 72,
    bodyFat: 15,
    muscleMass: 37,
    bmi: 23.2,
    measurements: {
      chest: 103,
      waist: 78,
      biceps: 37,
      thighs: 60
    }
  },
  {
    date: '2024-09-15',
    weight: 71,
    bodyFat: 14,
    muscleMass: 38,
    bmi: 22.9,
    measurements: {
      chest: 104,
      waist: 76,
      biceps: 38,
      thighs: 61
    }
  },
  {
    date: '2024-12-10',
    weight: 70,
    bodyFat: 13,
    muscleMass: 39,
    bmi: 22.6,
    measurements: {
      chest: 105,
      waist: 75,
      biceps: 39,
      thighs: 62
    }
  }
];

// Analytics Data
export const analyticsData = {
  memberStats: {
    total: 1250,
    active: 1180,
    expired: 70,
    new: 45
  },
  revenue: {
    thisMonth: 65400,
    lastMonth: 58700,
    growth: 11.4
  },
  workoutStats: {
    totalSessions: 3420,
    averagePerMember: 2.9,
    popularCategory: 'strength'
  },
  membershipPlans: [
    { name: 'Basic', count: 420, revenue: 12460 },
    { name: 'Premium', count: 650, revenue: 38350 },
    { name: 'Elite', count: 180, revenue: 17820 }
  ],
  revenueChart: [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 48000 },
    { month: 'Mar', revenue: 52000 },
    { month: 'Apr', revenue: 49000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 58000 },
    { month: 'Jul', revenue: 62000 },
    { month: 'Aug', revenue: 59000 },
    { month: 'Sep', revenue: 64000 },
    { month: 'Oct', revenue: 67000 },
    { month: 'Nov', revenue: 58700 },
    { month: 'Dec', revenue: 65400 }
  ],
  memberGrowth: [
    { month: 'Jan', members: 980 },
    { month: 'Feb', members: 1020 },
    { month: 'Mar', members: 1065 },
    { month: 'Apr', members: 1098 },
    { month: 'May', members: 1140 },
    { month: 'Jun', members: 1175 },
    { month: 'Jul', members: 1210 },
    { month: 'Aug', members: 1195 },
    { month: 'Sep', members: 1225 },
    { month: 'Oct', members: 1240 },
    { month: 'Nov', members: 1235 },
    { month: 'Dec', members: 1250 }
  ]
};