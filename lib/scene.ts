/** State of the library scene: is the lamp on, which book is hovered/open, which page the book is at. */
export type SceneState = { lamp: boolean; hovered: string | null; open: string | null; page: number };

export type SceneAction =
  | { type: "toggleLamp" }
  | { type: "hover"; id: string | null }
  | { type: "open"; id: string }
  | { type: "turn"; dir: 1 | -1; step: 1 | 2; total: number }
  | { type: "close" };

export const initialScene: SceneState = { lamp: false, hovered: null, open: null, page: 0 };

export function sceneReducer(s: SceneState, a: SceneAction): SceneState {
  switch (a.type) {
    case "toggleLamp":
      return { ...s, lamp: !s.lamp };
    case "hover":
      // Books only react once the room is lit and nothing is open.
      return s.lamp && !s.open ? { ...s, hovered: a.id } : s.hovered ? { ...s, hovered: null } : s;
    case "open":
      // First click in the dark just turns the light on.
      return s.lamp ? { ...s, open: a.id, page: 0, hovered: null } : { ...s, lamp: true };
    case "turn": {
      if (!s.open) return s;
      const last = Math.max(0, a.total - 1);
      const max = a.step === 2 ? last - (last % 2) : last;
      return { ...s, page: Math.min(max, Math.max(0, s.page + a.dir * a.step)) };
    }
    case "close":
      return { ...s, open: null, page: 0 };
  }
}
