/**
 * The site's mailing list (board #273; Amanda, 2026-12-07): the foot's "mailing list" link
 * opens a box over the page, "get occasional emails about new projects", an email
 * box and "send"; after a send the form is swapped for "thank you" and an "add another" link
 * that brings the empty form back. The address goes to
 * Amanda's Formspree form, without leaving the page. The page's address ending in
 * `#mailing-list` opens the box by itself, so a QR code can point straight at it.
 *
 * The first half is pure and tested in `tests/js/mailinglist.test.mjs`; `initMailingList`
 * is the wiring to the page.
 */

/** Amanda's form (board #273). */
export const FORM_URL = "https://formspree.io/f/moewvwlz";
/** The end of the address that opens the box. */
export const LIST_HASH = "#mailing-list";

/** True when the page's address asks for the box. */
export function wantsList(hash) {
  return String(hash || "").toLowerCase() === LIST_HASH;
}

/** The address as typed, trimmed; "" when it is not an email address. */
export function cleanEmail(text) {
  const s = String(text || "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : "";
}

/**
 * What is sent to the form: the address, and the trap field robots fill and people never
 * see (Formspree drops a send whose `_gotcha` is not empty).
 */
export function listRequest(email, trap = "") {
  return {
    url: FORM_URL,
    options: {
      method: "POST",
      // An ordinary form's body: the browser sends it with no question to the server first.
      headers: { Accept: "application/json" },
      body: new URLSearchParams({ email, _gotcha: trap }),
    },
  };
}

/** What to say after a reply: `{ ok, message }`. `body` is the reply's JSON, or null. */
export function readReply(ok, body) {
  if (ok) return { ok: true, message: "thank you" };
  const said = body && Array.isArray(body.errors) && body.errors[0] && body.errors[0].message;
  return { ok: false, message: said ? String(said).toLowerCase() : "that did not send. try again?" };
}

/**
 * The piece of the fractal the send button shows (Amanda, 2026-12-07: "can you make the send
 * button the fractal?"): a rectangle the button's size, in the picture's own pixels, centred
 * where the light falls so it is never a dark patch, and kept inside the picture.
 * `aim` is the light's place as fractions of the window (0 to 1); `scale` is picture pixels
 * to a window pixel. Returns `[x, y, w, h]`.
 */
export function fractalPiece(aim, button, picture, scale) {
  const w = Math.max(1, Math.min(picture.width, Math.round(button.width * scale)));
  const h = Math.max(1, Math.min(picture.height, Math.round(button.height * scale)));
  const x = Math.round(aim.x * picture.width - w / 2);
  const y = Math.round(aim.y * picture.height - h / 2);
  return [Math.max(0, Math.min(picture.width - w, x)), Math.max(0, Math.min(picture.height - h, y)), w, h];
}

/** "42%" as 0.42; anything unreadable as the middle. */
export function fraction(text) {
  const n = parseFloat(text);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n / 100)) : 0.5;
}

/**
 * Wire the box to the page. `doc` is the document, `win` the window; `send` is fetch.
 * Returns `{ open, close }`.
 */
export function initMailingList(doc = document, win = window, send = (...a) => fetch(...a)) {
  const box = doc.getElementById("list");
  if (!box) return null;
  const form = box.querySelector("form");
  const input = box.querySelector('input[type="email"]');
  const trap = box.querySelector('input[name="_gotcha"]');
  const button = box.querySelector("button");
  const note = box.querySelector(".list-note");
  const thanks = box.querySelector(".list-thanks");

  const open = () => {
    box.hidden = false;
    if (!form.hidden) input.focus();
  };
  const close = () => {
    box.hidden = true;
    // Clear the address's ending, so the link opens the box again next time.
    if (wantsList(win.location.hash)) win.history.replaceState(null, "", win.location.pathname + win.location.search);
  };
  const follow = () => (wantsList(win.location.hash) ? open() : null);

  win.addEventListener("hashchange", follow);
  follow();

  // The page's own keys (y, n, r, f, space, the arrows) and its taps must not hear what is
  // typed or clicked in the box.
  for (const kind of ["keydown", "pointerdown", "pointerup"]) {
    box.addEventListener(kind, (e) => {
      if (kind === "keydown" && e.key === "Escape") close();
      e.stopPropagation();
    });
  }
  // A click on the dark round the plate, or on the cross, closes it.
  box.addEventListener("click", (e) => {
    const on = (sel) => e.target instanceof win.Element && e.target.closest(sel);
    if (on(".list-again")) {
      // "add another" under the thanks: the empty form again, for the next person.
      e.preventDefault();
      form.reset();
      note.textContent = "";
      thanks.hidden = true;
      form.hidden = false;
      input.focus();
      return;
    }
    const cross = on(".list-close");
    if (cross) e.preventDefault();
    if (cross || e.target === box) close();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = cleanEmail(input.value);
    if (!email) {
      note.textContent = "that does not look like an email address";
      return;
    }
    button.disabled = true;
    note.textContent = "sending";
    let reply;
    try {
      const { url, options } = listRequest(email, trap ? trap.value : "");
      const r = await send(url, options);
      reply = readReply(r.ok, await r.json().catch(() => null));
    } catch {
      reply = readReply(false, null);
    }
    button.disabled = false;
    if (reply.ok) {
      form.hidden = true;
      thanks.hidden = false;
    } else {
      note.textContent = reply.message;
    }
  });

  // The send button's face is a live piece of the fractal: the page hands over its picture
  // after each frame it draws, and the piece under the light is copied onto the button.
  const face = button.querySelector("canvas");
  const ink = face && face.getContext ? face.getContext("2d") : null;
  if (ink) {
    win.afterFractalFrame = (picture) => {
      if (box.hidden || form.hidden || !picture.width) return;
      const r = button.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const scale = picture.width / win.innerWidth;
      const w = Math.round(r.width * scale);
      const h = Math.round(r.height * scale);
      if (face.width !== w || face.height !== h) {
        face.width = w;
        face.height = h;
      }
      const root = win.getComputedStyle(doc.documentElement);
      const aim = { x: fraction(root.getPropertyValue("--aim-x")), y: fraction(root.getPropertyValue("--aim-y")) };
      const [sx, sy, sw, sh] = fractalPiece(aim, r, picture, scale);
      ink.drawImage(picture, sx, sy, sw, sh, 0, 0, w, h);
      button.classList.add("lit");
    };
  }

  return { open, close };
}
