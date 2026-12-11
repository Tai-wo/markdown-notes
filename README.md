# Markdown Notes

A notes app with live Markdown preview, built with vanilla JavaScript ES modules. The Markdown parser is written from scratch (no libraries) and covered by automated tests.

## Features
- Multiple notes, saved in `localStorage`
- Live side-by-side preview
- Supports headings, bold, italic, inline code, fenced code blocks, lists, blockquotes, links and horizontal rules
- Search, word count and export to `.md`
- Responsive layout with dark mode

## Run it
ES modules need a server (they do not load from `file://`):

```bash
npm start      # serves the folder with npx serve
```

## Run the tests
Uses Node's built-in test runner, no install needed (Node 18+):

```bash
npm test
```

## Engineering notes
- **Security:** all input is HTML-escaped before formatting, and only `http(s)` and `mailto` links are allowed, so `<script>` tags and `javascript:` URLs cannot execute. Both are covered by tests.
- The parser is a pure function (`render(markdown) -> html`) kept separate from the UI, which keeps it easy to test.

## Ideas to extend
- Nested lists, tables, images
- Port the parser to TypeScript
- Add a CI workflow that runs `npm test` on every push

## License
MIT
