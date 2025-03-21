import {CGFobject, CGFtexture} from '../lib/CGF.js';
import { MyQuad } from "./MyQuad.js";

/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
	constructor(scene, topTexture = null, frontTexture = null , rightTexture  = null, backTexture = null, leftTexture = null, bottomTexture = null) {
		super(scene);
		
        this.quad = new MyQuad(scene);
        this.topTexture = new CGFtexture(scene, topTexture)
        this.frontTexture = new CGFtexture(scene, frontTexture)
        this.rightTexture = new CGFtexture(scene, rightTexture)
        this.backTexture = new CGFtexture(scene, backTexture)
        this.leftTexture = new CGFtexture(scene, leftTexture)
        this.bottomTexture = new CGFtexture(scene, bottomTexture)
	}
	
	display() {
        // Front Face
        this.scene.pushMatrix();
        
        this.scene.translate(0, 0, 0.5);
        this.frontTexture.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.quad.display();

        this.scene.popMatrix();

        // Right Face
        this.scene.pushMatrix();

        this.scene.rotate(90*(Math.PI/180), 0, 1, 0)
        this.scene.translate(0, 0, 0.5);
        this.rightTexture.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.quad.display();

        this.scene.popMatrix();
        
        // Background Face
        this.scene.pushMatrix();
        
        this.scene.translate(0, 0, -0.5);
        this.scene.rotate(180*(Math.PI/180), 0, 1, 0)
        this.backTexture.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.quad.display();

        this.scene.popMatrix();

        // Right Face
        this.scene.pushMatrix();

        this.scene.rotate(-90*(Math.PI/180), 0, 1, 0)
        this.scene.translate(0, 0, 0.5);
        this.leftTexture.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.quad.display();

        this.scene.popMatrix();

        // Bottom Face
        this.scene.pushMatrix();

        this.scene.rotate(90*(Math.PI/180), 1, 0, 0)
        this.scene.translate(0, 0, 0.5);
        this.bottomTexture.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.quad.display();

        this.scene.popMatrix();

        // Top Face
        this.scene.pushMatrix();

        this.scene.rotate(-90*(Math.PI/180), 1, 0, 0)
        this.scene.translate(0, 0, 0.5);
        this.topTexture.bind();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        this.quad.display();

        this.scene.popMatrix();
    }
}

