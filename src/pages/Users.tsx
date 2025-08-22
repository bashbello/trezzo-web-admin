import React from 'react'
import { Users, Search, Filter, MoreVertical } from 'lucide-react'

export default function Users() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Users</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage user accounts and permissions</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  className="input pl-10 w-64"
                />
              </div>
              <button className="btn btn-outline btn-sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </button>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className="overflow-x-auto">
            <table className="table">
              <thead className="table-header">
                <tr className="table-row">
                  <th className="table-head">User</th>
                  <th className="table-head">Email</th>
                  <th className="table-head">Status</th>
                  <th className="table-head">KYC Tier</th>
                  <th className="table-head">Joined</th>
                  <th className="table-head">Actions</th>
                </tr>
              </thead>
              <tbody className="table-body">
                <tr className="table-row">
                  <td className="table-cell">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                        AO
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          Adebayo Okeowo
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          +234 801 234 5678
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="table-cell">
                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      adebayo.okeowo@example.com
                    </p>
                  </td>
                  <td className="table-cell">
                    <span className="badge badge-default">Active</span>
                  </td>
                  <td className="table-cell">
                    <span className="badge badge-secondary">Basic</span>
                  </td>
                  <td className="table-cell">
                    <p className="text-sm text-gray-900 dark:text-gray-100">
                      2 days ago
                    </p>
                  </td>
                  <td className="table-cell">
                    <button className="btn btn-ghost btn-sm">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
