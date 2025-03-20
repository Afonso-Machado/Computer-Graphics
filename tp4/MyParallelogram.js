import {CGFobject} from '../lib/CGF.js';
/**
 * MyParallelogram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyParallelogram extends CGFobject { //tudo o que é desenhado tem de extender de CGFobject
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            0, 0, 0,    //0
            1, 1, 0,	//1
            3, 1, 0,	//2
            2, 0, 0,    //3
            // Duplicated vertices for normals
            0, 0, 0,    //4
            1, 1, 0,	//5
            3, 1, 0,	//6
            2, 0, 0	    //7 
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            0, 3, 1,
            3, 2 ,1,
            0, 1, 3,
            1, 2, 3  //0, 1 e 2 são o numero dos vertices    
        ];
        //sentido counter-cockwise vese o lado da frente n sentido dos ponteiros do relogio ve se o lado de tras
        
        this.normals = [
            0,0,1,
            0,0,1,
            0,0,1,
            0,0,1,
            0,0,-1,
            0,0,-1,
            0,0,-1,
            0,0,-1
        ]

        this.texCoords = [
            1, 1,
            0.75, 0.75,
            0.25, 0.75,
            0.5, 1,
            1, 1,
            0.75, 0.75,
            0.25, 0.75,
            0.5, 1
        ]

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

        this.initGLBuffers();
    }
}

