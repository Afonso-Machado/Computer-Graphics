import {CGFobject} from '../lib/CGF.js';

/**
 * MyQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyQuad extends CGFobject { //tudo o que é desenhado tem de extender de CGFobject
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            -0.5, -0.5, 0, //0
            -0.5, 0.5, 0, //1
            0.5, 0.5, 0, //2
            0.5, -0.5, 0 //3 
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            3, 2, 1,
            1, 0, 3 
        ];
        //sentido counter-cockwise vese o lado da frente n sentido dos ponteiros do relogio ve se o lado de tras

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

        this.initGLBuffers();
    }
}

