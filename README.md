# Margazhi walk

A watercolour walk through Andal's thirty Tiruppavai pasurams. Plain HTML, CSS and JavaScript with no build step.

## Run it

    npx serve .

Open the address it prints. Opening index.html directly also works, but the recordings then appear as links because YouTube needs a web address.

## Put it online

    npx vercel

Run it in this folder and accept the defaults. There is no framework and no build command.

## Autoplay

Each recording starts by itself. Browsers block sound until the visitor first taps or presses a key, so on arrival the first tap anywhere starts it.

## Look ahead

Add `#preview` to the address to open all thirty stops. Anyone who knows it can use it too.

## Change things

- `data.js`: the first day of Margazhi (`START`, update it each year), YouTube ids, Tamil text, IAST, meanings
- `activities.js`: the special stops, their steps and sounds
- `paint.js`: everything painted, one function per stop in `TILES`
- `app.js`: walking, daily unlocking, saved progress

Progress is saved in each visitor's own browser.

The introduction opens on a first visit and from the About button after that. Its text is in `index.html`.

## Credits

- Recordings play from Devotional TV's own YouTube uploads
- English summaries and the introduction are condensed from the Thiruppavai commentary of Srimath Andavan Sri Gopaladesika Mahadesikan, translated by C.G. Balaji (sadagopan.org)
- IAST by Sunder Kidambi (prapatti.com), which writes ள as ḻ and ழ as z
- Fonts: Kavivanar and Tiro Tamil (SIL Open Font License)
- Tiruppavai: Andal, in the public domain. Published editions differ slightly in wording and in how words are joined.
