/**
 * Values Base UI takes as JavaScript numbers, so they can't be theme.css tokens. Components import them from here rather
 * than repeating a number, so each stays the same across the library. A pixel value repeats a theme step, named below.
 */

/** How long the pointer rests on a trigger before a hover popup opens, such as a tooltip or a link preview, in ms. */
export const hoverOpenDelay = 300;

/** The gap between a trigger and a small popup (a menu, a select's list, a tooltip), in px: the theme's spacing-1. */
export const popupOffset = 4;

/** The gap between a trigger and a popover, which holds a panel of content, in px: the theme's spacing-2. */
export const panelPopupOffset = 8;
