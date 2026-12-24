# Stobite Chords

A song library with number / solfa / letter chord charts, for keys and bass. It's plain HTML, CSS and JS, with no build step.

## Run it locally

```
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Put it on your phone

Host the folder on any static host, for example Netlify Drop (drag the folder onto app.netlify.com/drop), GitHub Pages or Cloudflare Pages. Open the URL on your phone and choose **Add to Home Screen**. It then works offline like an app.

Without a team, each device keeps its own library. Use **Share** to move songs between people or devices.

## Publishing an update

Type `rebuild-chords` in Terminal. It checks the code, bumps the version (shown at the bottom of Settings), commits, does a plain push to GitHub and waits until the live site has it. `rebuild-chords "what changed"` adds your own message; `rebuild-chords same` publishes without bumping the version.

## Team sync (Supabase)

Settings → Team → **Create a team** gives a code and an invite link. Everyone in the team shares one library and one set of setlists, and changes show up live on every device. Each device also keeps a copy, so it works offline and syncs when it's back online. When two people edit the same song, the newest edit wins.

- `config.js` holds the Supabase project URL and the publishable (anon) key. Both are safe to publish.
- `supabase/schema.sql` creates the tables, the security rules (only team members can read or write a team's songs) and the create/join functions. Run it in the Supabase SQL Editor.
- Anonymous sign-ins must be switched on (Authentication → Sign In / Providers).

## Layout

- Phones: bottom bar = Songs, Artists, **+** (new song), Setlists, Singers. Settings is the cog at the top right.
- Computers: sidebar with the same pages plus Settings.
- Settings is in sections: Team, Appearance, Preferences, Library (share, import, restore, recently deleted).

## Features

- Songs with key, tempo, time signature, tags and notes. You can search, filter by tag, sort, and mark favourites (star), then filter by Favorites.
- Chords as numbers, sol-fa (do di re mo mi fa fi so zi la to ti by default, editable) or letters. Special names can have their own sol-fa name.
- My key (Settings): pick a key, e.g. F, and every song shows in it for you only, so tapping a chord shows it in F. Any song can have its own key.
- Tap any chord to see its letter name and notes on a keyboard, in the key being played.
- Three keys per song: the original, the key the band plays it in (set on the song, or per setlist), and your own transposition (just for you, on your device). Tap the key card to flip to the original; tap again to flip back.
- Song bar order: Full screen, text size, Transpose, Keys / Bass / Lyrics, then 1 2 3 / do re mi / C D E. On a phone everything except Full screen is behind **View**, which is also in the full screen bar (with Columns). Your default view is set in Settings.
- YouTube link on each song (a Listen button plays it in the app; with no link it searches YouTube for the song).
- Handwritten chord numbers: if the printed words have chord numbers written above them in pen, the scan finds each number (a small handwriting-recognition model in digit-model.js reads them on your device), places it over the word it was written above, and puts a loose "Intro" note into an Intro block. iPhone HEIC photos work on computers too. Always check the result against the page: where a number crosses a printed word, that word can be misread.
- Scan your paper folder: Settings → Library → Scan pages. Choose many photos at once; each is read, then you check the titles, artist, key and words (pages without a title join the song above) and add them all in one tap, tagged Needs chords.
- **Needs chords**, **Needs lyrics** and **Needs BPM** are automatic: a song with no chords, no words or no tempo shows that tag and appears under that filter. Add the missing part, save, and the tag goes away by itself.
- New songs start with no key (**Not set**) and show **Needs key** until one is picked. Songs from Find songs and scanned pages with no key read start the same way. Letter chords (G, Em) need the key before saving, since they are turned into numbers from it. With no key, numbers and sol-fa show as normal; Letters view asks for the key.
- **Full screen columns**: in Full screen, the Columns button (Auto, 1, 2, 3) splits a long song side by side: verses (and the intro) first, then chorus, bridge, tag and the rest, each part shown once, shared out evenly between the columns. Auto uses 2 columns on an iPad or laptop held landscape and 3 on very wide screens.
- Find lyrics online: type the title and artist and tap **Find lyrics online** (free public service, LRCLIB). With an artist picked, only that artist's songs are listed (studio version first); if there are none, it asks before showing other artists. Plain lyrics are split into Intro / Verse / Pre-Chorus / Chorus / Bridge / Tag by spotting which parts come back and where.
- On an artist page, **Find songs** lists that artist's real releases from **Apple Music and Deezer** together (one per song, the studio version when there is one). Deezer is strong on African gospel catalogues. Tick the ones to add: the lyrics come with them from LRCLIB (exact recording first, then a wider search for the same title and artist). Songs already in your library are never overwritten.
- Each song can also have any number of featured artists (Featuring, in the editor). The song shows under both artists and reads "Main artist ft. First, Second". Artists are shared items (name + portrait you choose). Pick one from a list when adding a song, or add a new one, so names are always spelled the same. With a team they are shared with everyone. Renaming an artist renames them on all their songs. The Artists tab lists them all, with their songs.
- Nothing is lost: deleted songs, setlists and artists go to Settings → Recently deleted and can be restored for the whole team. A device can never delete by itself: only what you delete on purpose is sent. The database keeps a history of every change (supabase/schema.sql update 7).
- Admin audit: Settings → Preferences → Audit (admin password) lists every song with who last edited it and when. Tap a song to see every earlier version, who made it and what changed, and restore any of them for the whole team (needs supabase/schema.sql updates 7 and 8).
- Artist photos are protected: a blank photo can't overwrite one by accident (the database keeps the old photo unless you removed it on purpose), and a device that still has the photo sends it back to the team.
- Lost the team code? Settings → Team → Find our team (admin password) lists every team with its code.
- Delete a song from its page, or tap **Select** on the Songs page to add several songs to a setlist, tag them together or delete them (each with Undo).
- Keys, Bass (bass note only) or Lyrics-only view.
- Song page: star, **More** (add to setlist, share, print, delete or take out of the setlist) and Edit. In a setlist, full screen has Previous and Next buttons.
- The editor asks for title, artist, key and lyrics; the rest is under **More details**.
- Typing in the song editor is kept as a draft on the device until you tap Save.
- The next service's setlist sits at the top of the Songs page.
- **Singers** (its own tab): each person's highest comfortable note, picked on a piano that plays (it can be left out and added later; the database stores 0 for that). Tap a person to see their saved or best key for every song, and tap a song to practise it as them. The leader links each team login to a singer (singer page → Choose login; members can tap This is me), so their songs open with their own key; a login with the same name as a singer is matched by itself. Linking needs supabase/schema.sql update 11. In the song editor, **Highest notes** takes the top note of each part (C4 = middle C); they move with the key, the short way round. Pick who's singing in a setlist (all songs or one song) and each song says Comfortable, Will strain (1–2 half steps over) or Too high (3 or more), with a key that fits. Any part can be sung an octave lower, on the song or just for one setlist. **Who can sing it?** (song page → More) shows every singer. Shared with the team after supabase/schema.sql update 10.
- **Singer** (button on the song page): singing practice. Big words, the singer's best key, and a soft piano for each chord. Tap Next and Previous (→ / ←), any chord, or any row to carry on from there. Lines marked x2 come round twice; go-back arrows are not followed. A singer's saved key is stored with the song (`peaks.keys`) and shared with the team; setlists show it. (Playing along to the BPM was in version 77 and taken out for now; see commit 374758c.)
- **Send as message** gives a setlist in plain words (songs, order, key and bpm).
- Setlists with a date, notes and a key per song. A setlist opens as a clean list; **Edit** shows the controls, **Done** hides them. **Split Worship / Praise** puts the songs under two headings; move a song across with its button or the arrows. Swipe or use the ←/→ keys to move between songs.
- Full screen with a play button for auto-scroll (speed set in Settings, adjustable while scrolling), and a metronome with a click or a flash only.
- Tap tempo, colour-coded sections, a summary of the chords used, and print.
- Light and dark themes. The screen stays on while a song is open.
- Share a song, a setlist or the whole library as a file, as text or as a link.

Keyboard: Space = scroll, ←/→ = next/previous song in a setlist, M = metronome, F = stage mode, +/− = text size, E = edit.

## Chart format

- Inline: `[1]Jesus is the [7]answer`
- Or chords on the line above, lined up with spaces
- The band's chord language: a plain 2, 3 or 6 is minor, 7 is diminished, and special names such as 4m, 1♯ (6 made major), 4♯ (2 made major), 5♯ (3 made major) and 6♯ (2 with a raised 5th) are set in Settings → Chord language (password-locked, shared with the team).
- Numbers `1`–`7`, with `m`, `7`, `sus4`, `+`/`aug`, `°`/`dim` and so on. Flats and sharps go before or after the number (`♭7`, `6♭`, `5♯`). Typing `flat` or `sharp` turns into ♭ / ♯. Use a slash for the bass note (`1/5`, `♭7/5`).
- A quick run of chords joined with dashes, e.g. `[1-2-3]`, shows as separate chords, all the same small size (each one can be tapped).
- `maj` after any number is the major chord of that note (`3maj`), `min` the minor chord (`1min`). Capitals, `major` / `minor` and a space before it (`3 maj`) all work, and so do sus chords (`5sus4`, `6sus2`).
- Slash chords are chord / bass (`1/3`). If the chord type is on the second number, that one is the chord and the first is the bass: `5#/3maj` = 3 major with 5♯ in the bass.
- Go back arrow: `@A` at the end of a line marks where to go back to, `↩A` at the end of a line is where the arrow starts (editor buttons **@ Back here** gives the next free letter, **↩ Go back** takes the nearest @ letter above). The arrow curves down the left, start of line to start of line (over the coloured edge, no extra indent), and can go into another part. `↩` with no letter goes to the top of that part. Hidden in the Lyrics view.
- Artist boxes open a searchable list (type a few letters, Enter picks the top one), with the 6 most used artists first; a name that isn't there can be added from the search.
- `x2` / `(x2)` / `×2` at the end of a line shows as a small tag. Lines are never merged.
- Letter chords (`G`, `C/E`) are converted to numbers using the song key when you save.
- Section lines: `Verse 1`, `Chorus`, `Bridge`, `{Anything}`, or your own in angle brackets such as `<Way Maker>` (each gets its own colour, like a verse or chorus). A line starting with `#` is a note.

## Files

- `app.js`: the app
- `songs.js`: the starter hymns (public domain only)
- `styles.css`, `sw.js` (offline cache), `manifest.webmanifest`
