'use client';

import { useMemo } from 'react';
import { useAuthStore } from '@/store';
import { ROLE_PERMISSIONS } from '@/types';

type Module = 'dashboard' | 'projects' | 'finance' | 'hr' | 'settings' | 'reports';
type Action = 'view' | 'create' | 'edit' | 'delete';

export function usePermissions() {
  const { session } = useAuthStore();

  const permissions = useMemo(() => {
    if (!session?.role) return null;
    return ROLE_PERMISSIONS[session.role];
  }, [session]);

  const hasPermission = (module: Module, action: Action): boolean => {
    if (!permissions) return false;
    const modulePermissions = permissions[module];
    if (!modulePermissions) return false;
    return modulePermissions[action] ?? false;
  };

  const canView = (module: Module): boolean => hasPermission(module, 'view');
  const canCreate = (module: Module): boolean => hasPermission(module, 'create');
  const canEdit = (module: Module): boolean => hasPermission(module, 'edit');
  const canDelete = (module: Module): boolean => hasPermission(module, 'delete');

  const isAdmin = session?.role === 'admin';
  const isPM = session?.role === 'pm';
  const isFinance = session?.role === 'finance';
  const isUser = session?.role === 'user';

  return {
    permissions,
    hasPermission,
    canView,
    canCreate,
    canEdit,
    canDelete,
    isAdmin,
    isPM,
    isFinance,
    isUser,
    role: session?.role,
  };
}

export function useRequirePermission(module: Module, action: Action = 'view') {
  const { hasPermission } = usePermissions();
  return hasPermission(module, action);
}
