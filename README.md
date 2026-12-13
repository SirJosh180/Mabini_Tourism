# Visit Mabini, Batangas

A tourism website for Mabini, Batangas and the Anilao coast, with a built-in content manager (CMS). It has sections for destinations, resorts, hotels, activities and announcements.

## Features

- Blue, responsive one-page site that works in light and dark mode
- Illustrated coastal hero scene and a search box that covers every section
- Announcements bar ("Latest") plus a full announcements list with pinned items
- Cards for destinations, resorts, hotels and activities, with location, rate, contact, tags and a "Featured" flag
- "Getting to Mabini" travel section
- **Admin / CMS** at `index.html#admin`: add, edit and delete entries in every section, upload photos or pick a built-in cover illustration, and feature or pin items

## Project structure

```
index.html       The whole site: HTML, CSS and JavaScript in one file
logo.png         Seal of the Municipality of Mabini (used with permission)
data/seed.json   Starter content (sample entries), grouped by collection
```

## Running it

Open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## About the CMS backend

The site was first published as a Claude artifact. There, saved content lives in the artifact's database (`claude.use("db")`) and photos in its asset store (`claude.use("assets")`). Only the site's editors can write.

Hosted anywhere else, those services aren't available, so the page falls back to the sample content built into `index.html`. The Admin panel still works in **preview mode**: changes show on screen but aren't saved. To make the CMS save content on your own hosting, replace the `db` and `assets` calls near the end of the script with a backend such as Supabase or Firebase. The data shape is the one in `data/seed.json`.

### Data model

There are five collections: `destinations`, `resorts`, `hotels`, `activities` and `announcements`. Each document has these fields:

| Field | Used for |
|---|---|
| `title` | Name or headline (required) |
| `place` | Barangay or location; the category for announcements |
| `body` | Description |
| `price` | Rate or starting price (resorts, hotels, activities) |
| `contact` | Phone or email (resorts, hotels) |
| `dur` | Duration (activities) |
| `date` | `YYYY-MM-DD` (announcements) |
| `tags` | Array of highlights or amenities |
| `art` | Built-in cover: `reef`, `beach`, `pool`, `room`, `boat`, `mountain`, `church` |
| `img` | Uploaded photo id (optional) |
| `featured` | Featured listing or pinned announcement |
| `sample` | `true` on starter entries; it's cleared when an entry is re-saved |

## Content note

The resorts, hotels, prices, phone numbers and announcements in the starter data are **samples**. Replace them with real information before you launch. Destination descriptions and travel times are general and should be checked against the Mabini tourism office's information.
