import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { withModels } from "./optional-models.mjs";
import { AnimationMixer } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { characters } from "../app/characters.mjs";

test("the Christmas greeting is opt-in for Muse and Grok only", () => {
  for (const id of ["muse", "grok"]) {
    const { animations } = characters.get(id);
    assert.equal(animations.christmas.label, "Merry Christmas!");
    assert.equal(animations.christmas.loop, false);
    for (const obsolete of ["eat", "bow", "toss"]) assert.ok(!(obsolete in animations));
  }
  const grok = characters.get("grok").animations;
  assert.ok(grok.curious.label && grok.hooray.label);
  const dot = characters.get("dot").animations;
  assert.ok(dot.glide.loop && dot.toss.label && dot.eat.label);
  assert.equal(dot.christmas, undefined);
});

for (const id of ["muse", "grok"]) {
  const path = new URL("../models/" + id + "/" + id + ".glb", import.meta.url);
  withModels(id)(id + " carries its own greeting and puts the props away afterwards", async () => {
    const bytes = Uint8Array.from(readFileSync(path));
    const { scene, animations } = await new GLTFLoader().parseAsync(bytes.buffer, "");
    const spec = characters.get(id).animations;
    assert.deepEqual(animations.map(clip => clip.name).sort(), Object.keys(spec).sort());
    for (const name of ["Snack", "Ball"]) assert.equal(scene.getObjectByName(name), undefined);
    const card = scene.getObjectByName("Card");
    const hat = scene.getObjectByName("Santa");
    assert.ok(Buffer.from(card.userData.greetingMp3, "base64").length > 1000);
    const mixer = new AnimationMixer(scene);
    for (const clip of animations) {
      mixer.stopAllAction();
      mixer.clipAction(clip).play();
      for (const fraction of [0, .5, .999]) {
        mixer.setTime(clip.duration * fraction);
        const visible = clip.name === "christmas" && fraction === .5;
        for (const prop of [card, hat]) {
          assert.ok(visible ? prop.scale.x > .9 : prop.scale.x < .002, clip.name + " " + prop.name);
        }
      }
    }
  });
}
