/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */

/**
 * The HAX network bar comes from the platform: site.json's theme variable
 * network: "hax" puts it above the theme (a static build draws it into each
 * page), it finds Art from the page's address, and glossy-portfolio-theme's
 * header sits under it (--haxcms-top-offset).
 *
 * The goggles stay here: the bar's "Contribute with the goggles" in Merlin,
 * Merlin's developer list and ?goggles= links put them on right here, over
 * the art. Their code loads the first time they go on.
 */
// the goggles on this site (older HAX builds without siteGoggles skip it)
import("@haxtheweb/haxcms-elements/lib/core/ui/haxcms-goggles-site.js")
  .then((m) => {
    if (m && typeof m.siteGoggles === "function") {
      m.siteGoggles();
    }
  })
  .catch(() => {});
