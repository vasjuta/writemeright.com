# writemeright.com

A static site: plain HTML, one stylesheet, one small script. There is no build step. What is on `main` is what is on https://writemeright.com.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Front page |
| `work.html`, `career.html`, `sports.html`, `writing.html`, `contact.html` | One file per tab |
| `lessons.html` | 23 lessons, linked from Career |
| `404.html` | Shown for a wrong address |
| `style.css` | All colours are at the top, under `:root` |
| `site.js` | Fade-in, side menu marker, 1,000 lb calculator, contact form |
| `stamp.sh` | Run after changing `style.css` or `site.js`, see below |
| `img/`, `video/`, `fonts/` | Media. `img/posts/` has the pictures on the Writing page, 480 by 320 |
| `sitemap.xml`, `robots.txt` | The page list for search engines. Add new pages to the sitemap. |
| `google4d8f426a435bd977.html` | Proves to Google Search Console that the site is yours. Do not delete it. |
| `CNAME` | The domain name. Do not delete it. |

The top menu is repeated in every page. To add a tab, change it in all of them.

## Contact form

The form opens the visitor's email app with the message filled in. The address is in the form's `action` in `contact.html`.

## Making a change

```sh
git switch -c new-photo
python3 -m http.server      # preview on http://localhost:8000
git commit -am "New photo on the front page"
git push -u origin new-photo
```

If you changed `style.css` or `site.js`, run `./stamp.sh` before the commit. It updates the version in their links on every page, so visitors who have been here before get the new file.

Open a pull request and merge it. GitHub Pages puts `main` online by itself, usually within a couple of minutes. To undo a change, revert its pull request.

## Adding a video

Phone videos are large and carry location data. This makes a small one without sound or metadata, and a still to show before it plays:

```sh
ffmpeg -i input.mp4 -an -map_metadata -1 -vf "scale=480:-2" -c:v libx264 -crf 25 -pix_fmt yuv420p -movflags +faststart video/name.mp4
ffmpeg -ss 2 -i input.mp4 -frames:v 1 -vf "scale=480:-2" video/name.jpg
```

```html
<figure><video controls muted playsinline preload="none" poster="video/name.jpg" src="video/name.mp4"></video></figure>
```

Keep videos to a few megabytes. GitHub refuses files over 100 MB, and a published site may be up to 1 GB. Longer videos belong on YouTube, with a link from here.

## Visitor count

Visits are counted by GoatCounter, without cookies, and shown at https://vasjuta.goatcounter.com. The script is the last line of `<head>` on every page except `404.html`; a new page needs it too, and its own `canonical` link.

## This repository is public

Anyone can read it, including its history. Only people with write access can change it. Never commit passwords, keys, private documents or original photos with location data.
