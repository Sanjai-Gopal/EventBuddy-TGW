/**
 * Helpers for selecting and labelling the active round for DualLiveTimer.
 */

/**
 * Select the currently active round from an event's rounds list.
 * Never falls back to a non-active (upcoming, completed, or cancelled) round.
 *
 * @param {Array<{ status?: string }> | null | undefined} rounds
 * @returns {object | null}
 */
export function selectTimerRound(rounds) {
  if (!Array.isArray(rounds) || rounds.length === 0) {
    return null;
  }
  return rounds.find((round) => round && round.status === "active") || null;
}

/**
 * Derive display metadata for the round countdown panel.
 *
 * @param {object | null | undefined} activeRound
 * @returns {{ hasActiveRound: boolean, badgeText: string, emptyMessage: string | null }}
 */
export function getRoundTimerMeta(activeRound) {
  if (!activeRound) {
    return {
      hasActiveRound: false,
      badgeText: "No Active Round",
      emptyMessage: "No active round is currently in progress.",
    };
  }

  return {
    hasActiveRound: true,
    badgeText: activeRound.title || activeRound.name || "Round in Progress",
    emptyMessage: null,
  };
}
