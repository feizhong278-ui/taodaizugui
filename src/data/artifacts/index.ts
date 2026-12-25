import taogui from './taogui.json';
import type { Artifact } from '../../types';
import { prefixAssetPaths } from '../../utils/assets';

const rawArtifacts = [taogui] as unknown as Artifact[];

export const artifacts: Artifact[] = rawArtifacts
  .map((artifact) => prefixAssetPaths(artifact))
  .sort((a, b) => a.order - b.order);

export const artifactsBySlug = new Map<string, Artifact>(
  artifacts.map((artifact) => [artifact.slug, artifact]),
);

export const artifactSlugs = artifacts.map((artifact) => artifact.slug);

export const defaultArtifact = artifacts[0];

export function getArtifact(slug?: string): Artifact | undefined {
  if (!slug) return defaultArtifact;
  return artifactsBySlug.get(slug);
}
