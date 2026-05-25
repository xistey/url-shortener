# URL Shortener

A URL shortening service built with Node.js, Express, and SQLite.

## Features

- Generate short URLs with 8-character codes
- Click tracking
- Automatic redirect
- SQLite storage (no external database needed)

## Usage

```bash
npm install
npm start
```

## API

### Shorten a URL

```bash
curl -X POST http://localhost:3001/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/very/long/url"}'
```

### Get stats

```bash
curl http://localhost:3001/stats/abc12345
```

### Redirect

Visit `http://localhost:3001/abc12345` in your browser.

## License

MIT
