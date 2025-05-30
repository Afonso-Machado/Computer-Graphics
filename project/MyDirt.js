import { CGFobject, CGFappearance } from "../lib/CGF.js";

/**
 * MyDirt
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyDirt extends CGFobject {
  constructor(scene, slices) {
    super(scene);

    this.slices = slices;

    this.initTexture();
    this.initBuffers();
  }

  initTexture() {
    this.scene.dirtMaterial = new CGFappearance(this.scene);
    this.scene.dirtMaterial.loadTexture("textures/dirt.jpg");
    this.scene.dirtMaterial.setTextureWrap("REPEAT", "REPEAT");
    this.scene.dirtMaterial.setAmbient(0.4, 0.4, 0.4, 1);
    this.scene.dirtMaterial.setDiffuse(1, 1, 1, 1);
  }

  initBuffers() {
    this.vertices = [0, 0, 0]; // Center vertex
    this.indices = [];
    this.normals = [0, 1, 0]; // Normal for the center vertex
    this.texCoords = [0.5, 0.5]; // Texture coordinate for the center vertex

    var ang = 0;
    var alphaAng = (2 * Math.PI) / this.slices;

    for (var i = 0; i < this.slices; i++) {
      var firstsen = Math.sin(ang);
      var secondsen = Math.sin(ang + alphaAng);
      var firstcos = Math.cos(ang);
      var secondcos = Math.cos(ang + alphaAng);

      this.vertices.push(firstcos, 0, firstsen);
      this.vertices.push(secondcos, 0, secondsen);

      this.normals.push(0, 1, 0);
      this.normals.push(0, 1, 0);

      const texS1 = i / this.slices;
      const texS2 = (i + 1) / this.slices;

      this.texCoords.push(firstcos + 0.5, firstsen + 0.5);
      this.texCoords.push(secondcos + 0.5, secondsen + 0.5);

      this.indices.push(0, (i+1)*2, i*2 + 1);

      ang += alphaAng;
    }

    //The defined indices (and corresponding vertices)
    //will be read in groups of three to draw triangles
    this.primitiveType = this.scene.gl.TRIANGLES;

    this.initGLBuffers();
  }

  display() {
    this.scene.dirtMaterial.apply();

    super.display();
  }
}
