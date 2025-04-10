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
			-0.5, -0.5, 0.5, // 0 - Bottom Left Front
            -0.5, 0.5, 0.5, // 1 - Top Left Front
			0.5, 0.5, 0.5, // 2 - Top Right Front
            0.5, -0.5, 0.5, // 3 - Bottom Right Front
            // Background Face
            -0.5, -0.5, -0.5, // 4 - Bottom Left Back
            -0.5, 0.5, -0.5, // 5 - Top Left Back
			0.5, 0.5, -0.5, // 6 - Top Right Back
            0.5, -0.5, -0.5, // 7 - Bottom Right Back
            // Right Face
            0.5, -0.5, 0.5, // 8 - Bottom Right Front
            0.5, 0.5, 0.5, // 9 - Top Right Front
            0.5, 0.5, -0.5, // 10 - Top Right Back
            0.5, -0.5, -0.5, // 11 - Bottom Right Back
            // Left Face
            -0.5, -0.5, 0.5, // 12 - Bottom Left Front
            -0.5, 0.5, 0.5, // 13 - Top Left Front
            -0.5, 0.5, -0.5, // 14 - Top Left Back
            -0.5, -0.5, -0.5, // 15 - Bottom Left Back
            // Top Face
            -0.5, 0.5, 0.5, // 16 - Top Left Front
            -0.5, 0.5, -0.5, // 17 - Top Left Back
            0.5, 0.5, 0.5, // 18 - Top Right Front  
            0.5, 0.5, -0.5, // 19 - Top Right Back
            // Bottom Face
            -0.5, -0.5, 0.5, // 20 - Bottom Left Front
            0.5, -0.5, 0.5, // 21 - Bottom Right
            -0.5, -0.5, -0.5, // 22 - Bottom Left
            0.5, -0.5, -0.5 // 23 - Bottom Right
		];

        this.normals = [
            0,0,1,
            0,0,1,
            0,0,1,
            0,0,1,
            0,0,-1,
            0,0,-1,
            0,0,-1,
            0,0,-1,
            1,0,0,
            1,0,0,
            1,0,0,
            1,0,0,
            -1,0,0,
            -1,0,0,
            -1,0,0,
            -1,0,0,
            0,1,0,
            0,1,0,
            0,1,0,
            0,1,0,
            0,-1,0,
            0,-1,0,
            0,-1,0,
            0,-1,0
            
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

