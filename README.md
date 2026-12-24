<div align="center">
  <img src="https://api.iconify.design/ph/blueprint-bold.svg?color=%23A9D066" alt="MC Schematic Storage icon" width="80" height="80" />
  <h1>MC Schematic Storage</h1>
  <p><strong>Keep your schematics organised, preview every build, and plan the materials you need.</strong></p>
  <p>
    <img alt="LifeForge module" src="https://img.shields.io/badge/LIFEFORGE-MODULE-A9D066?style=for-the-badge&labelColor=181818" />
    <img alt="Category: Games" src="https://img.shields.io/badge/CATEGORY-GAMES-A9D066?style=for-the-badge&labelColor=181818" />
    <img alt="Supports 3 schematic formats" src="https://img.shields.io/badge/FORMATS-3%20SUPPORTED-A9D066?style=for-the-badge&labelColor=181818" />
    <img alt="4 languages supported" src="https://img.shields.io/badge/I18N-4%20LANGUAGES-A9D066?style=for-the-badge&labelColor=181818" />
  </p>
  <p>
    <a href="#highlights">Highlights</a> &nbsp;·&nbsp;
    <a href="#features">Features</a> &nbsp;·&nbsp;
    <a href="#screenshots">Screenshots</a> &nbsp;·&nbsp;
    <a href="#good-to-know">Good to know</a>
  </p>
</div>

<div align="center">
  <img src="screenshots/grid.png" alt="MC Schematic Storage library in grid view showing schematic previews and metadata" width="100%" />
</div>

## Highlights

### 🧱 A home for every schematic

Upload `.litematic`, `.schem`, and `.schematic` files, get an isometric preview generated automatically, and keep dimensions, block count, material types, file size, and upload date in one tidy library.

### 🔍 Inspect every build in 3D

Open any schematic in an interactive 3D viewer: drag to rotate, scroll or pinch to zoom, watch the live angle and zoom HUD, and reset the view whenever you want.

### 📋 Plan materials with live checklists

Every schematic gets a material list with Minecraft item icons and exact counts. Tick off blocks as you gather them, watch the progress bar fill up, and expand materials to see the raw ingredients needed to craft them.

### 🔗 Share a material list

Create a password-protected share link straight from the materials view. Anyone with the link and password can view the checklist and update gathered progress in real time, even without a LifeForge account.

## Features

### Upload & library

- Supports `.litematic` (Litematica), `.schem` (Sponge), and `.schematic` (MCEdit) files.
- Reads the schematic's built-in name when uploading; rename and rotate the preview at any time.
- Automatic SVG preview rendered from the schematic's blocks.
- Metadata computed on upload: dimensions, block count, material types, file size, and created date.
- Grid and list views with instant search and pagination.
- Download the original schematic file, download a themed PNG render, edit, or delete from the actions menu.
- Upload button on desktop and floating action button on mobile.

### 3D viewer

- Real-time 3D block viewer rendered in the browser.
- Drag to rotate 360° and scroll or pinch to zoom.
- Live HUD showing rotation angle and zoom percentage.

### Materials checklist

- Complete material list with item icons and block counts.
- Tick off materials as you gather them; progress is saved per schematic.
- Progress bar showing gathered materials out of the total material types.
- Expand materials with crafting recipes to see raw materials required.
- Bundled Minecraft 26.3 item assets and recipes for names, icons, and raw material breakdowns.

### Sharing

- Password-protected public material list links.
- Share page works without signing in to LifeForge.
- Gathered checklist updates sync in real time for everyone viewing the link.
- Copy the share link, revoke it at any time, or create a new link with a fresh password.

### Localization

Fully translated into:

- 🇬🇧 English
- 🇲🇾 Bahasa Malaysia
- 🇨🇳 简体中文 (Simplified Chinese)
- 🇹🇼 繁體中文 (Traditional Chinese)

## Screenshots

<p align="center">
  <img src="screenshots/viewer.png" alt="3D schematic viewer showing Multicolored Waterfall by Daryl with rotation and zoom HUD" width="100%" />
  <br />
  <sub><strong>3D viewer</strong> — drag to rotate and zoom into every build</sub>
</p>

<p align="center">
  <img src="screenshots/materials.png" alt="Schematic materials checklist showing material icons, counts, gathered progress, and checkboxes" width="100%" />
  <br />
  <sub><strong>Materials checklist</strong> — counts, icons, gathered progress, and raw materials</sub>
</p>

<p align="center">
  <img src="screenshots/list-view.png" alt="Schematic library in list view showing previews, metadata, and actions" width="100%" />
  <br />
  <sub><strong>List view</strong> — every schematic's metadata at a glance</sub>
</p>

<p align="center">
  <img src="screenshots/share.png" alt="Share Material List dialog asking for a password to create a share link" width="100%" />
  <br />
  <sub><strong>Share material list</strong> — password-protected links with live checklist sync</sub>
</p>

## Good to know

- **No external API keys required.** Item assets and crafting recipes are bundled with the module.
- **Stored with LifeForge.** Schematic files and generated previews use your LifeForge storage backend.
- **Three formats supported.** `.litematic`, `.schem`, and `.schematic`.
- **Share links are revocable.** Revoke a link to remove access, or create a new one to change the password.

## Links

- [LifeForge](https://github.com/LifeForge-app/lifeforge)
- [Documentation](https://docs.lifeforge.dev)
- [Module repository](https://github.com/melvinchia3636/lifeforge-module-mc-schematic-storage)

<div align="center">
  <sub>Part of the LifeForge module collection.</sub>
</div>
