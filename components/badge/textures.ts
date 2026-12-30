import QRCode from "qrcode";
import { me } from "@/lib/data";

// The badge artwork is drawn here, so editing text never needs a design tool.
export const CARD_W = 1024;
export const CARD_H = 1500;
const COBALT = "#2231b8",
  INK = "#0f1340",
  AMBER = "#ffc53d",
  MINT = "#3ddc97";
const DISPLAY = '"Bricolage Grotesque Variable", system-ui, sans-serif';
const BODY = '"Instrument Sans Variable", system-ui, sans-serif';

function canvas(w: number, h: number) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return [el, el.getContext("2d")!] as const;
}

const image = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = fail;
    img.src = src;
  });

function slot(g: CanvasRenderingContext2D) {
  g.fillStyle = "#070920";
  g.beginPath();
  g.roundRect(CARD_W / 2 - 130, 46, 260, 54, 27);
  g.fill();
}

export async function drawFront() {
  const [el, g] = canvas(CARD_W, CARD_H);
  const photo = await image(me.photo.src);
  g.fillStyle = "#fff";
  g.fillRect(0, 0, CARD_W, CARD_H);

  // Photo, cropped to head and shoulders.
  g.save();
  g.beginPath();
  g.roundRect(56, 150, CARD_W - 112, 860, 36);
  g.clip();
  const sw = photo.width * me.photo.zoom,
    sh = sw * (860 / (CARD_W - 112));
  g.drawImage(photo, (photo.width - sw) / 2, photo.height * me.photo.top, sw, sh, 56, 150, CARD_W - 112, 860);
  g.restore();
  slot(g);

  g.fillStyle = MINT;
  g.beginPath();
  g.roundRect(92, 186, 250, 66, 33);
  g.fill();
  g.fillStyle = INK;
  g.font = `700 34px ${BODY}`;
  g.fillText("Open to work", 112, 231);

  g.fillStyle = INK;
  g.font = `800 132px ${DISPLAY}`;
  g.fillText("Ehtesham", 56, 1148);
  g.fillText("Ali", 56, 1270);
  g.fillStyle = COBALT;
  g.fillRect(0, 1320, CARD_W, 180);
  g.fillStyle = "#fff";
  g.font = `700 52px ${DISPLAY}`;
  g.fillText("Software engineer", 56, 1400);
  g.fillStyle = AMBER;
  g.font = `600 38px ${BODY}`;
  g.fillText("Web, mobile, AI and integrations", 56, 1456);
  return el;
}

export async function drawBack() {
  const [el, g] = canvas(CARD_W, CARD_H);
  g.fillStyle = INK;
  g.fillRect(0, 0, CARD_W, CARD_H);
  slot(g);
  g.textAlign = "center";
  g.fillStyle = "#fff";
  g.font = `800 92px ${DISPLAY}`;
  g.fillText("Scan to connect", CARD_W / 2, 270);

  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, me.linkedin, { width: 640, margin: 2, color: { dark: INK, light: "#ffffff" } });
  g.drawImage(qr, (CARD_W - 640) / 2, 350, 640, 640);
  g.font = `600 44px ${BODY}`;
  g.fillStyle = AMBER;
  g.fillText("LinkedIn", CARD_W / 2, 1070);

  g.fillStyle = "#fff";
  g.font = `700 50px ${DISPLAY}`;
  g.fillText("knowwhatsell.com", CARD_W / 2, 1230);
  g.fillText("hijabiugc.uk", CARD_W / 2, 1310);
  g.fillStyle = MINT;
  g.font = `600 36px ${BODY}`;
  g.fillText("Two products of mine, live now", CARD_W / 2, 1390);
  return el;
}

export function drawStrap() {
  const [el, g] = canvas(1024, 96);
  g.fillStyle = AMBER;
  g.fillRect(0, 0, 1024, 96);
  g.fillStyle = INK;
  g.fillRect(0, 8, 1024, 4);
  g.fillRect(0, 84, 1024, 4);
  g.font = `800 46px ${DISPLAY}`;
  g.textBaseline = "middle";
  g.textAlign = "center";
  g.fillText("EHTESHAM ALI", 256, 50);
  g.fillText("SHIPS AND STAYS LIVE", 750, 50);
  return el;
}
