# Future Traveler View

See what the Future Traveler sees. Put on his red hat in front of your camera and HAX's goggles go on: every piece of the page shows how it is made and who made it. Take the hat off and they come off. Pulled-down goggles, or any glasses you teach it, work too.

Two opt-in looks:

- **Pixel Future Traveler**: your face as pixel art in the `rpg-character` style, traced from your own face under his helmet, talking and blinking when you do.
- **Era scene**: you are cut out of your room and stood in an animated scene from the era you pick, with that era's own chrome over the view.

Open it: https://haxtheweb.github.io/art/haxtheweb/future-traveler-view/ (`?look=pixel`, `?scene=era`, or both).

The page is a thin shell around the [`future-traveler-ar`](https://github.com/haxtheweb/webcomponents/tree/master/elements/future-traveler-ar) element, loaded from the HAX CDN, so it always runs the released element. Camera frames stay in the browser. Face tracking is MediaPipe (Apache-2.0), loaded only when you press start.

`media/future-traveler-view-still.png` shows six of the era scenes with the Future Traveler icon of each era. It was rendered from the element's own scene and icon code, with no camera image in it.
