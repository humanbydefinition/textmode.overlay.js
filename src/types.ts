import type { TextmodeTexture } from 'textmode.js';

/**
 * A live browser media element that can be sampled by the overlay controller.
 *
 * @category Targets & pointer events
 */
export type TextmodeOverlayTarget = HTMLCanvasElement | HTMLVideoElement;

/**
 * Pointer-event policy for the output canvas.
 *
 * Overlays default to `'none'` so page interaction continues through them;
 * opt into `'auto'` when the overlay itself must receive pointer input.
 *
 * @category Targets & pointer events
 */
export type TextmodeOverlayPointerEvents = 'auto' | 'none';

/**
 * Options accepted when binding a target.
 *
 * @category Targets & pointer events
 */
export interface TextmodeOverlaySetTargetOptions {
	/**
	 * Pointer-event policy applied to the output canvas.
	 *
	 * @default 'none'
	 */
	pointerEvents?: TextmodeOverlayPointerEvents;
}

/**
 * Controls the sampled target and DOM alignment for one textmode.js instance.
 *
 * The controller never owns the output canvas. Hiding the output leaves sampling
 * active; clearing the target or uninstalling the plugin restores the canvas to
 * its original DOM location and inline styles.
 *
 * @categoryDescription Target binding
 * Attach a canvas or video, or clear the target to restore the output canvas.
 *
 * @categoryDescription Controller state
 * Inspect the current target and the texture you can configure.
 *
 * @categoryDescription Visibility
 * Show or hide the output and check whether it is visible.
 *
 * @showCategories
 *
 * @category Core workflow
 */
export interface TextmodeOverlayController {
	/**
	 * Stop sampling and restore the output canvas to its original DOM position and styles.
	 *
	 * @example
	 * {@includeCode ../examples/OverlayPlugin/binding/sketch.js}
	 *
	 * @category Target binding
	 */
	clearTarget(): void;

	/**
	 * Sample a target and align the textmode output canvas above it.
	 *
	 * Positive axis-aligned scale and translation, CSS `zoom`, and scrolling are
	 * supported on the target and its ancestors. Rotation, skew, reflection,
	 * collapsed axes, 3D projection, and output-canvas transform/border/padding
	 * are rejected.
	 *
	 * @param target - Canvas or video to sample.
	 * @param options - Binding options, including the output canvas pointer-event policy.
	 * @returns The configurable texture source.
	 * @throws {TypeError | Error} When the target kind or target/output geometry cannot be represented by an axis-aligned canvas.
	 *
	 * @example
	 * {@includeCode ../examples/OverlayPlugin/pointerEvents/sketch.js}
	 *
	 * @category Target binding
	 */
	setTarget(target: TextmodeOverlayTarget, options?: TextmodeOverlaySetTargetOptions): TextmodeTexture;

	/**
	 * The configurable texture created from {@link target}.
	 *
	 * @category Controller state
	 */
	readonly source: TextmodeTexture | undefined;

	/**
	 * The currently sampled canvas or video.
	 *
	 * @category Controller state
	 */
	readonly target: TextmodeOverlayTarget | undefined;

	/**
	 * Hide only the output canvas. Sampling and sketch execution continue.
	 *
	 * @example
	 * ```ts
	 * t.overlay.hide();
	 * ```
	 *
	 * @category Visibility
	 */
	hide(): void;

	/**
	 * Report the controller's intended output visibility.
	 *
	 * @returns Whether the output canvas is shown.
	 *
	 * @example
	 * ```ts
	 * if (t.overlay.isVisible()) t.overlay.hide();
	 * ```
	 *
	 * @category Visibility
	 */
	isVisible(): boolean;

	/**
	 * Show the output canvas and request a fresh geometry synchronization.
	 *
	 * @example
	 * ```ts
	 * t.overlay.show();
	 * ```
	 *
	 * @category Visibility
	 */
	show(): void;

	/**
	 * Toggle output-canvas visibility.
	 *
	 * @example
	 * ```ts
	 * t.overlay.toggle();
	 * ```
	 *
	 * @category Visibility
	 */
	toggle(): void;
}
