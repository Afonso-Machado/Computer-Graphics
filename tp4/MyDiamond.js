import {CGFobject} from '../lib/CGF.js';
/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyDiamond extends CGFobject { //tudo o que é desenhado tem de extender de CGFobject
	constructor(scene) {
		super(scene);
		this.initBuffers();
	}
	
	initBuffers() {
		this.vertices = [
			-1, 0, 0,	//0
			0, -1, 0,	//1
			0, 1, 0,	//2
			1, 0, 0		//3
		];

		this.normals = [
			0,0,1,
			0,0,1,
			0,0,1,
			0,0,1
		];

		//Counter-clockwise reference of vertices
		this.indices = [
			0, 1, 2, //0, 1 e 2 são o numero dos vertices
			1, 3, 2 
		];

		this.texCoords = [
			0, 0.5,
			0.25, 0.75,
			0.25, 0.25,
			0.5,0.5
		];
		//sentido counter-cockwise vese o lado da frente n sentido dos ponteiros do relogio ve se o lado de tras

		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

		this.initGLBuffers();
	}
}

