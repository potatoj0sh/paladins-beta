# Paladins Beta Website Reforged

An unofficial, non-commercial fan reconstruction of the **Paladins** website from 2015 - 2017.

> **Fan project / legal notice**
>
> This project is **not affiliated with, endorsed by, or sponsored by Hi-Rez Studios or Evil Mojo Games**. Paladins, its logo, artwork, names, and all related trademarks are the property of Hi-Rez Studios, Inc. The assets used by this project are included for non-commercial preservation and educational purposes. If you are a rights holder and would like content removed, please open an issue.
>
> The [MIT License](LICENSE) covers only the original source code written for this reconstruction. It does **not** grant rights to any Paladins asset, trademark, artwork, or archived website content. See [ASSETS.md](ASSETS.md) for details.

---

## Why this project exists

The original Paladins website was taken offline a long time ago. This project aims to reconstruct it as a modern static site using:

- **Internet Archive Wayback Machine** captures for the original layout, copy, and page structure.
- **Public assets from Hi-Rez Studios' CDN** (`webcdn.hirezstudios.com`) for images, logos, and artwork.
- **Astro** and **Bootstrap** to keep the reconstruction maintainable and easy to deploy.

This is a preservation and learning project. It is not an official Paladins site, does not replace the game, and does not distribute the game client.

---


## Getting started

### Requirements

- Node.js `>=22.23.4`
- npm

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

The site is served at:

```text
http://localhost:4321/
```

### Build for production

```bash
npm run build
```

The output is written to `dist/`.

### Preview the production build

```bash
npm run preview
```

---


## Assets and preservation

The reconstruction uses a mix of local and remote assets:

- Local images live in `public/`.
- Several images are loaded directly from Hi-Rez's public CDN, for example:
  - `https://webcdn.hirezstudios.com/paladins/assets/...`
  - `https://webcdn.hirezstudios.com/paladins/game-modes/...`
  - `https://webcdn.hirezstudios.com/studios/...`

Because the CDN is outside this project's control, assets can change or disappear. For long-term preservation, the remote images should eventually be mirrored locally with proper attribution.

Reference sources for the reconstruction:

- [Internet Archive Wayback Machine — paladins.com](https://web.archive.org/web/20050924145614/http://www.paladins.com/)
- [Hi-Rez Studios CDN](https://webcdn.hirezstudios.com/)

See [ASSETS.md](ASSETS.md) for a detailed breakdown of asset provenance, ownership, and third-party notices.


## Credits

- **Hi-Rez Studios** and **Evil Mojo Games** for the original Paladins website, design, copy, and assets.
- **Internet Archive** and the Wayback Machine for preserving the original site.
- Everyone who documented and archived the original Paladins web presence.



## Contributing

This is primarily a personal preservation project, but corrections and improvements are welcome:

- Open an issue if you find a page, layout, or asset that does not match the archived original.
- Pull requests should stay focused and avoid adding unrelated features.
- Do not submit copyrighted assets unless you have the rights to share them.
- Please keep the fan-project disclaimer intact.

---

## License and trademarks

The original source code in this repository is licensed under the **MIT License**. See [LICENSE](LICENSE) for the full text.

This license applies **only** to the original code written for this reconstruction. It does **not** apply to Paladins assets, trademarks, artwork, logos, or content reproduced from the original website or the Internet Archive. See [ASSETS.md](ASSETS.md) for the full asset and third-party notice.

Paladins, the Paladins logo, champion names, artwork, and all related trademarks are the property of **Hi-Rez Studios, Inc.** This repository does not claim ownership over any of those assets. Any reuse of the code or assets must respect the rights of their respective owners.

This is an unofficial fan project and is not affiliated with, endorsed by, or sponsored by Hi-Rez Studios or Evil Mojo Games.
