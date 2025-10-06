export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface PaginatedData<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: PaginatedData<T>;
  message: string;
}

export interface AuthResponse {
  user: any;
  accessToken: string;
  refreshToken: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  usersGrowth: number;
  productsGrowth: number;
  ordersGrowth: number;
  revenueGrowth: number;
  ordersByStatus: {
    status: string;
    count: number;
  }[];
  salesByMonth: {
    month: string;
    total: number;
  }[];
  topProducts: {
    productId: string;
    productName: string;
    totalSold: number;
  }[];
}
