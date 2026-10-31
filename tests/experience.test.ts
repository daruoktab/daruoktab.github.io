import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('experience and education logo assets', () => {
  it('should have valid WebP files for all company and university logos', () => {
    const expectedFiles = [
      'src/lib/assets/images/logo-balitower.webp',
      'src/lib/assets/images/logo-bangkit.webp',
      'src/lib/assets/images/logo-scua.webp',
      'src/lib/assets/images/logo-ugm.webp',
    ];

    for (const relPath of expectedFiles) {
      const fullPath = path.resolve(relPath);
      assert.ok(fs.existsSync(fullPath), `Expected logo file to exist: ${relPath}`);
      const buf = fs.readFileSync(fullPath);
      assert.ok(buf.byteLength > 100, `Expected non-empty logo file: ${relPath}`);
      assert.equal(
        buf.subarray(0, 4).toString('ascii'),
        'RIFF',
        `${relPath} must have RIFF header`,
      );
      assert.equal(
        buf.subarray(8, 12).toString('ascii'),
        'WEBP',
        `${relPath} must have WEBP header`,
      );
    }
  });

  it('should import logo assets instead of using raw src or http paths in experience.ts', () => {
    const filePath = path.resolve('src/lib/data/experience.ts');
    const content = fs.readFileSync(filePath, 'utf-8');

    // Should not contain raw unbundled paths starting with 'src/' or 'http'
    assert.doesNotMatch(
      content,
      /logo:\s*['"](src\/|https?:\/\/)/,
      'Experience logos must not use raw unbundled "src/" or HTTP URLs',
    );

    // Should import all 4 logos properly
    for (const logoFile of [
      'logo-balitower.webp',
      'logo-bangkit.webp',
      'logo-scua.webp',
      'logo-ugm.webp',
    ]) {
      assert.match(
        content,
        new RegExp(`import\\s+\\w+\\s+from\\s+['"][^'"]*${logoFile.replace('.', '\\.')}['"]`),
        `Should import ${logoFile}`,
      );
    }

    // Should assign logo to all 6 experience entries (3 of which use UGM logo)
    const logoAssignments = content.match(/logo:\s*\w+/g) ?? [];
    assert.equal(logoAssignments.length, 6, 'All 6 experiences should have a logo assigned');

    const ugmImportMatch = content.match(/import\s+(\w+)\s+from\s+['"][^'"]*logo-ugm\.webp['"]/);
    assert.ok(ugmImportMatch, 'Should capture UGM logo identifier');
    const ugmIdent = ugmImportMatch[1];
    const ugmUsages = content.match(new RegExp(`logo:\\s*${ugmIdent}\\b`, 'g')) ?? [];
    assert.equal(
      ugmUsages.length,
      3,
      'UGM logo should be used for all 3 UGM-related experience entries (UGM, KKN-PPM UGM, UKM Catur UGM)',
    );
  });

  it('should import and assign UGM logo in education.ts', () => {
    const filePath = path.resolve('src/lib/data/education.ts');
    const content = fs.readFileSync(filePath, 'utf-8');

    const ugmImportMatch = content.match(
      /import\s+(\w+)\s+from\s+['"]\$lib\/assets\/images\/logo-ugm\.webp['"]/,
    );
    assert.ok(ugmImportMatch, 'education.ts should import logo-ugm.webp from $lib/assets/images');
    const ugmIdent = ugmImportMatch[1];
    assert.match(
      content,
      new RegExp(`logo:\\s*${ugmIdent}\\b`),
      'education.ts should assign the imported UGM logo to Universitas Gadjah Mada',
    );
  });

  it('should not render icon in tech stack tags and not define unused tech icon maps', () => {
    const filePath = path.resolve('src/lib/components/profile/Experience.svelte');
    const content = fs.readFileSync(filePath, 'utf-8');

    assert.doesNotMatch(
      content,
      /<Icon\s+icon=\{getTechIcon\(tag\)\}/,
      'Tech stack tags must not contain tech icon components',
    );
    assert.doesNotMatch(content, /const techIcons/, 'Unused techIcons mapping should be removed');
    assert.doesNotMatch(
      content,
      /function getTechIcon/,
      'Unused getTechIcon helper should be removed',
    );
  });
});
