import {CGFobject} from '../lib/CGF.js';

/**
 * MyUnitCube
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject { //tudo o que é desenhado tem de extender de CGFobject
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
		this.vertices = [
            // Frontal Face
			-0.5, -0.5, 0.5, // 0 - Bottom Left
            -0.5, 0.5, 0.5, // 1 - Top Left
			0.5, 0.5, 0.5, // 2 - Top Right
            0.5, -0.5, 0.5, // 3 - Bottom Left
            // Backgraound Face
            -0.5, -0.5, -0.5, // 4 - Bottom Left
            -0.5, 0.5, -0.5, // 5 - Top Left
			0.5, 0.5, -0.5, // 6 - Top Right
            0.5, -0.5, -0.5 // 7 - Bottom Left
		];

		//Counter-clockwise reference of vertices
		this.indices = [
            // Frontal Face
            3, 2, 1,
            1, 0, 3,
            // Right Face
            7, 6, 2,
            2, 3, 7,
            // Background Face
            7, 4, 5,
            5, 6, 7,
            // Left Face
            4, 0 , 1,
            1, 5 , 4,
            // Top Face
            1, 2, 6,
            6, 5 ,1,
            // Bottom Face
            4, 7, 3,
            3, 0, 4
		];
		//sentido counter-cockwise vese o lado da frente n sentido dos ponteiros do relogio ve se o lado de tras

		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

		this.initGLBuffers();
	}
}

