import { robots } from "./robots.mjs";

const friends = {
  idle: { loop: true },
  walking: { loop: true },
  sit_down: { loop: false, transition: true, seated: true },
  stand_up: { loop: false, transition: true },
  sitting: { loop: true, seated: true },
  dance: { loop: false },
  picked_up: { loop: true },
  land: { loop: false },
  jump: { label: "Jump", loop: false, airborne: true, wide: true },
};

// Companions with close-up lighting and their own motion profiles.
const floating = {
  idle: { loop: true }, glide: { loop: true }, sitting: { loop: true },
  picked_up: { loop: true }, land: { loop: false },
};
const rest = {
  sleep_enter: { loop: false, next: "sleep" },
  sleep: { loop: true },
  wake: { loop: false },
};

function companion(id, name, motion, animations) {
  return [id, { name, file: id + ".glb", portrait: true, ...motion, animations }];
}

const studio = [
  companion("muse", "Muse", { walkAngle: 1.17, walkSpeed: .306 * 24 / 11 * 172 / 2.2 }, {
    ...friends, ...rest,
    dance: { loop: false, wide: true },
    wake: { loop: false, wide: true },
    wave: { label: "Happy hello", loop: false, wide: true },
    hug: { label: "Heart hug", loop: false },
    peekaboo: { label: "Peekaboo", loop: false },
    bashful: { label: "Shy cheeks", loop: false },
    christmas: { label: "Merry Christmas!", loop: false },
  }),
  companion("dot", "Dot", { walkAngle: .80 }, {
    ...floating, ...rest,
    dance: { loop: false, wide: true },
    wave: { label: "Tip the beret", loop: false },
    star_trail: { label: "Star orbit", loop: false },
    toss: { label: "Beret flip", loop: false, wide: true },
    peek: { label: "Hide and peek", loop: false },
    eat: { label: "Catch a sugar star", loop: false },
    jump: { label: "Sky hop", loop: false, airborne: true, wide: true },
  }),
  companion("grok", "Grok", { walkAngle: 1.21, walkSpeed: .45 * 24 / 12 * 172 / 2.2 }, {
    ...friends,
    dance: { loop: false, wide: true },
    wave: { label: "Glove wave", loop: false, wide: true },
    shuffle: { label: "Heel shuffle", loop: false, wide: true },
    curious: { label: "Double take", loop: false },
    hooray: { label: "Hooray!", loop: false, wide: true, airborne: true },
    christmas: { label: "Merry Christmas!", loop: false },
    sleep_enter: { loop: false, floor: true, next: "sleep", wide: true },
    sleep: { loop: true, floor: true, wide: true },
    wake: { loop: false, floor: true, wide: true },
  }),
];

// Standalone animated GLBs share the same renderer and action menu.
export const characters = new Map([
  ...studio,
  ...robots,
  ["shinchan", {
    name: "Shinchan",
    file: "shinchan.glb",
    walkSpeed: .316 * 24 / 12 * 172 / 2.2,
    walkAngle: 1.18,
    portrait: true,
    animations: {
      ...friends,
      wave: { label: "Say hi", loop: false },
      sleep_enter: { loop: false, next: "sleep", seated: true, floor: true },
      sleep: { loop: true, seated: true, floor: true },
      wake: { loop: false, seated: true, floor: true },
      heart: { label: "Heart wink", loop: false },
      shy: { label: "Shy head scratch", loop: false },
      screen_press: { label: "Press against the screen", loop: false },
      power_up: { label: "Power up", loop: false },
      eat: { label: "Cookie break", loop: false },
    },
  }],
  ["snowman", {
    name: "Snowman",
    file: "snowman.glb",
    walkSpeed: .244 * 24 / 10 * 172 / 2.2,
    walkAngle: 1.21,
    portrait: true,
    animations: {
      ...friends,
      wave: { label: "Twig wave", loop: false },
      sleep_enter: { loop: false, next: "sleep" },
      sleep: { loop: true },
      wake: { loop: false },
      bow: { label: "Polite bow", loop: false },
      sunshine: { label: "One-foot cheer", loop: false },
      nose_check: { label: "Check the carrot", loop: false },
      eat: { label: "Catch a snowflake", loop: false },
    },
  }],
  ["baby-groot", {
    name: "Baby Groot",
    file: "baby-groot.glb",
    // The stance foot travels .332 world units over 11 frames at 24 fps.
    walkSpeed: .332 * 24 / 11 * 172 / 2.2,
    walkAngle: 1.30,
    animations: {
      idle: { loop: true },
      walking: { loop: true },
      sit_down: { loop: false, transition: true, seated: true },
      stand_up: { loop: false, transition: true },
      sitting: { loop: true, seated: true },
      dance: { loop: false },
      wave: { label: "Wave", loop: false },
      curious: { label: "Curious tilt", loop: false },
      gift: { label: "Offer a flower", loop: false },
      freeze_dance: { label: "Caught dancing", loop: false },
      leaf_dance: { label: "Leaf dance", loop: false },
      curtsy: { label: "Shy curtsy", loop: false },
      serenade: { label: "Leaf serenade", loop: false },
      hug: { label: "Little hug", loop: false },
      tantrum: { label: "Tiny tantrum", loop: false, floor: true },
      lounge: { label: "Chin in hand", loop: false, floor: true },
      sleep_enter: { loop: false, next: "sleep", floor: true },
      sleep: { loop: true, floor: true },
      wake: { loop: false, floor: true },
    },
  }],
  ["bal-ganesh", {
    name: "Bal Ganesh",
    file: "bal-ganesh.glb",
    walkSpeed: 49.8,
    walkAngle: .935,
    animations: {
      idle: { loop: true },
      walking: { loop: true },
      sit_down: { loop: false, transition: true, seated: true },
      stand_up: { loop: false, transition: true },
      sitting: { loop: true, seated: true },
      dance: { loop: false },
      bow: { label: "Bow", loop: false },
      look_around: { label: "Look around", loop: false },
      sleep_enter: { loop: false, next: "sleep", seated: true },
      sleep: { loop: true, seated: true },
      wake: { loop: false, seated: true },
    },
  }],
]);
