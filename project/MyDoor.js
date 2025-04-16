import {CGFobject, CGFappearance} from '../lib/CGF.js';

/**
 * MyDoor
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyDoor extends CGFobject {
    constructor(scene) {
        super(scene);
               
        this.initTexture();
        this.initBuffers();
    }

    initTexture() {
        this.scene.doorMaterial = new CGFappearance(this.scene);
        this.scene.doorMaterial.loadTexture("textures/Door.jpg");
        this.scene.doorMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    initBuffers() {
        this.vertices = [
            -0.5, 0.5, 0,	//0
            0.5, 0.5, 0,	//1
            0.5, -0.5, 0,	//2
            -0.5, -0.5, 0	//3
        ];

        this.normals = [
            0,0,1,
            0,0,1,
            0,0,1,
            0,0,1
        ];

        
        this.indices = [
            0, 2, 1, 
            0, 3, 2 
        ];

        this.texCoords = [
            0, 0,
            1, 0,
            1, 1,
            0, 1
        ];
        
        this.primitiveType = this.scene.gl.TRIANGLES; 

        this.initGLBuffers();
    }

    display(){
        this.scene.doorMaterial.apply();
        super.display();
    }
    
}

