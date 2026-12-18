/**
 * Builds the Grades.com widget element. Plain JavaScript with no dependencies, shared by the framework wrapper and
 * tested on its own. Same embed contract as the Grades.com embed code: one empty element with data- attributes and
 * the loader script https://app.grades.com/embed/widget.js, which fills every element it finds (also ones added
 * later, after client-side navigation).
 */

export const LOADER_URL = 'https://app.grades.com/embed/widget.js';

const NAME = /^[a-z][a-z0-9-]{0,40}$/;
const TYPE = /^[a-z]{1,30}$/;
const REF = /^[A-Za-z0-9_-]{1,120}$/;

/** @param {unknown} value */
function escape(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** camelCase or snake_case option name to a data attribute name: showRatingWord -> show-rating-word. */
function attributeName(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

/**
 * The widget element as a tag name and its attributes, in order.
 *
 * @param {object} [options]
 * @param {string} [options.widget]         A saved widget id from my.grades.com > Review Widgets, or a publishable key starting with gk_.
 * @param {string} [options.publishableKey] A publishable website key, for a widget described by its type and settings.
 * @param {string} [options.key]            The same as publishableKey (where the framework allows a prop named key).
 * @param {string} [options.type]           The layout, such as "carousel". "saved" when a widget id is given, "carousel" with a key.
 * @param {Record<string, string|number|boolean>} [options.options] More widget settings, written as data attributes.
 * @returns {{ tag: 'div'|'span', attributes: [string, string][] }} Throws on an invalid widget.
 */
export function widgetAttributes({ widget, key, publishableKey, type, options = {}, ...rest } = {}) {
  // Any other props are widget settings too, so theme="dark" works.
  const extra = { ...rest, ...(options && typeof options === 'object' ? options : {}) };

  key = key || publishableKey || undefined;

  // A value starting with gk_ is a publishable key rather than a saved widget id.
  if (widget && /^gk_/.test(String(widget)) && !key) {
    key = widget;
    widget = undefined;
  }

  if (!widget && !key) {
    throw new Error('Grades.com reviews: give a widget id (widget="...") or a publishable key (publishableKey="gk_pub_...").');
  }

  const layout = type || (widget ? 'saved' : 'carousel');

  if (!TYPE.test(layout)) {
    throw new Error(`Grades.com reviews: "${layout}" is not a widget type such as "carousel".`);
  }

  for (const [name, value] of Object.entries({ widget, key })) {
    if (value !== undefined && !REF.test(String(value))) {
      throw new Error(`Grades.com reviews: the ${name} "${value}" has characters a widget id or key never has.`);
    }
  }

  /** @type {[string, string][]} */
  const attributes = [['grades-widget', layout]];

  if (key) attributes.push(['key', String(key)]);
  if (widget) attributes.push(['widget-id', String(widget)]);

  for (const [rawName, value] of Object.entries(extra)) {
    if (value === undefined || value === null || value === false || typeof value === 'object' || typeof value === 'function') continue;

    const name = attributeName(rawName);
    const text = value === true ? 'true' : String(value);

    if (!NAME.test(name) || text.length > 500) continue;
    if (attributes.some(([existing]) => existing === name)) continue;

    attributes.push([name, text]);
  }

  // The rating pill sits inside a line of text.
  return {
    tag: layout === 'pill' ? 'span' : 'div',
    attributes: attributes.map(([name, value]) => [`data-${name}`, value]),
  };
}

/**
 * The widget element as HTML.
 *
 * @param {Parameters<typeof widgetAttributes>[0]} [options]
 * @returns {string} A single empty element. Throws on an invalid widget.
 */
export function renderWidget(options) {
  const { tag, attributes } = widgetAttributes(options);
  const data = attributes.map(([name, value]) => ` ${name}="${escape(value)}"`).join('');

  return `<${tag} class="grades-widget"${data}></${tag}>`;
}

/** The loader script tag as HTML. */
export function renderLoader() {
  return `<script src="${LOADER_URL}" defer></script>`;
}
