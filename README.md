# hirt.it

Personal website of Adrian Hirt, built with Jekyll and a small custom theme ("Contours").

## Editing content

| What | Where |
|---|---|
| Home page text and the four intro blocks | `_pages/about.md` |
| Projects (one file each, ordered by `orderkey`) | `_projects/*.md` |
| CV | `_data/cv.yml` |
| Theses and classes | `_data/studies.yml` |
| Exam notes, summaries and tools | `_data/resources.yml` (PDFs live in `files/`) |
| Header navigation | `_data/navigation.yml` |

Project front matter: `title`, `excerpt` (list text), `tagline` (one line for the home page and page header), `daterange`, `orderkey`, `status` (`Active` or `Done`), `kind`, `group` (`side` or `eth`, used by the filter), `tags`, `image` (card image), `links`.

## Theme

- `_layouts/`: `default` (shell), `home`, `page` (all other pages), `project`
- `_includes/contour-head.html`: header with the animated contour map (`size`: `hero` or `band`; `seed` changes the terrain)
- `_sass/`: tokens, base, header, layout, components, prose
- `assets/js/contours.js`: the contour animation (no dependencies, respects reduced motion)
- `assets/js/site.js`: project filter and MSc/BSc toggle (everything works without JS)

## Running locally

```
bundle install
bundle exec jekyll serve
```
