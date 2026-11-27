import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { INITIAL_NOTIFICATIONS } from '@/data/notifications';
import { useAuth } from '@/hooks/useAuth';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { DemoDataContext } from './contexts';

export function DemoDataProvider({ children }) {
  const { role } = useAuth();
  const [notifications, setNotifications] = useLocalStorage(
    'waterlink_demo_notifications',
    INITIAL_NOTIFICATIONS,
  );
  const [recentSearches, setRecentSearches] = useLocalStorage(
    'waterlink_demo_recent_searches',
    ['Drinking water tanker', 'Overhead tank cleaning', 'Borewell survey'],
  );

  const roleNotifications = useMemo(
    () => notifications.filter((n) => n.role === role),
    [notifications, role],
  );

  const unreadCount = useMemo(
    () => roleNotifications.filter((n) => !n.read).length,
    [roleNotifications],
  );

  const markNotificationRead = useCallback(
    (id) => {
      setNotifications((prev) =>
        prev.map((item) => (item.id === id ? { ...item, read: true } : item)),
      );
    },
    [setNotifications],
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((item) => (item.role === role ? { ...item, read: true } : item)),
    );
    toast.success('All notifications marked as read');
  }, [role, setNotifications]);

  const addRecentSearch = useCallback(
    (term) => {
      const cleaned = (term || '').trim();
      if (!cleaned) return;
      setRecentSearches((prev) =>
        [cleaned, ...prev.filter((item) => item.toLowerCase() !== cleaned.toLowerCase())].slice(
          0,
          5,
        ),
      );
    },
    [setRecentSearches],
  );

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, [setRecentSearches]);

  const value = useMemo(
    () => ({
      notifications: roleNotifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      recentSearches,
      addRecentSearch,
      clearRecentSearches,
    }),
    [
      roleNotifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      recentSearches,
      addRecentSearch,
      clearRecentSearches,
    ],
  );

  return (
    <DemoDataContext.Provider value={value}>{children}</DemoDataContext.Provider>
  );
}
