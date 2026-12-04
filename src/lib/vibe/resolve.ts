/**
 * The only rule that picks a result (CLAUDE.md rule 3, founder-approved 3 Dec 2026):
 *   - Q1 (free Friday) and Q2 (bonus) each point to one archetype.
 *   - Same archetype twice → that archetype.
 *   - Different → Q1 wins the tie.
 * Money answers are never read here.
 */
import type { ArchetypeId } from "./archetypes";

export type VibeInput = { friday: ArchetypeId | null; bonus: ArchetypeId | null };

export function resolveVibe({ friday, bonus }: VibeInput): ArchetypeId | null {
  if (!friday || !bonus) return null;
  return friday; // equal → friday; different → Q1 wins
}
