import { describe, expect, it } from 'vitest';
import type { Textmodifier } from 'textmode.js';
import { OverlayPlugin, type TextmodeOverlayController } from '../../src/index.js';
import packageMetadata from '../../package.json' with { type: 'json' };

describe('public entrypoint', () => {
	it('exports the plugin without installing browser globals at import time', () => {
		expect(OverlayPlugin.name).toBe(packageMetadata.name);
		expect((window as unknown as Record<string, unknown>).OverlayPlugin).toBeUndefined();
	});

	it('augments Textmodifier with the typed controller', () => {
		const compileContract = (textmodifier: Textmodifier): TextmodeOverlayController => textmodifier.overlay;
		expect(compileContract).toBeTypeOf('function');
	});
});
