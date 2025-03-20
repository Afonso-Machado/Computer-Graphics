import {CGFobject} from '../lib/CGF.js';
import { MyQuad } from "./MyQuad.js";

/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject { //tudo o que é desenhado tem de extender de CGFobject
	constructor(scene) {
		super(scene);
		
        this.quad = new MyQuad(scene);
	}
	
	display() {
        // Front Face
        this.scene.pushMatrix();

        this.scene.translate(0, 0, 0.5);
        this.quad.display();

        this.scene.popMatrix();

        // Right Face
        this.scene.pushMatrix();

        this.scene.rotate(90*(Math.PI/180), 0, 1, 0)
        this.scene.translate(0, 0, 0.5);
        this.quad.display();

        this.scene.popMatrix();
        
        // Background Face
        this.scene.pushMatrix();
        
        this.scene.translate(0, 0, -0.5);
        this.scene.rotate(180*(Math.PI/180), 0, 1, 0)
        this.quad.display();

        this.scene.popMatrix();

        // Right Face
        this.scene.pushMatrix();

        this.scene.rotate(-90*(Math.PI/180), 0, 1, 0)
        this.scene.translate(0, 0, 0.5);
        this.quad.display();

        this.scene.popMatrix();

        // Top Face
        this.scene.pushMatrix();

        this.scene.rotate(90*(Math.PI/180), 1, 0, 0)
        this.scene.translate(0, 0, 0.5);
        this.quad.display();

        this.scene.popMatrix();

        // Bottom Face
        this.scene.pushMatrix();

        this.scene.rotate(-90*(Math.PI/180), 1, 0, 0)
        this.scene.translate(0, 0, 0.5);
        this.quad.display();

        this.scene.popMatrix();
    }
}

