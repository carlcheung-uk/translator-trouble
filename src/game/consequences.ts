import { routeLabel } from "./routing";
import type { ActionId, RouteId } from "./types";

export type MishapVisual = "lorry" | "shout" | "paper" | "siren" | "hangup";

export interface Mishap {
  title: string;
  detail: string;
  visual: MishapVisual;
}

export function mishapFor(input: {
  caller: string;
  chosenRoute: RouteId | null;
  chosenAction: ActionId | null;
  timedOut: boolean;
  routeCorrect: boolean;
  actionCorrect: boolean;
}): Mishap {
  const who = input.caller;
  if (input.timedOut) {
    return {
      title: "They hung up",
      detail: `${who} hung up and told the whole yard group chat. The group chat is now a crime scene.`,
      visual: "hangup",
    };
  }
  if (!input.routeCorrect) {
    return wrongDoor(who, input.chosenRoute);
  }
  if (!input.actionCorrect) {
    return wrongAction(who, input.chosenAction);
  }
  return {
    title: "Through",
    detail: `${who} is on their way.`,
    visual: "paper",
  };
}

function wrongDoor(who: string, chosen: RouteId | null): Mishap {
  if (!chosen) {
    return {
      title: "Nobody answered",
      detail: `${who} is still on the line, and the line is judging you.`,
      visual: "hangup",
    };
  }
  const place = routeLabel(chosen);
  if (chosen === "emergency") {
    return {
      title: "Sirens, wrong job",
      detail: `The breakdown truck screamed up to ${place}. Nothing is broken except the plan. ${who} is filming it.`,
      visual: "siren",
    };
  }
  if (chosen === "accounts") {
    return {
      title: "Spreadsheet deployed",
      detail: `Accounts answered ${who} with a spreadsheet. ${who} answered with a horn. The horn is winning.`,
      visual: "paper",
    };
  }
  if (chosen === "customer-service") {
    return {
      title: "Telephone voice",
      detail: `Customer Service is now directing ${who} with their telephone voice. The forklift does not respect telephone voice.`,
      visual: "shout",
    };
  }
  if (chosen === "goods-in") {
    return {
      title: "Received, incorrectly",
      detail: `Goods-In just tried to receive ${who} like a pallet. ${who} has declined to be scanned.`,
      visual: "shout",
    };
  }
  if (chosen === "returns") {
    return {
      title: "Accepted in error",
      detail: `Returns has accepted ${who}, who was never theirs. The visitor is considering a new career.`,
      visual: "shout",
    };
  }
  return {
    title: "Wrong door",
    detail: `A lorry has docked at ${place} with great ceremony and the wrong paperwork. ${who} is not laughing.`,
    visual: "lorry",
  };
}

function wrongAction(who: string, chosen: ActionId | null): Mishap {
  if (chosen === "delay") {
    return {
      title: "Slot shoved",
      detail: `You delayed a slot ${who} did not ask to delay. They are now early, which everyone agrees is worse.`,
      visual: "shout",
    };
  }
  if (chosen === "reroute") {
    return {
      title: "Surprise depot",
      detail: `You rerouted ${who}. Old Kiln Depot has received a surprise and sent back a strongly worded pigeon.`,
      visual: "lorry",
    };
  }
  if (chosen === "flag") {
    return {
      title: "Healthy pallet, in therapy",
      detail: `You flagged a perfectly fine pallet on ${who}'s job. It is now in therapy and refusing the racking.`,
      visual: "paper",
    };
  }
  return {
    title: "The messy bit remains",
    detail: `You routed ${who} and forgot the extra action. The messy bit is now on the floor, looking at you.`,
    visual: "shout",
  };
}

export function successDetail(route: RouteId, action: ActionId, combo: number): string {
  const place = routeLabel(route);
  const extra =
    action === "delay"
      ? " Slot pushed back."
      : action === "reroute"
        ? " Load sent to the other depot."
        : action === "flag"
          ? " Damage flagged."
          : "";
  const streak = combo >= 2 ? ` Streak ×${combo}.` : "";
  return `Through to ${place}.${extra}${streak}`;
}
