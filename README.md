# Ali Moiez, portfolio

Source of <https://alimoiez22.github.io/>, hosted on GitHub Pages.

- `src/data.js`: all the content: projects, certificates, experience and the tool list
- `src/build.mjs`: builds every page from `src/` (home, About, Skills, Certificates, the three project areas, the final-year project page, and the case studies in `work/`)
- `src/signature.json`: the name on the home page as an SVG path, made from the Mrs Saint Delafield font (SIL Open Font License, `src/signature-font-OFL.txt`)
- `style.css`, `DESIGN.md`: styles and the design plan
- `assets/`: pictures, logos, tool logos and the script
- `Ali_Moiez_Data_Engineer_CV.pdf`: CV, printed from `src/cv.html`

To change the site, edit `src/` and run `npm run build` (Node 18 or later, no packages needed). The built pages are plain HTML.

Tool logos come from [Simple Icons](https://simpleicons.org) (CC0) and [Devicon](https://devicon.dev) (MIT); their licences are in `assets/tools/`. Power BI, Excel, Tableau, Microsoft Fabric, Looker Studio, XGBoost, LightGBM, PostGIS and MobilityDB are simple drawn marks, not the official logos. All logos belong to their owners.

Comments marked `PLACEHOLDER FOR ALI` are for text only Ali can write. The site was built and its text drafted with Claude Code.
