# Fox Calculator

A static web helper for Faux Hollows, a mini-game in Final Fantasy XIV, hosted on GitHub Pages. Based on the cells you mark on the board, it works out where swords, the box, and Faux Commander can be, and recommends the panels least likely to turn up empty — the positions where swords, the box, and Faux Commander add up most often in the source data.

Online: <https://leejswit-hcn.github.io/foxcalculator/>

[简体中文](README.md) · [Gameplay rules on ConsoleGamesWiki](https://ffxiv.consolegameswiki.com/wiki/Faux_Hollows)

![Screenshot](img/screenshot.png)

## Design Notes

### Data Model

The source data has 16 sets across four pattern groups, A to D, and four orientations: up, right, down, and left. Within a group, the four orientations only rotate the whole board. Faux Commander stays in the same position relative to the pattern, so the Faux Commander rules are written once per group. The five fixed cells change position with orientation, so each of the 16 patterns keeps its own list of fixed cells. Marking 2–3 fixed cells is usually enough to identify the pattern, and the remaining fixed cells are filled in automatically.

### Coordinate Convention

Cells have two numbering schemes. Page buttons use `11`–`66` (row × 10 + column), while rules use `A1`–`F6` labels fixed to the reference orientation. The two are converted back and forth for the current orientation. Rules only depend on positions relative to the pattern, so all four orientations share one rule table.

![Original IDs](md/buttonID.png)

![Rule IDs in the four orientations](md/sw_.png)

### Candidate Evaluation

Swords take 3×2 or 2×3, the box takes 2×2, and Faux Commander takes a single cell. The tool first drops placements that do not fit the cells already marked as fixed, sword, box, empty, or Faux Commander. It then pairs sword placements with box placements and keeps only pairs that do not overlap. A cell is a candidate as long as it appears in at least one surviving pair. Marking a Faux Commander you have seen narrows the candidates back from it. At most one Faux Commander cell can be marked, and it does not count toward the step count.

### Automatic Inference

Every board click recomputes the position. Determined positions are filled in automatically, cells that must be empty are flipped open, and automatic marks that no longer hold are withdrawn. The step count only counts the sword, box, and empty cells you mark yourself, up to 10 steps. Automatic marks do not count toward the step count.

Cells that can only be empty or Faux Commander show an empty / Faux Commander overlay icon, which only changes the display and is not a mark. Candidate rings are drawn on cells where swords and the box can fit: blue for swords, pink for the box, and a pink-to-blue gradient for both. In box mode with 1–3 cells already marked, blue rings are hidden. Once both swords and the box are determined, the tool draws the Faux Commander result from that pattern's rules.

For button meanings, icon colors, and panel-picking strategy, see "使用说明" on the right side of the page.

## Data Source and Feedback

Data source: [*绝杀宗长 Faux Hollows Foxes*](https://docs.qq.com/sheet/DS3dSWnlEdWZxWFls?tab=BB08J3), by 静坐听风语.

Feedback: [GitHub issue](https://github.com/LeeJSwit-HCN/foxcalculator/issues/new/choose).
