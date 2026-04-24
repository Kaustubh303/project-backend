import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center space-y-4 max-w-md">
        <div className="font-display text-8xl font-extralight text-primary">404</div>
        <h1 className="font-display text-2xl">Page not found</h1>
        <p className="text-muted-foreground text-sm">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button asChild>
          <Link to="/login"><Home className="w-4 h-4 mr-2" /> Back to sign in</Link>
        </Button>
      </div>
    </div>
  );
}
