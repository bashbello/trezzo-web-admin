import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { 
  Users, 
  CreditCard, 
  PiggyBank, 
  TrendingUp, 
  DollarSign, 
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { api } from '@/lib/api'
import { formatCurrency, formatNumber } from '@/lib/utils'

export default function Dashboard() {
  const { data: kpis, isLoading } = useQuery({
    queryKey: ['dashboard-kpis'],
    queryFn: () => api.reports.getKpis({ period: 'month' }),
  })

  const stats = [
    {
      name: 'Total Users',
      value: formatNumber(kpis?.data?.totalUsers || 0),
      change: '+12.5%',
      changeType: 'positive',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Total Transactions',
      value: formatNumber(kpis?.data?.totalTransactions || 0),
      change: '+8.2%',
      changeType: 'positive',
      icon: CreditCard,
      color: 'bg-green-500',
    },
    {
      name: 'Total Savings',
      value: formatCurrency(kpis?.data?.totalSavings || 0),
      change: '+15.3%',
      changeType: 'positive',
      icon: PiggyBank,
      color: 'bg-purple-500',
    },
    {
      name: 'Total Investments',
      value: formatCurrency(kpis?.data?.totalInvestments || 0),
      change: '+22.1%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'user_registration',
      message: 'New user registered: Adebayo Okeowo',
      time: '2 minutes ago',
      icon: Users,
    },
    {
      id: 2,
      type: 'transaction',
      message: 'Transaction completed: ₦50,000',
      time: '5 minutes ago',
      icon: CreditCard,
    },
    {
      id: 3,
      type: 'kyc_approved',
      message: 'KYC approved for Chioma Eze',
      time: '10 minutes ago',
      icon: Activity,
    },
    {
      id: 4,
      type: 'investment',
      message: 'Investment created: Nigerian Equity Fund',
      time: '15 minutes ago',
      icon: TrendingUp,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Overview of your platform's performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="card-body">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                {stat.changeType === 'positive' ? (
                  <ArrowUpRight className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-red-500" />
                )}
                <span className={`ml-1 text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                  from last month
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Revenue Overview
            </h3>
          </div>
          <div className="card-body">
            <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
              Chart component will be implemented here
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Recent Activity
            </h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                      <activity.icon className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      {activity.message}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Quick Actions
          </h3>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Users className="h-8 w-8 text-blue-500 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">View Users</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <CreditCard className="h-8 w-8 text-green-500 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Transactions</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <PiggyBank className="h-8 w-8 text-purple-500 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Savings</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <TrendingUp className="h-8 w-8 text-orange-500 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Investments</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
