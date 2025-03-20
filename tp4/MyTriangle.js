import {CGFobject} from '../lib/CGF.js';
/**
 * MyTriangle
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTriangle extends CGFobject { //tudo o que é desenhado tem de extender de CGFobject
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            -1, 1, 0,	//0
            -1, -1, 0,	//1
            1, -1, 0	//2   	
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            0, 1, 2 //0, 1 e 2 são o numero dos vertices     
        ];
        //sentido counter-cockwise vese o lado da frente n sentido dos ponteiros do relogio ve se o lado de tras
        this.normals = [
            0,0,1,
            0,0,1,
            0,0,1
        ];

        this.texCoords = [
            0,1,
            0.5, 1,
            0, 0.5
        ];
        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

        this.initGLBuffers();
    }
}

