import {CGFobject, CGFappearance} from '../lib/CGF.js';

/**
 * MySign
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MySign extends CGFobject {
    constructor(scene) {
        super(scene);
               
        this.initTexture();
        this.initBuffers();
    }

    initTexture() {
        this.scene.signMaterial = new CGFappearance(this.scene);
        this.scene.signMaterial.loadTexture("textures/Bombeiros.png");
        this.scene.signMaterial.setTextureWrap('REPEAT', 'REPEAT');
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
        this.scene.signMaterial.apply();
        super.display();
    }
    
}

