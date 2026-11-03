# STARCORE Layout Studio (`starcore/layout-editor/`)

A Figma-style editor for comparing, choosing and editing **10 site layouts** built from the real site:
copy and data from `public/js/data/content.js` and the page scripts, images from `public/img/**`, and
hero backgrounds from `backgrounds/pixel-*.html`. Those folders are only read, never written.

## Run

```bash
python starcore/layout-editor/serve.py 8767
```
→ http://localhost:8767/layout-editor/ (`.claude/launch.json` → config `layout-editor`).
`serve.py` uses only the standard library and binds to 127.0.0.1. It serves `starcore/`, regenerates
`img-manifest.json` from `public/img` at startup, and writes `selected-layout.json` when you click **저장** (save) or **이 레이아웃 선택** (choose this layout).
You can also open it through the plain static servers (`starcore` :8765 / `starcore-alt` :8766), but saving then
falls back to downloading the JSON file. Put that file here yourself.

## Files

| file | role |
|---|---|
| `index.html`, `css/editor.css`, `js/editor.js` | Editor UI: layouts and layers (left), canvas with device frames and zoom (centre), properties / references / notes (right), AI prompt |
| `preview.html`, `css/preview.css`, `js/preview.js` | Frame that renders sections from data (`mode=edit` for the canvas, `mode=sheets` for thumbnails and the variant library) |
| `js/sections.js` | **Section registry**: types → variants (with note + reference pattern) → editable fields → `render()` |
| `js/layouts.js` | **10 layouts as data** + inner-page template generator (`buildInner`) |
| `js/content.js` | Adapter: re-exports `public/js/data/content.js` + the Korean copy used on the site's pages |
| `js/ai.js` | Local rule-based prompt → edits. Requests it can't apply are stored as `pending` |
| `serve.py` | Local server + save endpoint |
| `selected-layout.json` | **The output**: the user's pick and edits (written by the editor) |
| `history.jsonl` | One line per save (time, layoutId, reason) |

## Section names (aligned with the build session)

The home page order is confirmed by the build session (websites-83): `hero → pass-history → final-pass → alumni → consult`.
Inner pages follow the confirmed order (about: philosophy → system → roadmap → people → partners → gallery → location;
curriculum: page-hero → subnav → tracks → reviews → CTA; audition: schedule → inhouse → festival-guide → camp → posters → faq;
passers: periods → final → alumni → stories → CTA). Each section in the JSON carries `site`, the DOM id it maps to.
Types whose `site` starts with `new —` (`portal`, `bento`) are new home-page proposals that the current site doesn't have yet.
The consult CTA uses "실시간 채팅 상담" (live chat consultation), the planned replacement for "카카오톡 상담" (KakaoTalk consultation).

## `selected-layout.json` schema (`starcore.layout-editor/v1`)

```jsonc
{
  "schema": "starcore.layout-editor/v1",
  "savedAt": "ISO time", "reason": "save | select | download | copy",
  "selected": { "layoutId": "L02", "name": "빅 스테이지 LED", "chosenAt": "ISO" } | null,   // the final pick
  "shortlist": ["L02", "L07"],                 // ★ candidates
  "current":  { "layoutId": "L02", "page": "home", "device": "desktop" },
  "layout": {                                  // the chosen layout (or the current one if none is chosen), fully resolved
    "id": "L02", "name": "...", "en": "...", "suits": "어울리는 경우", "ref": "참고 패턴",
    "theme": { "accent": "#1AB1B1", "page": "white|paper|mint", "radius": 16, "font": "outfit|serif|pretendard|mono",
               "weight": 500, "head": "split|left|center", "density": 1, "alt": true },
    "innerTemplate": { "nav": "...", "pageHero": "...", "subnav": "...", "cta": "...", "footer": "...", "prefer": { "<type>": "<variant>" } },
    "pages": {
      "home | about | curriculum | audition | passers": [
        { "order": 1, "id": "hero-xxxx", "type": "hero", "site": "index#top",
          "variant": "stage", "variantLabel": "LED 빅 스테이지",
          "props": { /* defaults merged with edits — implement from this */
            "tone": "white|paper|mint|ink", "spacing": "s|m|l|xl", "bg": "none|p1|p2|p3|p4", "accent": "" /* "" = theme accent */,
            "eyebrow": "...", "title": "line\n*accent word*", "lead": "...", "cta1": "...", "image": "/img/...", "images": ["/img/..."] },
          "overrides": { /* only what the user changed */ } }
      ]
    }
  },
  "notes": { "general": "free text", "byLayout": { "L02": "..." } },
  "aiRequests": [ { "at": "ISO", "layoutId": "L02", "page": "home", "sectionId": "...", "prompt": "user sentence",
                    "status": "applied | partial | pending", "actions": ["what was applied"], "unmatched": ["parts not applied"] } ],
  "assets": { "imageBase": "/img/ (= starcore/public/img)", "backgrounds": { "p1": "/backgrounds/pixel-1-gem.html?embed", "...": "..." } },
  "editorState": { "cur": "L02", "layouts": { "L01": { /* raw editable data for every layout, used to restore the editor */ } } }
}
```

Conventions: in text props, `\n` is a line break and `*word*` is the mint highlight (`<em>` on the site).
Image paths are site paths (`/img/...`, the same ones the Express server serves from `public/`).
`bg` keys map to `backgrounds/pixel-N-*.html?embed`, which runs full-bleed behind the section.

**For Claude / the build session:** read `selected`. If it is null, read `shortlist` and `current`. Then implement `layout.pages.*`
in order, using `props`. Handle `aiRequests` with `status` `pending` or `partial`. Each one is a sentence the user typed
that the local parser couldn't fully apply.
