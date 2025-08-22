import React from 'react'
import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import { routes } from '@/app/routes'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="flex h-full flex-col bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Trezzo Admin
          </h2>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-2">
            {routes.map((route) => (
              <li key={route.path}>
                <NavLink
                  to={route.path}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link-active' : ''}`
                  }
                  onClick={onClose}
                >
                  <route.icon className="h-5 w-5" />
                  <span>{route.name}</span>
                  {route.badge && (
                    <span className={`ml-auto badge badge-${route.badgeColor || 'default'}`}>
                      {route.badge}
                    </span>
                  )}
                </NavLink>
                
                {/* Submenu */}
                {route.children && (
                  <ul className="ml-6 mt-2 space-y-1">
                    {route.children.map((child) => (
                      <li key={child.path}>
                        <NavLink
                          to={child.path}
                          className={({ isActive }) =>
                            `nav-link ${isActive ? 'nav-link-active' : ''}`
                          }
                          onClick={onClose}
                        >
                          <child.icon className="h-4 w-4" />
                          <span>{child.name}</span>
                          {child.badge && (
                            <span className={`ml-auto badge badge-${child.badgeColor || 'default'}`}>
                              {child.badge}
                            </span>
                          )}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            <p>© 2024 Trezzo</p>
            <p>Admin Dashboard v1.0.0</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
