/**
 * @packageDocumentation
 *
 * Sample a live canvas or video and align the textmode output canvas above it.
 * Each textmode.js instance owns its own `t.overlay` controller.
 *
 * ## Sketch workflow
 *
 * 1. Add {@link OverlayPlugin} to the sketch's plugins.
 * 2. Bind a live canvas or video with {@link TextmodeOverlayController.setTarget}.
 * 3. Shape the returned texture with the standard character, color, conversion,
 *    and transform settings.
 * 4. Show, hide, or toggle the output canvas while drawing continues.
 *
 * @categoryDescription Core workflow
 * Install the plugin and use the controller on your sketch.
 *
 * @categoryDescription Targets & pointer events
 * Choose a canvas or video and decide whether the output receives pointer input.
 *
 * @showCategories
 */

import './augmentations';
import { OverlayPlugin } from './OverlayPlugin';

export { OverlayPlugin };
export type {
	TextmodeOverlayController,
	TextmodeOverlayPointerEvents,
	TextmodeOverlaySetTargetOptions,
	TextmodeOverlayTarget,
} from './types';

// The classic UMD build exposes legacy aliases. Module imports use named exports.
