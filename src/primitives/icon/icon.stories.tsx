import type { IconWeight } from "@phosphor-icons/react";
import { ArrowRightIcon, BellIcon, CheckCircleIcon, InfoIcon } from "@phosphor-icons/react/ssr";
import { useState, type CSSProperties } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import { Card } from "../card/card";
import { AppsIcon, BotIcon, ChatIcon, Icon, LabsIcon, MessagesIcon, type IconProps } from "./icon";

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4 text-ink-muted">
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="xs" /> Extra small
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="sm" /> Small
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="sm-md" /> Small–medium
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} /> Medium
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="lg" /> Large
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="xl" /> Extra large
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="2xl" /> 2XL
        </span>
        <span className="inline-flex items-center gap-2 text-heading">
          <Icon icon={InfoIcon} size="inherit" /> Inherit
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="ink" /> Ink
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="muted" /> Muted
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="info" /> Info
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="success" weight="bold" /> Success
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="warning" /> Warning
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="danger" /> Danger
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="accent" /> Accent
        </span>
      </div>
      <div className="flex max-w-16 items-center gap-2">
        <Icon icon={ArrowRightIcon} mirrored shrink={false} /> Mirrored
      </div>
    </div>
  ),
};

export const NotificationCount: Story = {
  render: () => (
    <div className="flex items-center gap-6 p-4">
      <Icon icon={BellIcon} badgeCount={0} />
      <Icon icon={BellIcon} badgeCount={2} />
      <Icon icon={BellIcon} badgeCount={24} />
      <Icon icon={BellIcon} badgeCount={120} />
    </div>
  ),
  play: async (page) => {
    for (const scale of ["1", "1.25", "1.5"]) {
      await page.evaluate((value) => document.documentElement.style.setProperty("--ui-text-scale", value), scale);
      for (const count of ["2", "24", "99+"]) {
        const fits = await page.getByText(count, { exact: true }).evaluate((text) => {
          const rect = text.parentElement!.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(text);
          return rect.height >= parseFloat(getComputedStyle(text).fontSize) && rect.width >= range.getBoundingClientRect().width;
        });
        if (!fits) throw new Error(`Count ${count} does not fit the badge at ${scale}× text size`);
      }
      const centered = await page.getByText("2", { exact: true }).evaluate(async (text) => {
        await document.fonts.ready;
        const box = text.getBoundingClientRect();
        const badge = text.parentElement!.getBoundingClientRect();
        const style = getComputedStyle(text);
        const canvas = document.createElement("canvas").getContext("2d")!;
        canvas.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const ink = canvas.measureText("2");
        const baselineMarker = document.createElement("span");
        baselineMarker.style.cssText = "display:inline-block;width:0;height:0";
        text.append(baselineMarker);
        const baseline = baselineMarker.getBoundingClientRect().top;
        baselineMarker.remove();
        const inkX = box.left + (ink.actualBoundingBoxRight - ink.actualBoundingBoxLeft) / 2;
        const inkY = baseline + (ink.actualBoundingBoxDescent - ink.actualBoundingBoxAscent) / 2;
        return badge.width === badge.height
          && Math.abs(inkX - (badge.left + badge.width / 2)) <= 1
          && Math.abs(inkY - (badge.top + badge.height / 2)) <= 1;
      });
      if (!centered) throw new Error(`Single digits must be centered in a circle at ${scale}× text size`);
    }
    await page.evaluate(() => document.documentElement.style.setProperty("--ui-text-scale", "1.5"));
  },
};

const iconWeights = ["thin", "light", "regular", "bold", "fill", "duotone"] as const satisfies readonly IconWeight[];

const productIcons = { Chat: ChatIcon, Bots: BotIcon, Messages: MessagesIcon, Apps: AppsIcon, Labs: LabsIcon };

export const ProductIconWeights: Story = {
  render: () => (
    <table className="text-center text-body">
      <caption className="pb-4 text-left text-heading font-semibold">Studio product icons</caption>
      <thead>
        <tr>
          <th scope="col" className="p-3 text-left">Product</th>
          <th scope="col" className="p-3 font-medium">Default</th>
          {iconWeights.map((weight) => <th key={weight} scope="col" className="p-3 font-medium">{weight}</th>)}
        </tr>
      </thead>
      <tbody>
        {Object.entries(productIcons).map(([product, glyph]) => (
          <tr key={product} className="border-t border-line">
            <th scope="row" className="p-3 text-left font-medium">{product}</th>
            <td className="p-3">
              <Icon icon={glyph} size="2xl" />
            </td>
            {iconWeights.map((weight) => (
              <td key={weight} className="p-3">
                <Icon icon={glyph} weight={weight} size="2xl" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="border-t border-line">
          <th scope="row" className="p-3 text-left font-medium">Standalone</th>
          <td colSpan={iconWeights.length + 1} className="p-3">
            <div className="flex items-center gap-2" data-standalone-defaults="">
              <BotIcon aria-hidden className="size-7" />
              <MessagesIcon aria-hidden className="size-7" />
            </div>
          </td>
        </tr>
      </tfoot>
    </table>
  ),
  play: async (page) => {
    const [bot, messages] = await page.locator("[data-standalone-defaults] svg").evaluateAll(
      (icons) => icons.map((icon) => icon.innerHTML),
    );
    for (const product of Object.keys(productIcons)) {
      const row = page.getByRole("row").filter({ has: page.getByRole("rowheader", { name: product, exact: true }) });
      const [defaultGlyph, ...glyphs] = await row.locator("svg").evaluateAll((icons) => icons.map((icon) => icon.innerHTML));
      if (new Set(glyphs).size !== iconWeights.length || glyphs.some((glyph) => !glyph.includes("<path"))) {
        throw new Error(`Expected six distinct ${product} glyph weights`);
      }
      if (defaultGlyph !== glyphs[iconWeights.indexOf("light")]) {
        throw new Error(`Expected ${product} to default to its light glyph`);
      }
      if ((product === "Bots" && bot !== defaultGlyph) || (product === "Messages" && messages !== defaultGlyph)) {
        throw new Error(`Expected standalone ${product} to default to its light glyph`);
      }
    }
  },
};

export const DiamondBot: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        {iconWeights.map((weight) => (
          <span key={weight} className="inline-flex items-center gap-2" data-bot-weight={weight}>
            <Icon icon={BotIcon} size="2xl" weight={weight} /> {weight}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-4" data-bot-examples>
        <Icon icon={BotIcon} size="lg" tone="muted" />
        <BotIcon
          alt="Diamond bot"
          data-bot-story
          size={16}
          color="inherit"
          weight="fill"
          mirrored
          className="shrink-0"
          style={{ "--bot-story-opacity": 0.75 } as CSSProperties}
        />
      </div>
    </div>
  ),
  play: async (page) => {
    const standalone = await page.locator("svg[data-bot-story]").evaluate((svg: SVGSVGElement) => ({
      title: svg.querySelector("title")?.textContent,
      width: svg.getAttribute("width"),
      viewBox: svg.getAttribute("viewBox"),
      fill: svg.getAttribute("fill"),
      transform: svg.getAttribute("transform"),
      paths: svg.querySelectorAll("path").length,
      className: svg.getAttribute("class"),
      color: svg.style.color,
      opacityToken: svg.style.getPropertyValue("--bot-story-opacity"),
    }));
    if (
      standalone.title !== "Diamond bot" || standalone.width !== "16" || standalone.viewBox !== "0 0 24 24" ||
      standalone.fill !== "none" || standalone.transform !== "scale(-1, 1)" ||
      standalone.paths !== 1 || standalone.className !== "shrink-0" ||
      standalone.color !== "inherit" || standalone.opacityToken !== "0.75"
    ) {
      throw new Error(`Unexpected standalone BotIcon: ${JSON.stringify(standalone)}`);
    }
    const wrapped = await page.locator('[data-bot-examples] svg[aria-hidden="true"]').evaluate((svg) => ({
      sized: svg.classList.contains("size-5"),
      muted: svg.classList.contains("text-ink-muted"),
      paths: svg.querySelectorAll("path").length,
    }));
    if (!wrapped.sized || !wrapped.muted || wrapped.paths !== 3) {
      throw new Error(`Unexpected wrapped BotIcon: ${JSON.stringify(wrapped)}`);
    }
    const strokeWidths = { thin: 0.75, light: 1.125, regular: 1.5, bold: 2.25, duotone: 1.5 };
    for (const [weight, strokeWidth] of Object.entries(strokeWidths)) {
      const outline = page.locator(`[data-bot-weight="${weight}"] path[stroke]`);
      const renderedWidth = await outline.evaluate((path: SVGPathElement) => {
        const matrix = path.getScreenCTM();
        const viewportMatrix = path.ownerSVGElement?.getScreenCTM();
        if (!matrix || !viewportMatrix) throw new Error("Bot outline has no rendered transform");
        return Number.parseFloat(getComputedStyle(path).strokeWidth) *
          Math.hypot(matrix.a, matrix.b) / Math.hypot(viewportMatrix.a, viewportMatrix.b);
      });
      if (!Number.isFinite(renderedWidth) || Math.abs(renderedWidth - strokeWidth) > 0.001) {
        throw new Error(`Unexpected BotIcon outline for ${weight}`);
      }
    }
    for (const [weight, width] of [["thin", "1"], ["bold", "2"]]) {
      const eyes = await page.locator(`[data-bot-weight="${weight}"] rect`).evaluateAll((rects) =>
        rects.map((rect) => rect.getAttribute("width"))
      );
      if (eyes.length !== 2 || eyes.some((eye) => eye !== width)) {
        throw new Error(`Unexpected BotIcon eyes for ${weight}`);
      }
    }
    const cutouts = await page.locator('[data-bot-weight="fill"] path').evaluate((path: SVGPathElement) =>
      path.isPointInFill(new DOMPoint(12, 12)) &&
      !path.isPointInFill(new DOMPoint(10, 12)) &&
      !path.isPointInFill(new DOMPoint(14, 12))
    );
    if (!cutouts) throw new Error("Filled BotIcon must have transparent eyes");
    if (await page.locator('[data-bot-weight="duotone"] path[fill]').first().getAttribute("opacity") !== "0.2") {
      throw new Error("Duotone BotIcon must have a translucent background");
    }
  },
};

const hoverOptions = [
  {
    label: "Chat", icon: ChatIcon,
    options: [
      { name: "Pop open", motion: "pop", description: "A note is lifted into place, then gently caught." },
      { name: "Typing", motion: "type", description: "Three dots take turns popping up." },
      { name: "New message", motion: "reply", description: "A little wind-up, toss, and catch delivers a note." },
    ],
  },
  {
    label: "Messages", icon: MessagesIcon,
    options: [
      { name: "Converse", motion: "converse", description: "The front bubble speaks; the rear bubble answers." },
      { name: "Reply Peek", motion: "peek", description: "The rear bubble peeks out and tucks back in." },
      { name: "Typing Dots", motion: "type", description: "Three dots ripple inside the front bubble." },
      { name: "Cascade Pop", motion: "cascade", description: "A springy hop passes from front to back." },
    ],
  },
  {
    label: "Bots", icon: BotIcon,
    options: [
      { name: "Curious eyes", motion: "look", description: "Looks right, then left, with a curious head tilt." },
      { name: "Happy spin", motion: "spin", description: "Winds up, spins, settles." },
      { name: "Excited", motion: "excited", description: "Bright eyes, two eager hops, little sparks." },
    ],
  },
  {
    label: "Apps", icon: AppsIcon,
    options: [
      { name: "Riffle", motion: "riffle", description: "Two hands split the deck and feed the halves together." },
      { name: "Deal", motion: "deal", description: "Gather a deck, then pass four cards clockwise, one at a time." },
      { name: "Fan", motion: "fan", description: "Gather a hand, spread it for a look, then tuck it closed." },
      { name: "Cut", motion: "cut", description: "Lift the top packet aside, put it underneath, and square the deck." },
    ],
  },
  {
    label: "Labs", icon: LabsIcon,
    options: [
      { name: "Bubble trail", motion: "bubble", description: "Give the flask a swish, then let the bubbles escape." },
      { name: "Boil over", motion: "brew", description: "Swirl the flask, then big bubbles float out and pop." },
      { name: "Cheers", motion: "cheers", description: "A little clink, with a spark at the rim." },
    ],
  },
] satisfies { label: string; icon: IconProps["icon"]; options: { name: string; motion: NonNullable<IconProps["hoverMotion"]>; description: string }[] }[];

export const HoverMotions: Story = {
  render: () => (
    <div className="mx-auto flex max-w-page flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-caption font-medium text-ink-muted">STUDIO / MOTION STUDIES</p>
        <h2 className="text-h2 font-semibold">A little more human.</h2>
        <p className="text-body text-ink-muted">Hover or Tab to try the greetings. Move away and return to replay.</p>
        <p className="text-caption text-ink-muted">The SVG parts move: cards deal, eyes react, bubbles escape. Enlarged and actual 16px rail size; Bot optical sizing is built into the shared glyph.</p>
      </div>
      {hoverOptions.map(({ label, icon, options }) => (
        <section key={label} className="flex flex-col gap-2" aria-label={`${label} hover options`}>
          <h3 className="text-title font-medium">{label}</h3>
          <div className={label === "Messages" ? "grid grid-cols-1 gap-3 sm:grid-cols-2" : "grid grid-cols-1 gap-3 sm:grid-cols-3"}>
            {options.map(({ name, motion, description }, index) => (
              <Card key={name}>
                <div className="flex flex-col gap-3 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-caption font-medium">{index + 1}. {name}</p>
                    <span className="text-micro text-ink-muted">Hover to play</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" size="lg" aria-label={`${label}: ${name} enlarged`}>
                      <Icon icon={icon} size="2xl" hoverMotion={motion} />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label={`${label}: ${name} rail size`}>
                      <Icon icon={icon} size="md" hoverMotion={motion} />
                    </Button>
                  </div>
                  <p className="text-caption text-ink-muted">{description}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}
      <p className="text-caption text-ink-muted">One-shot gestures · Keyboard friendly · Still with reduced motion · Production sidebar unchanged</p>
      <div className="flex items-center gap-3">
        <Button disabled variant="ghost" size="icon" aria-label="Disabled motion example">
          <Icon icon={ChatIcon} hoverMotion="pop" />
        </Button>
        <Button disabled variant="ghost" size="icon" aria-label="Disabled Messages motion example">
          <Icon icon={MessagesIcon} hoverMotion="converse" />
        </Button>
        <p className="text-caption text-ink-muted">Disabled controls stay still.</p>
      </div>
    </div>
  ),
  play: async (page) => {
    const running = () => page.locator("[data-hover-motion]").evaluateAll((icons) =>
      icons.flatMap((icon) => icon.getAnimations({ subtree: true })).filter((animation) => animation.playState === "running").length
    );
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.mouse.move(0, 0);
    if (await running()) throw new Error("Icons must be still at rest");
    for (const { label, options } of hoverOptions) {
      for (const { name, motion } of options) {
        const button = page.getByRole("button", { name: `${label}: ${name} rail size`, exact: true });
        await button.hover();
        if (!(await running())) throw new Error(`${label}: ${name} did not animate on hover`);
        if (label === "Apps") {
          const cardsMove = await button.locator("svg").evaluate((svg) => {
            const cards = [...svg.querySelectorAll("[data-icon-card]")];
            for (const card of cards) for (const animation of card.getAnimations()) animation.currentTime = 700;
            return cards.length === 4 && cards.every((card) => card.getAnimations().length === 1) &&
              new Set(cards.map((card) => getComputedStyle(card).transform)).size > 1 && getComputedStyle(svg).transform === "none";
          });
          if (!cardsMove) throw new Error("Apps must move four separate SVG cards, not the whole glyph");
          if (motion === "cut") {
            const cutsAndRestores = await button.locator("svg").evaluate((svg) => {
              const cards = [...svg.querySelectorAll("[data-icon-card]")];
              const animations = cards.map((card) => card.getAnimations()[0]);
              // Sample the whole gesture, not its exact keyframe times: timing can change.
              const frames = Array.from({ length: 13 }, (_, index) => {
                for (const animation of animations) {
                  animation.currentTime = Number(animation.effect!.getTiming().duration) * index / 12;
                }
                return cards.map((card) => {
                  const box = card.getBoundingClientRect();
                  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
                });
              });
              const packets = frames.map((cards) => [0, 2].map((start) => ({
                x: (cards[start].x + cards[start + 1].x) / 2,
                y: (cards[start].y + cards[start + 1].y) / 2,
              })));
              const gap = svg.getBoundingClientRect().width * 0.12;
              const lifted = packets.findIndex(([top, bottom]) => top.x < bottom.x - gap && top.y < bottom.y - gap);
              const replaced = packets.findIndex(([top, bottom], index) => index > lifted &&
                Math.abs(top.x - bottom.x) < gap && top.y > bottom.y + 0.05);
              const restored = frames[12].every((card, index) =>
                Math.hypot(card.x - frames[0][index].x, card.y - frames[0][index].y) < 0.1);
              return lifted > 0 && replaced > lifted && restored;
            });
            if (!cutsAndRestores) throw new Error("Cut must lift the top packet aside, replace it underneath, and restore all four cards");
          }
        }
        if (label === "Labs" && name !== "Cheers") {
          const bubbles = await button.locator("[data-icon-bubble]").evaluateAll((parts) => parts.filter((part) => part.getAnimations().length > 0).length);
          if (bubbles !== 3) throw new Error("Labs must animate three actual SVG bubbles");
        }
        if (label === "Messages") {
          const parts = await button.locator("svg").evaluate((svg) => ({
            front: svg.querySelector("[data-icon-bubble-front]")?.getAnimations().length,
            rear: svg.querySelector("[data-icon-bubble-rear]")?.getAnimations().length,
            dots: [...svg.querySelectorAll("[data-icon-dot]")].filter((dot) => dot.getAnimations().length === 1).length,
            root: svg.getAnimations().length,
          }));
          if (parts.front !== 1 || parts.rear !== (motion === "type" ? 0 : 1) ||
              parts.dots !== (motion === "type" ? 3 : 0) || parts.root !== 0) {
            throw new Error(`Messages: ${name} must animate the individual bubbles or dots`);
          }
        }
        await button.locator("svg").evaluate(async (svg) => {
          await Promise.all(svg.getAnimations({ subtree: true }).map((animation) => animation.finished));
        });
        if (await running()) throw new Error(`${label}: ${name} must stop after one gesture`);
        await page.mouse.move(0, 0);
      }
    }
    await page.keyboard.press("Tab");
    if (!(await running())) throw new Error("Keyboard focus must play the greeting");
    await page.locator(":focus").evaluateAll((elements) => elements.forEach((element) => (element as HTMLElement).blur()));
    const replay = page.getByRole("button", { name: "Chat: Pop open rail size", exact: true });
    await replay.hover();
    if (!(await running())) throw new Error("Pointer re-entry must replay the greeting");
    await page.mouse.move(0, 0);
    await page.getByRole("button", { name: "Disabled motion example", exact: true }).hover({ force: true });
    await page.locator(":focus").evaluateAll((elements) => elements.forEach((element) => (element as HTMLElement).blur()));
    if (await running()) throw new Error("Disabled controls must stay still");
    await page.getByRole("button", { name: "Disabled Messages motion example", exact: true }).hover({ force: true });
    if (await running()) throw new Error("Disabled Messages must stay still");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.getByRole("button", { name: "Bots: Curious eyes rail size", exact: true }).hover();
    if (await running()) throw new Error("Reduced motion must keep eyes still");
    await page.getByRole("button", { name: "Chat: Pop open rail size", exact: true }).hover();
    if (await running()) throw new Error("Reduced motion must keep glyphs still");
    await page.getByRole("button", { name: "Messages: Typing Dots rail size", exact: true }).hover();
    if (await running()) throw new Error("Reduced motion must keep Messages still");
    await page.mouse.move(0, 0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
  },
};

function ControlledMotionExample() {
  const [sequence, setSequence] = useState<number>();
  return (
    <div className="flex flex-col gap-4">
      <p className="text-body text-ink-muted">The event changes a playback key. Hover is not required.</p>
      <div className="flex items-center gap-4">
        <span data-event-motion>
          <Icon icon={BotIcon} size="xl" motion={sequence === undefined ? undefined : { name: "excited", key: sequence }} />
        </span>
        <Button variant="primary" size="icon" aria-label="Filled Messages motion example" data-event-messages>
          <Icon icon={MessagesIcon} size="xl" weight="fill" motion={sequence === undefined ? undefined : { name: "type", key: sequence }} />
        </Button>
        <Button onClick={() => setSequence((value) => (value ?? 0) + 1)}>Replay greeting</Button>
        <Button onClick={() => setSequence(undefined)}>Clear greeting</Button>
        <Button disabled size="icon" aria-label="Disabled controlled example">
          <Icon icon={BotIcon} motion={{ name: "excited", key: 0 }} />
        </Button>
      </div>
    </div>
  );
}

export const ControlledMotion: Story = {
  render: () => <ControlledMotionExample />,
  play: async (page) => {
    const icon = page.locator("[data-event-motion] svg");
    const messages = page.locator("[data-event-messages] svg");
    const running = () => icon.evaluate((svg) => svg.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running").length);
    const messagesRunning = () => messages.evaluate((svg) => svg.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running").length);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    for (let replay = 0; replay < 2; replay++) {
      await page.getByRole("button", { name: "Replay greeting", exact: true }).click();
      if (!(await running())) throw new Error("A changed playback key must replay the same motion without hover");
      if (await messagesRunning() !== 4) throw new Error("Controlled Messages must replay the front bubble and all three dots");
      const cutouts = await messages.evaluate((svg) => {
        const mask = svg.querySelector("mask");
        return !!mask && mask.querySelectorAll("[data-icon-dot]").length === 3 &&
          svg.querySelector("[data-icon-bubble-front] path")?.getAttribute("mask") === `url(#${mask.id})`;
      });
      if (!cutouts) throw new Error("Filled Messages dots must cut through the front bubble");
      await icon.evaluate(async (svg) => Promise.all(svg.getAnimations({ subtree: true }).map((animation) => animation.finished)));
    }
    const disabled = await page.getByRole("button", { name: "Disabled controlled example" }).locator("svg").evaluate((svg) => svg.getAnimations({ subtree: true }).length);
    if (disabled) throw new Error("Disabled controls must suppress controlled playback");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.getByRole("button", { name: "Replay greeting", exact: true }).click();
    if (await running()) throw new Error("Reduced motion must suppress controlled playback");
    if (await messagesRunning()) throw new Error("Reduced motion must suppress controlled Messages");
    await page.getByRole("button", { name: "Clear greeting", exact: true }).click();
    await page.emulateMedia({ reducedMotion: "no-preference" });
  },
};
