import { Bell, CheckCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge, Dropdown } from '@/components/ui';
import { useDemoData } from '@/hooks/useDemoData';
import { cn } from '@/utils/cn';
import { formatDateTime } from '@/utils/formatters';

export function NotificationDropdown() {
  const navigate = useNavigate();
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } =
    useDemoData();

  return (
    <Dropdown
      align="right"
      trigger={() => (
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#172B3A] transition-colors hover:bg-slate-50"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#2495D0] px-1 text-[10px] font-semibold text-white tabular-nums">
              {unreadCount}
            </span>
          )}
        </button>
      )}
    >
      {({ close }) => (
        <div className="w-80 sm:w-96">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#172B3A]">Notifications</span>
              {unreadCount > 0 && <Badge variant="blue">{unreadCount} new</Badge>}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#2495D0] hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-[#64748B]">
                No notifications for this demo role yet.
              </div>
            ) : (
              notifications.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    markNotificationRead(item.id);
                    close();
                    if (item.link) navigate(item.link);
                  }}
                  className={cn(
                    'flex w-full flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-slate-50',
                    !item.read && 'bg-[#EDF7FC]/45',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#172B3A]">
                      {item.title}
                    </span>
                    {!item.read && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#2495D0]" />
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-[#64748B]">
                    {item.message}
                  </p>
                  <span className="text-[11px] text-slate-400">
                    {formatDateTime(item.createdAt)}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </Dropdown>
  );
}
