export type DragPayload = { kind: "tool"; id: string } | { kind: "converter"; id: string } | { kind: "move"; uid: string };

export const DRAG_MIME = "application/x-pipeomics";
