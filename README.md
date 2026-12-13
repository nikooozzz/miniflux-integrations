# Miniflux Integrations

A collection of small, self-contained integrations that extend Miniflux with a few extra conveniences :)

Make Miniflux a little more enjoyable to use without ignoring its core mindset.

## Integrations
| Integration                                                                             | Description                                                           |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **[Bluesky](https://nikooozzz.github.io/miniflux-integrations/bluesky.js)**             | Share articles directly to Bluesky with their title and original URL. |
| **[Copy Markdown](https://nikooozzz.github.io/miniflux-integrations/markdown-link.js)** | Copy an article as a Markdown-formatted link.                         |
| **[X](https://nikooozzz.github.io/miniflux-integrations/x.js)**                         | Share articles directly to X with their title and original URL.       |

More integrations may find their way here over time!

## Installation

Each integration can be installed independently.

1. Open the link to the integration you want above.
2. Copy the contents of the JavaScript file.
3. Open your Miniflux settings.
4. Paste the contents into the **Custom JavaScript** field.
5. Save your settings and enjoy!

## Building from source

You'll need Node.js and npm.
```bash
npm install
npm run build
```
The generated integrations will be available in `dist/`.

## Contributing

Have an idea for a small Miniflux improvement? Feel free to open an issue or submit a pull request!

Suggestions, bug reports, and contributions are all welcome.
