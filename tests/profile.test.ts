import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { profileData } from '../src/lib/data/profile.ts';

describe('profileData bio', () => {
  it('should include Daru Okta Buana identity and AI engineering domains', () => {
    assert.equal(profileData.name, 'Daru Okta Buana');
    assert.equal(profileData.handle, '@daruoktab');
    assert.equal(profileData.email, 'daruoktab@gmail.com');
    assert.ok(profileData.bio, 'Bio must exist');
    const lowerBio = profileData.bio.toLowerCase();

    assert.match(lowerBio, /ai engineer/);
    assert.match(lowerBio, /universitas gadjah mada/);
    assert.match(lowerBio, /generative ai/);
    assert.match(lowerBio, /large language models/);
    assert.match(lowerBio, /retrieval-augmented generation/);
    assert.match(lowerBio, /fide candidate master/);
  });
});
