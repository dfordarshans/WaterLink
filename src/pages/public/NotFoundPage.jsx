import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card } from '@/components/ui';
import { ROUTES } from '@/utils/constants';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF7FC] text-[#2495D0]">
          <Compass className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-semibold text-[#172B3A]">Page not found</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          The route you entered does not exist in WaterLink. Return to the marketplace
          homepage or use the navigation menu.
        </p>
        <div className="mt-6 flex justify-center gap-2.5">
          <Link to={ROUTES.PUBLIC.HOME}>
            <Button variant="primary" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Link to={ROUTES.PUBLIC.SERVICES}>
            <Button variant="outline" size="sm">
              Explore Services
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
