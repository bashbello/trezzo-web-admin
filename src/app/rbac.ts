export interface Permission {
  id: string
  name: string
  description: string
  resource: string
  action: string
}

export interface Role {
  id: string
  name: string
  description: string
  permissions: string[]
  isSystem: boolean
}

export const permissions: Permission[] = [
  // User Management
  { id: 'users:read', name: 'View Users', description: 'View user accounts', resource: 'users', action: 'read' },
  { id: 'users:create', name: 'Create Users', description: 'Create new user accounts', resource: 'users', action: 'create' },
  { id: 'users:update', name: 'Update Users', description: 'Update user accounts', resource: 'users', action: 'update' },
  { id: 'users:delete', name: 'Delete Users', description: 'Delete user accounts', resource: 'users', action: 'delete' },
  { id: 'users:status', name: 'Change User Status', description: 'Change user account status', resource: 'users', action: 'status' },

  // KYC Management
  { id: 'kyc:read', name: 'View KYC', description: 'View KYC submissions', resource: 'kyc', action: 'read' },
  { id: 'kyc:approve', name: 'Approve KYC', description: 'Approve KYC submissions', resource: 'kyc', action: 'approve' },
  { id: 'kyc:reject', name: 'Reject KYC', description: 'Reject KYC submissions', resource: 'kyc', action: 'reject' },
  { id: 'kyc:request', name: 'Request KYC', description: 'Request additional KYC documents', resource: 'kyc', action: 'request' },

  // Savings Management
  { id: 'savings:read', name: 'View Savings', description: 'View savings data', resource: 'savings', action: 'read' },
  { id: 'savings:create', name: 'Create Savings Templates', description: 'Create savings templates', resource: 'savings', action: 'create' },
  { id: 'savings:update', name: 'Update Savings Templates', description: 'Update savings templates', resource: 'savings', action: 'update' },
  { id: 'savings:delete', name: 'Delete Savings Templates', description: 'Delete savings templates', resource: 'savings', action: 'delete' },

  // Investment Management
  { id: 'investments:read', name: 'View Investments', description: 'View investment data', resource: 'investments', action: 'read' },
  { id: 'investments:create', name: 'Create Investment Products', description: 'Create investment products', resource: 'investments', action: 'create' },
  { id: 'investments:update', name: 'Update Investment Products', description: 'Update investment products', resource: 'investments', action: 'update' },
  { id: 'investments:delete', name: 'Delete Investment Products', description: 'Delete investment products', resource: 'investments', action: 'delete' },

  // Transaction Management
  { id: 'transactions:read', name: 'View Transactions', description: 'View transaction data', resource: 'transactions', action: 'read' },
  { id: 'transactions:approve', name: 'Approve Transactions', description: 'Approve pending transactions', resource: 'transactions', action: 'approve' },
  { id: 'transactions:reject', name: 'Reject Transactions', description: 'Reject pending transactions', resource: 'transactions', action: 'reject' },
  { id: 'transactions:refund', name: 'Process Refunds', description: 'Process transaction refunds', resource: 'transactions', action: 'refund' },

  // Reports
  { id: 'reports:read', name: 'View Reports', description: 'View all reports', resource: 'reports', action: 'read' },
  { id: 'reports:export', name: 'Export Reports', description: 'Export report data', resource: 'reports', action: 'export' },

  // Settings
  { id: 'settings:read', name: 'View Settings', description: 'View system settings', resource: 'settings', action: 'read' },
  { id: 'settings:update', name: 'Update Settings', description: 'Update system settings', resource: 'settings', action: 'update' },

  // Admin Management
  { id: 'admins:read', name: 'View Admins', description: 'View admin users', resource: 'admins', action: 'read' },
  { id: 'admins:create', name: 'Create Admins', description: 'Create admin users', resource: 'admins', action: 'create' },
  { id: 'admins:update', name: 'Update Admins', description: 'Update admin users', resource: 'admins', action: 'update' },
  { id: 'admins:delete', name: 'Delete Admins', description: 'Delete admin users', resource: 'admins', action: 'delete' },

  // Roles & Permissions
  { id: 'roles:read', name: 'View Roles', description: 'View roles and permissions', resource: 'roles', action: 'read' },
  { id: 'roles:create', name: 'Create Roles', description: 'Create new roles', resource: 'roles', action: 'create' },
  { id: 'roles:update', name: 'Update Roles', description: 'Update roles and permissions', resource: 'roles', action: 'update' },
  { id: 'roles:delete', name: 'Delete Roles', description: 'Delete roles', resource: 'roles', action: 'delete' },

  // System Management
  { id: 'system:read', name: 'View System', description: 'View system information', resource: 'system', action: 'read' },
  { id: 'system:maintenance', name: 'System Maintenance', description: 'Perform system maintenance', resource: 'system', action: 'maintenance' },
  { id: 'system:logs', name: 'View Logs', description: 'View system logs', resource: 'system', action: 'logs' },
]

export const roles: Role[] = [
  {
    id: 'super_admin',
    name: 'Super Admin',
    description: 'Full system access with all permissions',
    permissions: permissions.map(p => p.id),
    isSystem: true,
  },
  {
    id: 'ops_admin',
    name: 'Operations Admin',
    description: 'Operations and user management',
    permissions: [
      'users:read', 'users:update', 'users:status',
      'kyc:read', 'kyc:approve', 'kyc:reject', 'kyc:request',
      'transactions:read', 'transactions:approve', 'transactions:reject', 'transactions:refund',
      'reports:read', 'reports:export',
      'settings:read',
    ],
    isSystem: true,
  },
  {
    id: 'compliance_admin',
    name: 'Compliance Admin',
    description: 'KYC and compliance management',
    permissions: [
      'users:read',
      'kyc:read', 'kyc:approve', 'kyc:reject', 'kyc:request',
      'transactions:read',
      'reports:read', 'reports:export',
    ],
    isSystem: true,
  },
  {
    id: 'finance_admin',
    name: 'Finance Admin',
    description: 'Financial operations and reporting',
    permissions: [
      'users:read',
      'transactions:read', 'transactions:approve', 'transactions:reject', 'transactions:refund',
      'savings:read',
      'investments:read',
      'reports:read', 'reports:export',
    ],
    isSystem: true,
  },
  {
    id: 'support_admin',
    name: 'Support Admin',
    description: 'Customer support and basic operations',
    permissions: [
      'users:read', 'users:update',
      'kyc:read',
      'transactions:read',
      'reports:read',
    ],
    isSystem: true,
  },
  {
    id: 'analyst',
    name: 'Analyst',
    description: 'Data analysis and reporting',
    permissions: [
      'users:read',
      'transactions:read',
      'savings:read',
      'investments:read',
      'reports:read', 'reports:export',
    ],
    isSystem: true,
  },
]

export const getPermissionById = (id: string): Permission | undefined => {
  return permissions.find(p => p.id === id)
}

export const getRoleById = (id: string): Role | undefined => {
  return roles.find(r => r.id === id)
}

export const hasPermission = (userPermissions: string[], permissionId: string): boolean => {
  return userPermissions.includes(permissionId)
}

export const hasAnyPermission = (userPermissions: string[], permissionIds: string[]): boolean => {
  return permissionIds.some(id => userPermissions.includes(id))
}

export const hasAllPermissions = (userPermissions: string[], permissionIds: string[]): boolean => {
  return permissionIds.every(id => userPermissions.includes(id))
}

export const getPermissionsForRole = (roleId: string): string[] => {
  const role = getRoleById(roleId)
  return role?.permissions || []
}

export const canAccessResource = (userPermissions: string[], resource: string, action: string): boolean => {
  const permissionId = `${resource}:${action}`
  return hasPermission(userPermissions, permissionId)
}

export const getResourcePermissions = (resource: string): Permission[] => {
  return permissions.filter(p => p.resource === resource)
}

export const getActionPermissions = (action: string): Permission[] => {
  return permissions.filter(p => p.action === action)
}
