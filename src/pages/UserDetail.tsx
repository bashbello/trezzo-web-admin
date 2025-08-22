import React from 'react'
import { useParams } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, Calendar, MapPin } from 'lucide-react'

export default function UserDetail() {
  const { id } = useParams()

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button className="btn btn-ghost btn-sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">User Details</h1>
          <p className="text-gray-600 dark:text-gray-400">View and manage user information</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Personal Information
              </h3>
            </div>
            <div className="card-body">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Full Name
                  </label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">
                    Adebayo Okeowo
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email
                  </label>
                  <div className="mt-1 flex items-center">
                    <Mail className="h-4 w-4 text-gray-400 mr-2" />
                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      adebayo.okeowo@example.com
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Phone Number
                  </label>
                  <div className="mt-1 flex items-center">
                    <Phone className="h-4 w-4 text-gray-400 mr-2" />
                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      +234 801 234 5678
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Date of Birth
                  </label>
                  <div className="mt-1 flex items-center">
                    <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      15 March 1990
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Account Information
              </h3>
            </div>
            <div className="card-body">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Account Status
                  </label>
                  <span className="mt-1 badge badge-default">Active</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    KYC Tier
                  </label>
                  <span className="mt-1 badge badge-secondary">Basic</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Registration Date
                  </label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">
                    2 days ago
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Last Login
                  </label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">
                    1 hour ago
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Quick Actions
              </h3>
            </div>
            <div className="card-body">
              <div className="space-y-3">
                <button className="w-full btn btn-primary btn-sm">
                  Edit User
                </button>
                <button className="w-full btn btn-outline btn-sm">
                  Suspend Account
                </button>
                <button className="w-full btn btn-outline btn-sm">
                  Reset Password
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Statistics
              </h3>
            </div>
            <div className="card-body">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Transactions</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">₦150,000</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Savings Balance</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">₦75,000</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Investments</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">₦200,000</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
