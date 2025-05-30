import { CGFobject, CGFappearance } from "../lib/CGF.js";
import { MyQuad } from "./MyQuad.js";

/**
 * MyBurnedPatch
 * @constructor
 * @param scene - Reference to MyBurnedPatch object
 */
export class MyBurnedPatch extends CGFobject {
  constructor(scene) {
    super(scene);
    this.burnedPatch = new MyQuad(this.scene);
    this.initTexture();
  }

  initTexture() {
    this.scene.burnedMaterial = new CGFappearance(this.scene);
    this.scene.burnedMaterial.loadTexture("textures/burned.jpg");
    this.scene.burnedMaterial.setTextureWrap("REPEAT", "REPEAT");
    this.scene.burnedMaterial.setAmbient(0.4, 0.4, 0.4, 1.0);
    this.scene.burnedMaterial.setDiffuse(1.0, 1.0, 1.0, 1.0);
  }

  display() {
    this.scene.burnedMaterial.apply();

    this.scene.pushMatrix();
    this.scene.rotate(-Math.PI / 2, 1, 0, 0);
    this.burnedPatch.display();
    this.scene.popMatrix();
  }
}
