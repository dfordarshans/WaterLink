import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { DEMO_USERS } from '@/data/mockUsers';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { ROLES, ROUTES } from '@/utils/constants';
import { AuthContext } from './contexts';

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useLocalStorage('waterlink_demo_auth', {
    role: ROLES.GUEST,
    user: null,
    isAuthenticated: false,
  });

  const switchDemoRole = useCallback(
    (nextRole) => {
      if (nextRole === ROLES.GUEST) {
        setAuthState({
          role: ROLES.GUEST,
          user: null,
          isAuthenticated: false,
        });
        toast.info('Switched to Public Visitor mode');
        return ROUTES.PUBLIC.HOME;
      }

      const demoUser = DEMO_USERS[nextRole];
      if (!demoUser) return ROUTES.PUBLIC.HOME;

      setAuthState({
        role: nextRole,
        user: demoUser,
        isAuthenticated: true,
      });

      const roleLabel =
        nextRole === ROLES.CUSTOMER
          ? 'Customer Demo'
          : nextRole === ROLES.PROVIDER
            ? 'Provider Demo'
            : 'Admin Demo';
      toast.success(`Switched to ${roleLabel} (${demoUser.name})`);

      if (nextRole === ROLES.CUSTOMER) return ROUTES.CUSTOMER.DASHBOARD;
      if (nextRole === ROLES.PROVIDER) return ROUTES.PROVIDER.DASHBOARD;
      if (nextRole === ROLES.ADMIN) return ROUTES.ADMIN.DASHBOARD;
      return ROUTES.PUBLIC.HOME;
    },
    [setAuthState],
  );

  const loginMock = useCallback(
    ({ email, role = ROLES.CUSTOMER, name }) => {
      const baseUser = DEMO_USERS[role] || DEMO_USERS[ROLES.CUSTOMER];
      const user = {
        ...baseUser,
        email: email || baseUser.email,
        name: name || baseUser.name,
      };
      setAuthState({
        role,
        user,
        isAuthenticated: true,
      });
      toast.success(`Signed in to ${user.accountType} demo account`);
      return user;
    },
    [setAuthState],
  );

  const logout = useCallback(() => {
    setAuthState({
      role: ROLES.GUEST,
      user: null,
      isAuthenticated: false,
    });
    toast.info('Signed out of demo session');
  }, [setAuthState]);

  const value = useMemo(
    () => ({
      role: authState.role,
      user: authState.user,
      isAuthenticated: authState.isAuthenticated,
      switchDemoRole,
      loginMock,
      logout,
    }),
    [authState, switchDemoRole, loginMock, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
