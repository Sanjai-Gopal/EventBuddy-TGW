import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { selectTimerRound, getRoundTimerMeta } from "../src/utils/roundTimer.js";

describe("selectTimerRound (#197)", () => {
  it("returns null for empty, null, or undefined rounds", () => {
    assert.equal(selectTimerRound([]), null);
    assert.equal(selectTimerRound(null), null);
    assert.equal(selectTimerRound(undefined), null);
  });

  it("returns null when all rounds are upcoming, completed, or cancelled (never falls back to rounds[0])", () => {
    const rounds = [
      { _id: "r1", title: "Round 1", status: "upcoming" },
      { _id: "r2", title: "Round 2", status: "completed" },
      { _id: "r3", title: "Round 3", status: "cancelled" },
    ];
    assert.equal(selectTimerRound(rounds), null);
  });

  it("returns the single active round regardless of position", () => {
    const rounds = [
      { _id: "r1", title: "Qualifier", status: "completed" },
      { _id: "r2", title: "Finals", status: "active" },
      { _id: "r3", title: "Awards", status: "upcoming" },
    ];
    assert.deepEqual(selectTimerRound(rounds), {
      _id: "r2",
      title: "Finals",
      status: "active",
    });
  });

  it("returns the first active round when multiple active rounds exist", () => {
    const rounds = [
      { _id: "r1", title: "Track A", status: "active" },
      { _id: "r2", title: "Track B", status: "active" },
    ];
    assert.equal(selectTimerRound(rounds)._id, "r1");
  });
});

describe("getRoundTimerMeta (#197)", () => {
  it("returns an explicit no-active-round state when activeRound is null", () => {
    assert.deepEqual(getRoundTimerMeta(null), {
      hasActiveRound: false,
      badgeText: "No Active Round",
      emptyMessage: "No active round is currently in progress.",
    });
  });

  it("returns active round title when present and falls back cleanly", () => {
    assert.deepEqual(getRoundTimerMeta({ title: "Semi-Finals" }), {
      hasActiveRound: true,
      badgeText: "Semi-Finals",
      emptyMessage: null,
    });
    assert.deepEqual(getRoundTimerMeta({ name: "Round 2" }), {
      hasActiveRound: true,
      badgeText: "Round 2",
      emptyMessage: null,
    });
    assert.deepEqual(getRoundTimerMeta({}), {
      hasActiveRound: true,
      badgeText: "Round in Progress",
      emptyMessage: null,
    });
  });
});
