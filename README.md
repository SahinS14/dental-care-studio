# The Dental Care Studio

A responsive, single-page React and TypeScript website for Dr. Akansha D. Tilokani’s clinic in Bhubaneswar. The application, fonts, photography and three silent films are served locally. The founder portrait, clinic logo, studio footage and stills from the reels are from the clinic. The tooth and orchid composition, the four treatment illustrations, the surrounding smile imagery and the mother and daughter in the invitation are AI-generated campaign visuals. They do not depict patients of the practice.

## Visuals and motion

The opening scene uses independently animated layers of enamel, flowers, silk and petals. Scrolling through the scene opens the studio film. Four moving photographs introduce a sequence of treatments, each with its own artwork and consultation link. The clinic's reels appear in the studio journal, with silent four-second previews on hover or when in view on touch devices.

The scroll timelines live in `src/choreography.ts`. GSAP ScrollTrigger controls the scene changes and Lenis smooths desktop wheel scrolling. Touch scrolling is native. A reduced-motion preference disables the animated scenes and previews and shows the full content in reading order. The treatment chapters also stack on short or very narrow screens. The artwork and clinic photographs are under `public/art/` and `public/images/`.

## Run and publish

Use Node 22.12 or newer and npm. Run `npm ci`, then `npm run dev` to start the development server. Run `npm run build` to type-check and create the static site in `dist/`. Publish the contents of that directory at the root of a static HTTPS site. The server should serve MP4 files with the `video/mp4` media type and support byte ranges for seeking. Use `npm run preview` to inspect a local production build.

Run `npm test` with Google Chrome installed to build the site and check the navigation, films, mobile gallery, reduced-motion experience and appointment flow. The tests intercept the WhatsApp handoff. They do not send messages or place calls.

## Studio films

| Section                   | Original Instagram reel                                   | Local name under `public/films/` |
| ------------------------- | --------------------------------------------------------- | -------------------------------- |
| Inside the studio         | [Feature](https://www.instagram.com/reel/DhcSkXxRSMP/)    | `studio.mp4`                     |
| Opening our doors         | [Opening](https://www.instagram.com/reel/DhZ0e97REFI/)    | `opening.mp4`                    |
| Building the studio       | [Renovation](https://www.instagram.com/reel/DhUjw2MMKee/) | `transformation.mp4`             |
| Unboxing with Dr. Akansha | [Unboxing](https://www.instagram.com/reel/DhHpL5NxgA_/)   | `unboxing.mp4`                   |

To activate the fourth film, add the clinic’s cleared vertical MP4 as `public/films/unboxing.mp4`, then rebuild and redeploy. The site checks for a video response on load. The existing cover stays in place and the play button replaces “Coming soon” automatically. The duration label is set to 00:45. Update it in `src/studio.ts` if the cut changes.

## Contact and appointments

The booking dialog offers calls to both supplied numbers or opens a WhatsApp draft to the first number. The clinic confirms the visit in conversation. The site does not reserve time slots, collect patient records or store booking data. Verify WhatsApp access on +91 93489 27879 and check the directions destination before publishing.

The contact links, treatments, gallery and navigation live in `src/studio.ts`. The displayed address and founder biography are in `src/main.tsx`. Keep the search description and structured data in `index.html` in sync when updating clinic information.

## Design references

[Aventura Dental Arts](https://aventuradentalarts.com/) and [Allure Dental](https://www.allure.ua/en) informed the editorial typography, scroll-linked film and treatment transitions. No source code or imagery from either reference is included.
