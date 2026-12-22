# VibeLink carousels

Four carousel templates, 1080 × 1350, built from VibeLink's own posts: the real logo, Archivo Black headlines, club crests, event flyers, club photos and app screens.

## Which one to use

| You have | Use | Slides |
|---|---|---|
| Two to four events this week | **Popular this week** | 6 |
| One club to introduce | **Club spotlight** | 5 |
| One internship to fill | **Internship drop** | 6 |
| Good photos of a club at work | **Inside the club** | 5 |

The slides are filled in with content from past VibeLink posts so you can judge the finished look. Replace all of it before posting: those events are over.

## Rules for every slide

- **Ten words or fewer** in the headline. One idea per slide. Put the detail in the caption.
- **Logo top left**, always, 212px wide. `logo-dark.png` on light grounds, `logo-light.png` on dark and coloured grounds. Never redraw or recolour the wings.
- **Something real on every slide where you can:** a flyer, a crest, a photo, an app screen. No drawn characters.
- **Text never sits on a face, a flyer or a phone.** Let the art run off the slide edge instead of shrinking it.
- **One accent phrase** in the headline. Blue gradient on light, `sky` on royal, `um-orange-bright` on dark or green.
- **The last slide shows the app**, both store badges and what to do. The button in the app says "Apply", so say "apply".
- **Invent nothing.** Dates, rooms, pay and club facts come from the club or the employer.

## Type

Archivo at normal width, weight 900, tracking -0.045em. Hooks 140 to 230px, other headlines 96 to 136px. Support text is weight 500 at 38px or larger.

## Grounds

- `vl-light`: white into pale blue with two soft glows. Closing slides.
- `vl-blue`: royal with a light bloom top left. Internships.
- `vl-dark`: near black with a blue glow. Photo sets.
- Event slides take their ground from the flyer, so each swipe changes colour.

## Making a new one

Edit the words and image names in `templates/carousels/build.mjs`, put the new images in `samples/`, and run `node build.mjs`. It writes every slide as a PNG and warns when a headline runs off the slide. Or lay the finished PNGs under your own file in Canva or Figma and match them.

Photos show real students. Check that the club is happy with a photo before it goes out. Emoji are Microsoft Fluent Emoji (MIT licence). Archivo is under the Open Font License.
