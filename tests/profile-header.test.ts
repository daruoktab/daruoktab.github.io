import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('ProfileHeader metadata layout', () => {
  it('should group social media links in a dedicated container', () => {
    const filePath = path.resolve('src/lib/components/profile/ProfileHeader.svelte');
    const content = fs.readFileSync(filePath, 'utf-8');

    const socialContainerRegex =
      /<!-- SOCIAL MEDIA -->\s*<div class="[^"]*flex[^"]*">([\s\S]*?)<\/div>/;
    const match = content.match(socialContainerRegex);

    assert.ok(match, 'Expected a social container with flex class');
    const socialBlock = match[1];

    assert.ok(
      socialBlock.includes('simple-icons:linkedin') || socialBlock.includes('linkedin'),
      'LinkedIn should be inside the social container',
    );
    assert.ok(
      socialBlock.includes('simple-icons:github') || socialBlock.includes('github'),
      'GitHub should be inside the social container',
    );
    assert.ok(
      !content.includes('leetcode') && !content.includes('simple-icons:leetcode'),
      'LeetCode link and icon should be removed from ProfileHeader',
    );
    assert.ok(
      !content.includes('medium.com') && !content.includes('simple-icons:medium'),
      'Medium link and icon should be removed from ProfileHeader',
    );
  });

  it('should not contain mascot component or container', () => {
    const filePath = path.resolve('src/lib/components/profile/ProfileHeader.svelte');
    const content = fs.readFileSync(filePath, 'utf-8');

    assert.ok(
      !content.includes('ProfileMascot'),
      'ProfileHeader should not import or render ProfileMascot',
    );
    assert.ok(!content.includes('FOX MASCOT'), 'ProfileHeader should not contain mascot section');
  });

  it('should keep hiring chat bubble commented out (not rendered in active markup)', () => {
    const filePath = path.resolve('src/lib/components/profile/ProfileHeader.svelte');
    const content = fs.readFileSync(filePath, 'utf-8');

    // Remove comments to verify it is not rendered in active markup
    const contentWithoutComments = content.replace(/<!--[\s\S]*?-->/g, '');
    assert.ok(
      !contentWithoutComments.includes('data-testid="thought-bubble"'),
      'Thought bubble must not be in active markup',
    );
    assert.ok(
      !contentWithoutComments.includes('Hire me bang'),
      'Hire me bang must not be in active markup',
    );

    // Verify it is preserved inside comments
    assert.match(
      content,
      /<!--[\s\S]*data-testid="thought-bubble"[\s\S]*-->/,
      'Thought bubble should be preserved in comments',
    );
  });

  it('should render the full-body studio portrait card with balanced layout and proper image attributes in About.svelte', () => {
    const filePath = path.resolve('src/lib/components/profile/About.svelte');
    const content = fs.readFileSync(filePath, 'utf-8');

    assert.ok(content.includes('FullBodyPict'), 'About should import FullBodyPict asset');
    assert.match(
      content,
      /alt="Daru Okta Buana full-body portrait"/,
      'Should include full-body portrait alt text',
    );
    assert.match(
      content,
      /aspect-\[1065\/1486\]/,
      'Portrait card should maintain aspect-[1065/1486] with balanced margins',
    );
    assert.match(content, /rounded-2xl/, 'Portrait card should feature rounded-2xl corners');
    assert.match(
      content,
      /object-contain/,
      'Image should use object-contain to prevent cropping head or feet',
    );
    assert.match(
      content,
      /cursor-zoom-in/,
      'Portrait card should have cursor-zoom-in to indicate interactive zoom',
    );
    assert.ok(content.includes('aboutData.languages'), 'About should render languages');
    assert.ok(content.includes('aboutData.softSkills'), 'About should render soft skills');
    assert.ok(content.includes('aboutData.interests'), 'About should render interests');
  });
});
