import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

/**
 * BUG-05 & BUG-06 Remediation:
 * Resets window scroll position to top and clears any route-scoped toast notifications
 * whenever the React Router pathname changes.
 */
export default function RouteLifecycleGuard() {
  const { pathname } = useLocation();
  const { dismiss } = useToast();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    dismiss();
  }, [pathname]);

  return null;
}
