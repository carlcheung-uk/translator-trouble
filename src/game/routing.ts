import type { ActionId, RouteId } from "./types";

export interface RouteDef {
  id: RouteId;
  label: string;
  short: string;
  blurb: string;
  swatch: string;
}

export interface ActionDef {
  id: ActionId;
  label: string;
  blurb: string;
}

export const ROUTES: readonly RouteDef[] = [
  { id: "bay1", label: "Loading Bay 1", short: "Bay 1", blurb: "Outbound dry goods", swatch: "#e6a23c" },
  { id: "bay2", label: "Loading Bay 2", short: "Bay 2", blurb: "Chilled outbound", swatch: "#2a9d8f" },
  { id: "bay3", label: "Loading Bay 3", short: "Bay 3", blurb: "Customer pickups", swatch: "#3d7ea6" },
  { id: "bay4", label: "Loading Bay 4", short: "Bay 4", blurb: "Tail-lift and oversized", swatch: "#c47b4a" },
  { id: "goods-in", label: "Goods-In", short: "Goods-In", blurb: "Inbound from suppliers", swatch: "#6f8f4e" },
  { id: "returns", label: "Returns", short: "Returns", blurb: "Send-backs", swatch: "#d4657a" },
  { id: "accounts", label: "Accounts", short: "Accounts", blurb: "Invoices and payment", swatch: "#e0b44a" },
  { id: "customer-service", label: "Customer Service", short: "Service", blurb: "Tracking, complaints, addresses", swatch: "#6eabc8" },
  { id: "emergency", label: "Emergency/Breakdown", short: "Emergency", blurb: "Stuck on the road", swatch: "#e23d3d" },
] as const;

export const ACTIONS: readonly ActionDef[] = [
  { id: "delay", label: "Delay a slot", blurb: "Push the booking back" },
  { id: "reroute", label: "Reroute to another depot", blurb: "Send the load elsewhere" },
  { id: "flag", label: "Flag damaged goods", blurb: "Mark crushed, wet, or short stock" },
  { id: "none", label: "No extra action", blurb: "Just route the caller" },
] as const;

const ROUTE_IDS = new Set<string>(ROUTES.map((route) => route.id));
const ACTION_IDS = new Set<string>(ACTIONS.map((action) => action.id));

export function isRouteId(value: string): value is RouteId {
  return ROUTE_IDS.has(value);
}

export function isActionId(value: string): value is ActionId {
  return ACTION_IDS.has(value);
}

export function routeById(id: RouteId): RouteDef {
  const found = ROUTES.find((route) => route.id === id);
  if (!found) throw new Error(`Unknown route ${id}`);
  return found;
}

export function actionById(id: ActionId): ActionDef {
  const found = ACTIONS.find((action) => action.id === id);
  if (!found) throw new Error(`Unknown action ${id}`);
  return found;
}

export function routeLabel(id: RouteId): string {
  return routeById(id).label;
}

export function actionLabel(id: ActionId): string {
  return actionById(id).label;
}

export interface Grade {
  routeValid: boolean;
  actionValid: boolean;
  routeCorrect: boolean;
  actionCorrect: boolean;
  fullyCorrect: boolean;
}

export function gradeChoice(
  expectedRoute: RouteId,
  expectedAction: ActionId,
  route: string,
  action: string,
): Grade {
  const routeValid = isRouteId(route);
  const actionValid = isActionId(action);
  const routeCorrect = routeValid && route === expectedRoute;
  const actionCorrect = actionValid && action === expectedAction;
  return {
    routeValid,
    actionValid,
    routeCorrect,
    actionCorrect,
    fullyCorrect: routeCorrect && actionCorrect,
  };
}
