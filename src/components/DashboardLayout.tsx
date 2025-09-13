import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from '../hooks/useRouter';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from './ui/sidebar';
import { Card } from './ui/card';
import { 
  LayoutDashboard, 
  Users, 
  Dumbbell, 
  TrendingUp, 
  CreditCard, 
  Settings, 
  Calendar,
  Target,
  BarChart3,
  UserCog,
  FileText
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    return null;
  }

  const getSidebarItems = () => {
    const baseItems = [
      {
        title: 'Dashboard',
        icon: LayoutDashboard,
        path: `/dashboard/${user.role}`
      }
    ];

    if (user.role === 'member') {
      return [
        ...baseItems,
        {
          title: 'Workouts',
          icon: Dumbbell,
          path: '/workouts'
        },
        {
          title: 'Progress',
          icon: TrendingUp,
          path: '/progress'
        },
        {
          title: 'Schedule',
          icon: Calendar,
          path: '/schedule'
        },
        {
          title: 'Payments',
          icon: CreditCard,
          path: '/payments'
        },
        {
          title: 'Goals',
          icon: Target,
          path: '/goals'
        }
      ];
    }

    if (user.role === 'trainer') {
      return [
        ...baseItems,
        {
          title: 'My Members',
          icon: Users,
          path: '/trainer/members'
        },
        {
          title: 'Workout Plans',
          icon: Dumbbell,
          path: '/trainer/workout-plans'
        },
        {
          title: 'Schedule',
          icon: Calendar,
          path: '/trainer/schedule'
        },
        {
          title: 'Progress Reports',
          icon: BarChart3,
          path: '/trainer/reports'
        }
      ];
    }

    if (user.role === 'admin') {
      return [
        ...baseItems,
        {
          title: 'Members',
          icon: Users,
          path: '/admin/members'
        },
        {
          title: 'Trainers',
          icon: UserCog,
          path: '/admin/trainers'
        },
        {
          title: 'Analytics',
          icon: BarChart3,
          path: '/admin/analytics'
        },
        {
          title: 'Payments',
          icon: CreditCard,
          path: '/admin/payments'
        },
        {
          title: 'Reports',
          icon: FileText,
          path: '/admin/reports'
        },
        {
          title: 'Settings',
          icon: Settings,
          path: '/admin/settings'
        }
      ];
    }

    return baseItems;
  };

  const sidebarItems = getSidebarItems();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <div className="flex items-center space-x-2 px-4 py-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">G</span>
                </div>
                <span className="font-bold text-lg">GymPro</span>
              </div>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.path}>
                      <SidebarMenuButton
                        onClick={() => router.push(item.path)}
                        isActive={router.pathname === item.path}
                        className="w-full"
                      >
                        <item.icon className="h-4 w-4" />
                        {item.title}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        
        <div className="flex-1 flex flex-col">
          <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
            <div className="flex h-16 items-center px-4 gap-4">
              <SidebarTrigger />
              <div className="flex-1">
                <h1 className="font-semibold capitalize">
                  {user.role} Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Welcome back, {user.name}
                </p>
              </div>
            </div>
          </header>
          
          <main className="flex-1 p-6 space-y-6 bg-muted/20">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}