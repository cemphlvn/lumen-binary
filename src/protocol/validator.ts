import type { LumenEntity } from "./entity.js";

export function validateEntity(entity: LumenEntity): void {
  if (!entity.id) throw new Error("Entity missing id");
  if (!entity.kind) throw new Error("Entity missing kind");
  if (!entity.ontology) throw new Error("Entity missing ontology");
  if (!entity.world) throw new Error("Entity missing world");
  if (!entity.provenance) throw new Error("Entity missing provenance");
}
