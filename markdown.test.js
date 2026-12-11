import { test } from 'node:test';
import assert from 'node:assert/strict';
import { render, escapeHtml } from './markdown.js';

test('renders headings', () => {
  assert.equal(render('# Title'), '<h1>Title</h1>');
  assert.equal(render('### Sub'), '<h3>Sub</h3>');
});

test('renders bold, italic and inline code', () => {
  assert.equal(render('**b** and *i* and `c`'), '<p><strong>b</strong> and <em>i</em> and <code>c</code></p>');
});

test('does not format inside inline code', () => {
  assert.equal(render('`**x**`'), '<p><code>**x**</code></p>');
});

test('renders unordered and ordered lists', () => {
  assert.equal(render('- a\n- b'), '<ul><li>a</li><li>b</li></ul>');
  assert.equal(render('1. a\n2. b'), '<ol><li>a</li><li>b</li></ol>');
});

test('renders fenced code blocks with escaping', () => {
  assert.equal(render('```\n<b>hi</b>\n```'), '<pre><code>&lt;b&gt;hi&lt;/b&gt;</code></pre>');
});

test('renders blockquotes and horizontal rules', () => {
  assert.equal(render('> quote'), '<blockquote>quote</blockquote>');
  assert.equal(render('---'), '<hr>');
});

test('escapes raw HTML (XSS safe)', () => {
  const html = render('<script>alert(1)</script>');
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
});

test('only allows safe link protocols', () => {
  assert.ok(render('[a](https://example.com)').includes('<a href="https://example.com"'));
  assert.ok(!render('[x](javascript:alert(1))').includes('<a '));
});

test('joins paragraph lines and separates paragraphs', () => {
  assert.equal(render('one\ntwo\n\nthree'), '<p>one two</p>\n<p>three</p>');
});

test('handles empty input', () => {
  assert.equal(render(''), '');
  assert.equal(escapeHtml('<&>"'), '&lt;&amp;&gt;&quot;');
});
