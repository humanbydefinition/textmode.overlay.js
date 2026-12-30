import { defineTextmodeLibrary } from '@textmode/build';

const globalName = 'TextmodeOverlay';

export default defineTextmodeLibrary({
	globalName,
	plugins: [
		{
			name: 'textmode-overlay-umd-globals',
			outputOptions(output) {
				if (output.format !== 'umd') return;

				// Match the UMD wrapper's browser branch before installing legacy aliases.
				return {
					...output,
					footer: `
		(function () {
			if (typeof window === 'undefined' ||
				(typeof exports === 'object' && typeof module !== 'undefined') ||
				(typeof define === 'function' && define.amd)) return;

			if (!('OverlayPlugin' in window)) window.OverlayPlugin = window.${globalName}.OverlayPlugin;
			if (!("textmodeOverlay" in window)) window.textmodeOverlay = window.${globalName};
		})();
					`,
				};
			},
		},
	],
});
