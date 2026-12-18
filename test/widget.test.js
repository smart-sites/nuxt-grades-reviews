import { test } from 'vitest';
import assert from 'node:assert/strict';
import { renderWidget, renderLoader, widgetAttributes, LOADER_URL } from '../src/runtime/widget.js';

test('a saved widget id prints the keyless saved widget element', () => {
  assert.equal(
    renderWidget({ widget: '3f2b8c1e-9a47-4d6b-8e21-5c7a0d9b4f10' }),
    '<div class="grades-widget" data-grades-widget="saved" data-widget-id="3f2b8c1e-9a47-4d6b-8e21-5c7a0d9b4f10"></div>'
  );
});

test('a publishable key with a type prints the keyed element', () => {
  assert.equal(
    renderWidget({ type: 'grid', publishableKey: 'gk_pub_demo' }),
    '<div class="grades-widget" data-grades-widget="grid" data-key="gk_pub_demo"></div>'
  );
  assert.equal(
    renderWidget({ type: 'grid', key: 'gk_pub_demo' }),
    '<div class="grades-widget" data-grades-widget="grid" data-key="gk_pub_demo"></div>'
  );
});

test('a gk_ value in widget is treated as a key and defaults to the carousel', () => {
  assert.equal(
    renderWidget({ widget: 'gk_pub_demo' }),
    '<div class="grades-widget" data-grades-widget="carousel" data-key="gk_pub_demo"></div>'
  );
});

test('extra settings become data attributes, camelCase to kebab-case', () => {
  assert.equal(
    renderWidget({ type: 'carousel', publishableKey: 'gk_pub_demo', theme: 'dark', showRatingWord: true, count: 6 }),
    '<div class="grades-widget" data-grades-widget="carousel" data-key="gk_pub_demo" data-theme="dark" data-show-rating-word="true" data-count="6"></div>'
  );
  assert.equal(
    renderWidget({ widget: 'abc', options: { min_rating: 4 } }),
    '<div class="grades-widget" data-grades-widget="saved" data-widget-id="abc" data-min-rating="4"></div>'
  );
});

test('the rating pill is a span', () => {
  assert.equal(
    renderWidget({ type: 'pill', publishableKey: 'gk_pub_demo' }),
    '<span class="grades-widget" data-grades-widget="pill" data-key="gk_pub_demo"></span>'
  );
});

test('values are escaped and bad names, functions and objects are dropped', () => {
  const html = renderWidget({
    widget: 'abc',
    label: '"><script>alert(1)</script>',
    'bad name': 'x',
    onclick: () => 1,
    nested: { a: 1 },
    off: false,
  });
  assert.equal(
    html,
    '<div class="grades-widget" data-grades-widget="saved" data-widget-id="abc" data-label="&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;"></div>'
  );
});

test('settings cannot replace the widget type, key or id', () => {
  assert.equal(
    renderWidget({ widget: 'abc', widgetId: 'evil', grades_widget: 'x' }),
    '<div class="grades-widget" data-grades-widget="saved" data-widget-id="abc"></div>'
  );
});

test('the attribute list matches the HTML', () => {
  assert.deepEqual(widgetAttributes({ type: 'pill', publishableKey: 'gk_pub_demo', theme: 'dark' }), {
    tag: 'span',
    attributes: [
      ['data-grades-widget', 'pill'],
      ['data-key', 'gk_pub_demo'],
      ['data-theme', 'dark'],
    ],
  });
});

test('nothing to show is an error, not an empty element', () => {
  assert.throws(() => renderWidget({}), /widget id/);
  assert.throws(() => renderWidget({ widget: 'a b' }), /widget/);
  assert.throws(() => renderWidget({ widget: 'abc', type: 'Bad1' }), /widget type/);
});

test('the loader is the Grades.com script, deferred', () => {
  assert.equal(LOADER_URL, 'https://app.grades.com/embed/widget.js');
  assert.equal(renderLoader(), '<script src="https://app.grades.com/embed/widget.js" defer></script>');
});
