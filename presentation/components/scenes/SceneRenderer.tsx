"use client";

import type { Scene, WorkshopMeta } from "@/lib/content/schemas";
import {
  ChecklistLayout,
  CompareLayout,
  ConceptLayout,
  FeatureWallLayout,
  PipelineLayout,
  QuoteLayout,
  ResourcesLayout,
  ScreenshotLayout,
  TitleLayout,
  VideoLayout,
} from "./layouts";

export function SceneRenderer({
  scene,
  meta,
  selectedId,
  onSelect,
}: {
  scene: Scene;
  meta: WorkshopMeta;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  switch (scene.layout) {
    case "title":
      return <TitleLayout scene={scene} meta={meta} />;
    case "compare":
      return <CompareLayout scene={scene} />;
    case "pipeline":
      return <PipelineLayout scene={scene} />;
    case "checklist":
      return <ChecklistLayout scene={scene} />;
    case "feature-wall":
    case "lab":
      return <FeatureWallLayout scene={scene} selectedId={selectedId} onSelect={onSelect} />;
    case "screenshot":
    case "demo":
      return <ScreenshotLayout scene={scene} />;
    case "video":
      return <VideoLayout scene={scene} meta={meta} />;
    case "quote":
      return <QuoteLayout scene={scene} />;
    case "resources":
      return <ResourcesLayout scene={scene} meta={meta} />;
    default:
      return <ConceptLayout scene={scene} />;
  }
}
