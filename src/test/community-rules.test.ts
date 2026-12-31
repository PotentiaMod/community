import { describe,it,expect } from 'vitest';
import { validUpload } from '@/lib/safety';
describe('Community upload rules',() => {
 it('accepts POT Scratch projects',() => expect(validUpload('project','game.POT',100)).toBe(true));
 it('accepts SB3 Scratch projects',() => expect(validUpload('project','game.sb3',100)).toBe(true));
 it('rejects JavaScript as a Scratch project',() => expect(validUpload('project','unsafe.js',100)).toBe(false));
 it('accepts JavaScript for TurboWarp extensions',() => expect(validUpload('extension','extension.js',100)).toBe(true));
 it('accepts JavaScript for mods',() => expect(validUpload('mod','mod.js',100)).toBe(true));
 it('rejects non-JavaScript extension files',() => expect(validUpload('extension','file.sb3',100)).toBe(false));
 it('rejects empty uploads',() => expect(validUpload('project','empty.sb3',0)).toBe(false));
 it('rejects uploads exceeding 20 MB',() => expect(validUpload('project','huge.sb3',20*1024*1024+1)).toBe(false));
});
