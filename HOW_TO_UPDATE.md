# How to update your website (pa79.github.io)

You never need to install anything. Everything is done on github.com in your browser.
After each change, the site republishes by itself in about 2 minutes.

## 1. Change text (news, papers, awards, teaching, projects, anything)

1. Open https://github.com/pa79/pa79.github.io/blob/main/src/content.js
2. Click the pencil icon (top right of the file) to edit.
3. Edit the text. Each section is labeled, for example `NEWS`, `RESEARCH`, `AWARDS`.
4. Click **Commit changes**, then **Commit changes** again.
5. Open the **Actions** tab of the repo. When the newest run shows a green check, the site is live.
   Refresh https://pa79.github.io (use a private window if you still see the old version).

### Common edits

| You want to | Do this in `src/content.js` |
|---|---|
| Add news | Copy a line in `news` and put the new one at the **top** |
| A paper got accepted | In `papers`, change its `type` to `'publication'` and update `status` |
| Add a new paper | Copy a `{ ... },` block in `papers`, paste, and edit |
| Add an award | Add a line at the top of `awards` |
| Change the job-market line | Edit `jobMarket` in `profile` (use `''` to hide it) |
| Update the numbers on the photo | Edit `stats` in `profile` |
| Change the date in the footer | Edit `lastUpdated` in `site` |
| Edit My Story | Edit the chapters in `story` (and the numbers in `storyIntro`) |
| Add a story photo | Upload the photo to `public/story/`, then add `{ src: '/story/name.jpg', caption: '...' }` to that chapter's `photos` |

Paper `type` options are `'jmp'`, `'publication'`, `'review'`, `'working'`, `'progress'`, `'presentation'`.

### If something goes wrong

A typo (a missing quote or comma) makes the build fail with a red X in **Actions**.
**Your live site is not affected.** The old version stays online. Open the file, fix the typo, and commit again.
The red X's log says the line number of the problem.

Tip: if your text has an apostrophe, wrap it in double quotes, e.g. `"Florida's citrus"`.

## 2. Replace a CV or resume

1. Open https://github.com/pa79/pa79.github.io/tree/main/public/cv
2. Click **Add file > Upload files**.
3. Upload your new PDF with **exactly the same file name**:
   - `Prabin_Adhikari_Academic_CV.pdf`
   - `Prabin_Adhikari_Industry_Resume.pdf`
4. Commit. Every CV button on the site now points to the new file.

The editable sources are in Dropbox,
`Academic Job Search Prabin/Prabin_Adhikari_Application Packets/Website_CVs/`.
The web academic CV leaves out the reference contact table (it says "Available upon request")
because the site is public.

## 3. Replace your photo

Photos from the internet: only use ones you are allowed to reuse (for example Wikimedia Commons),
and keep their `credit` line. Most images found on Google are copyrighted.

Tip for story photos: resize them to about 1400 px wide first, and remove the location data
(on iPhone, tap Options > turn off Location before sharing).


Upload a new image to `public/` named `profile.jpg` (Add file > Upload files).

## For a preview on your own computer (optional)

```
cd ~/pa79.github.io
npm install
npm run dev
```
Then open the address it prints. Pushing to `main` publishes.
