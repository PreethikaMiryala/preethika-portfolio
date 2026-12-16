import { describe, it, expect } from "vitest";
import { initialScene, sceneReducer, type SceneState } from "./scene";

const lit: SceneState = { ...initialScene, lamp: true };

describe("sceneReducer", () => {
  it("starts dark, with nothing open", () => {
    expect(initialScene).toEqual({ lamp: false, hovered: null, open: null, page: 0 });
  });
  it("toggles the lamp", () => {
    const on = sceneReducer(initialScene, { type: "toggleLamp" });
    expect(on.lamp).toBe(true);
    expect(sceneReducer(on, { type: "toggleLamp" }).lamp).toBe(false);
  });
  it("lights the room instead of opening a book when it is dark", () => {
    const s = sceneReducer(initialScene, { type: "open", id: "internship" });
    expect(s.lamp).toBe(true);
    expect(s.open).toBeNull();
  });
  it("opens a book at page 0 when the lamp is on and clears hover", () => {
    const s = sceneReducer({ ...lit, hovered: "about", page: 4 }, { type: "open", id: "about" });
    expect(s).toMatchObject({ open: "about", page: 0, hovered: null });
  });
  it("ignores hover while dark or while a book is open", () => {
    expect(sceneReducer(initialScene, { type: "hover", id: "about" }).hovered).toBeNull();
    const open = sceneReducer(lit, { type: "open", id: "about" });
    expect(sceneReducer(open, { type: "hover", id: "skills" }).hovered).toBeNull();
    expect(sceneReducer(lit, { type: "hover", id: "skills" }).hovered).toBe("skills");
  });
  it("turns pages by the step and clamps at both ends", () => {
    let s = sceneReducer(lit, { type: "open", id: "x" });
    s = sceneReducer(s, { type: "turn", dir: 1, step: 2, total: 5 });
    expect(s.page).toBe(2);
    s = sceneReducer(s, { type: "turn", dir: 1, step: 2, total: 5 });
    expect(s.page).toBe(4);
    s = sceneReducer(s, { type: "turn", dir: 1, step: 2, total: 5 });
    expect(s.page).toBe(4);
    s = sceneReducer(s, { type: "turn", dir: -1, step: 2, total: 5 });
    s = sceneReducer(s, { type: "turn", dir: -1, step: 2, total: 5 });
    s = sceneReducer(s, { type: "turn", dir: -1, step: 2, total: 5 });
    expect(s.page).toBe(0);
  });
  it("single-page step moves one page at a time", () => {
    let s = sceneReducer(lit, { type: "open", id: "x" });
    s = sceneReducer(s, { type: "turn", dir: 1, step: 1, total: 3 });
    expect(s.page).toBe(1);
  });
  it("close resets the open book and page but keeps the lamp", () => {
    let s = sceneReducer(lit, { type: "open", id: "x" });
    s = sceneReducer(s, { type: "turn", dir: 1, step: 2, total: 6 });
    s = sceneReducer(s, { type: "close" });
    expect(s).toMatchObject({ open: null, page: 0, lamp: true });
  });
});
