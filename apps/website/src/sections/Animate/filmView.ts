import type {AnimateStory} from '~/content/animate';
import {buildCode, type CodeView} from './codeMotion';
import {createMotions} from './motion';
import {buildPanel, type PanelView} from './panelMotion';
import {type StageGeometry, stageGeometry} from './geometry';
import {
  type BeatView,
  buildBeats,
  buildExportStage,
  type ExportStageView,
} from './storyMotion';
import {createTimeline, type Timeline} from './timeline';

export type FilmView = {
  readonly timeline: Timeline;
  readonly geometry: StageGeometry;
  readonly code: CodeView;
  readonly panel: PanelView;
  readonly beats: readonly BeatView[];
  readonly exportStage: ExportStageView;
  readonly keyframes: string;
};

export function buildFilm(story: AnimateStory): FilmView {
  const timeline = createTimeline(story);
  const geometry = stageGeometry(story.steps);
  const motions = createMotions('ci-animate-');
  const code = buildCode(timeline, geometry, motions);
  const panel = buildPanel(timeline, motions);
  const beats = buildBeats(timeline, motions);
  const exportStage = buildExportStage(timeline, geometry, motions);
  return {
    timeline,
    geometry,
    code,
    panel,
    beats,
    exportStage,
    keyframes: motions.css(),
  };
}
