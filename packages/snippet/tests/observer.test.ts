import { describe, it, expect, vi } from "vitest";
import { observeMutations } from "../src/observer";

describe("observeMutations", () => {
  it("calls callback when nodes are added", async () => {
    document.body.innerHTML = "";
    const cb = vi.fn();
    const stop = observeMutations(document.body, cb, 0);
    const p = document.createElement("p");
    p.textContent = "Ny tekst";
    document.body.appendChild(p);
    await new Promise((r) => setTimeout(r, 20));
    expect(cb).toHaveBeenCalled();
    stop();
  });

  it("debounces rapid mutations", async () => {
    document.body.innerHTML = "";
    const cb = vi.fn();
    const stop = observeMutations(document.body, cb, 50);
    for (let i = 0; i < 5; i++) {
      const p = document.createElement("p");
      p.textContent = `t${i}`;
      document.body.appendChild(p);
    }
    await new Promise((r) => setTimeout(r, 100));
    expect(cb).toHaveBeenCalledTimes(1);
    stop();
  });

  it("stop disconnects the observer", async () => {
    document.body.innerHTML = "";
    const cb = vi.fn();
    const stop = observeMutations(document.body, cb, 0);
    stop();
    document.body.appendChild(document.createElement("div"));
    await new Promise((r) => setTimeout(r, 20));
    expect(cb).not.toHaveBeenCalled();
  });
});
