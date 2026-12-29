import { describe, expect, it } from "vitest";
import { pickDawPort, rememberedDawPorts } from "./ConnectionPanel";

const none = { daw: "", feedback: "" };

describe("rememberedDawPorts", () => {
  it("forgets a none saved when there was no DAW port to offer", () => {
    expect(rememberedDawPorts({ ...none, dawOffered: false }, true)).toEqual({});
    // Saved by a version without `dawOffered`.
    expect(rememberedDawPorts(none, true)).toEqual({});
  });

  it("keeps a none that was chosen", () => {
    expect(rememberedDawPorts({ ...none, dawOffered: true }, true)).toEqual(none);
    expect(rememberedDawPorts(none, false)).toEqual(none);
    // An output but no feedback.
    const outputOnly = { daw: "port:loopMIDI Port", feedback: "" };
    expect(rememberedDawPorts(outputOnly, true)).toEqual(outputOnly);
  });
});

describe("pickDawPort", () => {
  it("preselects the virtual port once it is supported", () => {
    const { daw } = rememberedDawPorts(none, true);
    expect(pickDawPort([], daw, [], true)).toBe("virtual");
    expect(pickDawPort([], daw, [], false)).toBe("");
  });

  it("keeps a chosen none", () => {
    expect(pickDawPort([], "", [], true)).toBe("");
  });
});
