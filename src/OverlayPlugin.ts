import type { TextmodePlugin } from 'textmode.js';
import packageMetadata from '../package.json' with { type: 'json' };
import { TextmodeOverlayControllerImpl } from './runtime/TextmodeOverlayController';

/**
 * Install the overlay plugin and register the sketch-owned `t.overlay` controller.
 *
 * @category Core workflow
 *
 * @example
 * ```ts
 * const t = textmode.create({ plugins: [OverlayPlugin] });
 * t.overlay.setTarget(document.querySelector('canvas'));
 * ```
 */
export const OverlayPlugin: TextmodePlugin = {
	name: packageMetadata.name,

	install(textmodifier, context) {
		const controller = new TextmodeOverlayControllerImpl(textmodifier);
		const unregisterPreSetup = context.on('preSetup', () =>
			controller.synchronizeImmediately({ forceResize: true })
		);
		const unregisterPostDraw = context.on('postDraw', () => controller.requestSynchronization());
		try {
			context.defineExtension('textmodifier', 'overlay', {
				get() {
					return controller;
				},
			});
		} catch (error) {
			controller.dispose();
			unregisterPreSetup();
			unregisterPostDraw();
			throw error;
		}
		return () => {
			controller.dispose();
			unregisterPreSetup();
			unregisterPostDraw();
		};
	},
};
