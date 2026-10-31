import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { certificates, getCertificateById, toEmbedUrl } from '../src/lib/data/certificates.ts';

describe('certificates data', () => {
  it('should contain a non-empty list of certificates', () => {
    assert.ok(Array.isArray(certificates), 'Certificates must be an array');
    assert.ok(certificates.length > 0, 'Certificates array must not be empty');
  });

  it('each certificate should have valid required fields', () => {
    for (const cert of certificates) {
      assert.ok(cert.id, 'Certificate must have an id');
      assert.ok(cert.title, 'Certificate must have a title');
      assert.ok(cert.issuer, 'Certificate must have an issuer');
    }
  });

  it('should find certificate by id', () => {
    const first = certificates[0];
    const found = getCertificateById(first.id);
    assert.deepEqual(found, first);
  });

  it('image, when provided, should be a local .webp/.png/.jpg path or an https URL', () => {
    for (const cert of certificates) {
      if (cert.image !== undefined) {
        assert.match(cert.image, /(\.(webp|png|jpg|jpeg)$)|(^https:\/\/)/i);
      }
      assert.equal(cert.pdf, undefined, `Certificate ${cert.id} should not expose a raw PDF path`);
    }
  });

  it('should map DataCamp, IBM, and dev.id certificates to existing static WebP image files and remove static PDFs', () => {
    const expectedImages: Record<string, string> = {
      'datacamp-ai-engineer-for-developers-associate': '/certificates/AIEDA0014410892879.webp',
      'ibm-ai-product-manager-professional-certificate': '/certificates/GAR0H78E05DI.webp',
      'dev-certification-ml-tensorflow-dcml': '/certificates/KRW23L2VND.webp',
    };

    for (const [id, imagePath] of Object.entries(expectedImages)) {
      const cert = getCertificateById(id);
      assert.ok(cert, `Expected certificate ${id} to exist`);
      assert.equal(cert.image, imagePath, `Expected ${id} to have image ${imagePath}`);
      const staticFile = path.resolve('static', imagePath.replace(/^\//, ''));
      assert.ok(fs.existsSync(staticFile), `Expected static WebP file to exist at ${staticFile}`);
    }

    const staticCertDir = path.resolve('static/certificates');
    const pdfFiles = fs.readdirSync(staticCertDir).filter((f) => f.toLowerCase().endsWith('.pdf'));
    assert.deepEqual(pdfFiles, [], 'No .pdf files should remain in static/certificates');
  });

  it('CertificatesPage should render protected certificate images without PDF iframes or dark bars and support hover-delay modal', () => {
    const pagePath = path.resolve('src/lib/components/pages/CertificatesPage.svelte');
    const content = fs.readFileSync(pagePath, 'utf-8');

    assert.doesNotMatch(content, /<iframe/i, 'Should not use browser PDF viewer iframe');
    assert.doesNotMatch(content, /Open in new tab/i, 'Modal should not have an open/download link');
    assert.match(content, /draggable="false"/, 'Certificate images should not be draggable');
    assert.match(
      content,
      /oncontextmenu=\{\(e\)\s*=>\s*e\.preventDefault\(\)\}/,
      'Should prevent right-click context menu on certificate previews/modal',
    );
    assert.match(content, /select-none/, 'Should prevent selecting certificate images');
    assert.match(content, /object-cover/, 'Card thumbnail should fill container without dark bars');
    assert.match(content, /w-fit/, 'Modal should hug the certificate aspect ratio without bars');
    assert.match(content, /border-0/, 'Dialog should not have default browser border');
    assert.match(content, /outline-none/, 'Dialog should not have focus outline ring');
    assert.match(content, /flushSync/, 'Should flush active state synchronously before showModal');
    assert.match(content, /onmouseenter/, 'Should start hover timer on mouseenter');
    assert.match(content, /onmouseleave/, 'Should handle mouseleave for hover/close timers');
    assert.match(content, /setTimeout/, 'Should delay popup opening/closing by a few seconds');
    assert.match(content, /showModal\(\)/, 'Should open dialog popup');
    assert.match(content, /dialog\.close\(\)/, 'Should close dialog popup when unhovered');
  });

  it('toEmbedUrl converts Google Drive share links to /preview', () => {
    assert.equal(
      toEmbedUrl('https://drive.google.com/file/d/abc123/view?usp=sharing'),
      'https://drive.google.com/file/d/abc123/preview',
    );
    assert.equal(toEmbedUrl('/certificates/a.pdf'), '/certificates/a.pdf');
  });
});
