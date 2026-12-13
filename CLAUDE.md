# DANalytics.tech

App kind: Shared (a public static website; it holds no user data).

In this project, plain HTML/CSS/JS instead of the house R/Shiny layout: it's a
static site served by Netlify, with no build step and no packages.

## What this is

The home page at https://danalytics.tech for Dan's free apps. Playful sister
site to the professional consulting site danalyticsenv.com (Hugo, serif,
repo `~/Projects/GitHub/danalyticsenv-site`). Keep the two related but distinct:
this one uses Montserrat, rounded cards and a little motion.

## Decisions

- Domain registered at Squarespace; DNS records live there. Hosting: Netlify (free), deployed from GitHub repo `DANalytics-env/danalytics-tech` (private).
- Apps shown: Chain Gang (Live, https://chaingang.danalytics.tech), Tally, Jarvis, Tableshed (In the workshop, no links yet).
- Idea form: Netlify Forms, form name `ideas`, hidden `subject` = `[DANalytics.tech] Idea`. Email address set only in the Netlify dashboard, never in code.
- No trackers, cookies, ads or outside requests. Fonts and images are local.
- Brand: DANalytics colors and rules from `~/Projects/DANalytics-standards`. Gold only for the live-app count and the Send button.
- The story section is a DRAFT for Dan to rewrite.
