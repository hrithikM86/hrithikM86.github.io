# Hrithik Mhatre — Personal Portfolio

A static portfolio at https://hrithikM86.github.io/, using the visual theme of [Ryan Fitzgerald's DevPortfolio](https://github.com/RyanFitzgerald/devportfolio). The theme's MIT notice is retained in LICENSE-DevPortfolio.md. No build step is needed.

## Content and layout

The introduction retains the original portrait, three affiliation logos, name, and institution lines. A full-screen introduction leads into Education, Publications, Work Experience, Research Projects, and Extracurricular.

Research Projects combines all previous research, technical projects, and international experience. The first two entries are Forecasting the Real World with AI Agents and Error Propagation and Recovery in Multi-Agent Systems, transcribed from the supplied research screenshot. The remaining original entries and their links are preserved. Achievements, competitions, leadership, skills and courses, and activities remain separate subsections within Extracurricular.

Edit index.html for content, styles.css for the theme, and script.js for active section navigation, legacy anchors, and printing. All content and disclosures work without JavaScript. The IBM Plex Mono font loads from Google Fonts, with a monospace fallback.

## Preview and publish

Run `python3 -m http.server 8000` from this directory to preview. GitHub Pages serves the repository root on the publishing branch; .nojekyll keeps the files static. The layout adapts to mobile screens, supports keyboard navigation and reduced motion, and expands all entries for printing.
