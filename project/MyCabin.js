import {CGFobject} from '../lib/CGF.js';

/**
 * MyCabin
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyCabin extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
           0,0,0,
            0,1,0,
            0,1,1,
            0,0,1,

            //face Z = 1
            -0.6, 0.1,1, //4
            -0.8, 0.5,1, //5
            -0.3,0.6,1, //6
            -0.2,0.9,1, //7

            //face Z = 0
            -0.6, 0.1,0, //8
            -0.8, 0.5,0, //9
            -0.3,0.6,0, //10
            -0.2,0.9,0 //11
            
        ];

        this.normals = [
           
            
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            2, 0, 1,
            3, 0, 2,
            3,2,7,
            6,3,7,
            4,3,6,
            4,6,5,
            0,11,1,
            0,10,11,
            0,8,10,
            8,9,10,
            11,2,1,
            11,7,2,
            10,7,11,
            10,6,7,
            9,6,10,
            9,5,6,
            8,4,5,
            8,5,9,
            0,3,4,
            0,4,8


        ];
        //sentido counter-cockwise vese o lado da frente n sentido dos ponteiros do relogio ve se o lado de tras

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

        this.initGLBuffers();
    }
}

