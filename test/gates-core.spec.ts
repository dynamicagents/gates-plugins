import { describe, expect, it } from "vitest";
import { CHANNEL_CONTRACT_VERSION } from "@dynamicagents/gates-core";

describe("@dynamicagents/gates-core", () => {
  it("resolves inside workerd at the channel contract this package targets", () => {
    // A literal, not a reference: a channel here is written against one
    // contract, and a core that moved to another must fail this, not pass it.
    expect(CHANNEL_CONTRACT_VERSION).toBe(1);
  });
});
