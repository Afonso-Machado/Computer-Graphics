import {CGFobject} from '../lib/CGF.js';

/**
 * TopHeli - Class representing the top part of a helicopter
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class TopHeli extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            0,0,0.5,
            0.1,0.2,0.5,
            0.2,0.2,0.5,
            0.3,0.4,0.5,
            0.8,0.4,0.5,
            1,0,0.5,

            0,0,-0.5, //6
            0.1,0.2,-0.5, //7
            0.2,0.2,-0.5, //8
            0.3,0.4,-0.5, //9
            0.8,0.4,-0.5, //10
            1,0,-0.5 //11
 
        ];

        this.normals = [
           
            
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
           2,4,3,
           2,5,4,
           0,5,2,
           0,2,1,

           6,8,11,
           6,7,8,
           8,9,10,
           8,10,11


        ];
        //sentido counter-cockwise vese o lado da frente n sentido dos ponteiros do relogio ve se o lado de tras

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

        this.initGLBuffers();
    }
}

