import {
  Home,
  Users,
  FileText,
  PiggyBank,
  TrendingUp,
  BarChart3,
  Settings,
  Shield,
  CreditCard,
  Wallet,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Percent,
  Target,
  Lock,
  Unlock,
  UserCheck,
  UserX,
  UserPlus,
  UserMinus,
  UserCog,
  UserShield,
  UserCheck2,
  UserX2,
  UserPlus2,
  UserMinus2,
  UserCog2,
  UserShield2,
} from 'lucide-react'

export interface RouteConfig {
  path: string
  name: string
  icon: React.ComponentType<{ className?: string }>
  description?: string
  badge?: string
  badgeColor?: 'default' | 'secondary' | 'destructive' | 'outline'
  children?: RouteConfig[]
  roles?: string[]
  permissions?: string[]
}

export const routes: RouteConfig[] = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    icon: Home,
    description: 'Overview and analytics',
  },
  {
    path: '/users',
    name: 'Users',
    icon: Users,
    description: 'Manage user accounts',
  },
  {
    path: '/kyc/review',
    name: 'KYC Review',
    icon: Shield,
    description: 'Review KYC submissions',
    badge: 'New',
    badgeColor: 'destructive',
  },
  {
    path: '/savings/templates',
    name: 'Savings Templates',
    icon: PiggyBank,
    description: 'Manage savings templates',
  },
  {
    path: '/investments/products',
    name: 'Investment Products',
    icon: TrendingUp,
    description: 'Manage investment products',
  },
  {
    path: '/transactions',
    name: 'Transactions',
    icon: CreditCard,
    description: 'View transaction history',
  },
  {
    path: '/reports',
    name: 'Reports',
    icon: BarChart3,
    description: 'Analytics and reports',
  },
  {
    path: '/settings',
    name: 'Settings',
    icon: Settings,
    description: 'System configuration',
    children: [
      {
        path: '/settings/roles',
        name: 'Roles & Permissions',
        icon: UserShield,
        description: 'Manage roles and permissions',
      },
      {
        path: '/settings/limits',
        name: 'Limits & Fees',
        icon: DollarSign,
        description: 'Transaction limits and fees',
      },
    ],
  },
]

export const getRouteByPath = (path: string): RouteConfig | undefined => {
  const findRoute = (routes: RouteConfig[]): RouteConfig | undefined => {
    for (const route of routes) {
      if (route.path === path) {
        return route
      }
      if (route.children) {
        const childRoute = findRoute(route.children)
        if (childRoute) {
          return childRoute
        }
      }
    }
    return undefined
  }
  return findRoute(routes)
}

export const getBreadcrumbs = (path: string): RouteConfig[] => {
  const breadcrumbs: RouteConfig[] = []
  
  const findBreadcrumbs = (routes: RouteConfig[], targetPath: string): boolean => {
    for (const route of routes) {
      if (route.path === targetPath) {
        breadcrumbs.push(route)
        return true
      }
      if (route.children) {
        breadcrumbs.push(route)
        if (findBreadcrumbs(route.children, targetPath)) {
          return true
        }
        breadcrumbs.pop()
      }
    }
    return false
  }
  
  findBreadcrumbs(routes, path)
  return breadcrumbs
}
