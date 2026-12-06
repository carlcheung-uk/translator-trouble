import { describe, expect, it } from "vitest";
import { ACTIONS, ROUTES, actionLabel, gradeChoice, isActionId, isRouteId, routeLabel } from "./routing";

describe("routing validation", () => {
  it("accepts the nine desks and four actions, and rejects anything else", () => {
    expect(ROUTES).toHaveLength(9);
    expect(new Set(ROUTES.map((route) => route.id)).size).toBe(9);
    for (const route of ROUTES) {
      expect(isRouteId(route.id)).toBe(true);
      expect(routeLabel(route.id)).toBe(route.label);
    }
    expect(ACTIONS.map((action) => action.id)).toEqual(["delay", "reroute", "flag", "none"]);
    for (const action of ACTIONS) {
      expect(isActionId(action.id)).toBe(true);
      expect(actionLabel(action.id)).toBe(action.label);
    }
    expect(isRouteId("bay5")).toBe(false);
    expect(isRouteId("Loading Bay 1")).toBe(false);
    expect(isRouteId("")).toBe(false);
    expect(isActionId("refund")).toBe(false);
    expect(isActionId("delay a slot")).toBe(false);
  });

  it("grades a dispatch only when both the door and the action match", () => {
    expect(gradeChoice("bay1", "delay", "bay1", "delay")).toMatchObject({
      routeValid: true,
      actionValid: true,
      routeCorrect: true,
      actionCorrect: true,
      fullyCorrect: true,
    });
    expect(gradeChoice("goods-in", "flag", "returns", "flag")).toMatchObject({
      routeCorrect: false,
      actionCorrect: true,
      fullyCorrect: false,
    });
    expect(gradeChoice("emergency", "none", "emergency", "reroute")).toMatchObject({
      routeCorrect: true,
      actionCorrect: false,
      fullyCorrect: false,
    });
    expect(gradeChoice("accounts", "none", "payroll", "none")).toMatchObject({
      routeValid: false,
      routeCorrect: false,
      fullyCorrect: false,
    });
    expect(gradeChoice("bay3", "none", "bay3", "shrug")).toMatchObject({
      actionValid: false,
      actionCorrect: false,
      fullyCorrect: false,
    });
  });
});
