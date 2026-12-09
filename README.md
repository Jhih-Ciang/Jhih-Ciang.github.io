# Jhih-Ciang Wu’s academic website

This site uses Jekyll and the AcademicPages theme on GitHub Pages.

- Edit the homepage, CV, publications, teaching, lab, and life pages in [`_pages/`](_pages/).
- Edit the main navigation in [`_data/navigation.yml`](_data/navigation.yml).
- Update the author profile in [`_config.yml`](_config.yml).
- Name publication illustrations in [`images/publications/`](images/publications/) using `task_method.svg`, where `task` describes the research task and `method` is the method name or abbreviation. For example, use `scanpath_ROG.svg` for the ROG scanpath illustration.

With Ruby and Bundler installed, run `bundle install` and then
`bundle exec jekyll serve --config _config.yml,_config.dev.yml`.
Open `http://localhost:4000` to preview the site.
