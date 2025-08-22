import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Dashboard from './Dashboard';

// Mock the API client
jest.mock('../api/client', () => ({
  api: {
    admin: {
      getKpiReports: jest.fn(),
    },
  },
}));

const mockApi = require('../api/client').api;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </QueryClientProvider>
  );
};

describe('Dashboard Page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render dashboard with loading state initially', () => {
    mockApi.admin.getKpiReports.mockResolvedValue({
      data: {
        success: true,
        data: {
          totalUsers: 15000,
          activeUsers: 12000,
          newUsers: 500,
          totalTransactions: 25000,
          totalTransactionVolume: 500000000,
          totalSavingsPlans: 8000,
          totalSavingsAmount: 200000000,
          totalInvestments: 3000,
          totalInvestmentAmount: 150000000,
          averageTransactionAmount: 20000,
          successRate: 0.98,
        },
      },
    });

    renderWithProviders(<Dashboard />);

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should display KPI data when loaded successfully', async () => {
    const mockKpiData = {
      success: true,
      data: {
        totalUsers: 15000,
        activeUsers: 12000,
        newUsers: 500,
        totalTransactions: 25000,
        totalTransactionVolume: 500000000,
        totalSavingsPlans: 8000,
        totalSavingsAmount: 200000000,
        totalInvestments: 3000,
        totalInvestmentAmount: 150000000,
        averageTransactionAmount: 20000,
        successRate: 0.98,
      },
    };

    mockApi.admin.getKpiReports.mockResolvedValue({
      data: mockKpiData,
    });

    renderWithProviders(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('15,000')).toBeInTheDocument(); // Total Users
      expect(screen.getByText('12,000')).toBeInTheDocument(); // Active Users
      expect(screen.getByText('500')).toBeInTheDocument(); // New Users
      expect(screen.getByText('₦5,000,000')).toBeInTheDocument(); // Transaction Volume
      expect(screen.getByText('₦2,000,000')).toBeInTheDocument(); // Savings Amount
      expect(screen.getByText('₦1,500,000')).toBeInTheDocument(); // Investment Amount
    });
  });

  it('should display error message when API call fails', async () => {
    mockApi.admin.getKpiReports.mockRejectedValue({
      success: false,
      message: 'Failed to load KPI data',
      code: 'API_ERROR',
    });

    renderWithProviders(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('Failed to load KPI data')).toBeInTheDocument();
    });
  });

  it('should display navigation menu items', () => {
    mockApi.admin.getKpiReports.mockResolvedValue({
      data: {
        success: true,
        data: {
          totalUsers: 0,
          activeUsers: 0,
          newUsers: 0,
          totalTransactions: 0,
          totalTransactionVolume: 0,
          totalSavingsPlans: 0,
          totalSavingsAmount: 0,
          totalInvestments: 0,
          totalInvestmentAmount: 0,
          averageTransactionAmount: 0,
          successRate: 0,
        },
      },
    });

    renderWithProviders(<Dashboard />);

    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Savings')).toBeInTheDocument();
    expect(screen.getByText('Investments')).toBeInTheDocument();
    expect(screen.getByText('Reports')).toBeInTheDocument();
  });

  it('should format currency values correctly', async () => {
    const mockKpiData = {
      success: true,
      data: {
        totalUsers: 15000,
        activeUsers: 12000,
        newUsers: 500,
        totalTransactions: 25000,
        totalTransactionVolume: 123456789, // Test specific amount
        totalSavingsPlans: 8000,
        totalSavingsAmount: 987654321, // Test specific amount
        totalInvestments: 3000,
        totalInvestmentAmount: 456789123, // Test specific amount
        averageTransactionAmount: 20000,
        successRate: 0.98,
      },
    };

    mockApi.admin.getKpiReports.mockResolvedValue({
      data: mockKpiData,
    });

    renderWithProviders(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText('₦1,234,567.89')).toBeInTheDocument(); // Transaction Volume
      expect(screen.getByText('₦9,876,543.21')).toBeInTheDocument(); // Savings Amount
      expect(screen.getByText('₦4,567,891.23')).toBeInTheDocument(); // Investment Amount
    });
  });
});
