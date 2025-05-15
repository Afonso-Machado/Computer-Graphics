import {CGFobject, CGFappearance} from '../lib/CGF.js';
/**
 * MyTriangle
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTriangle extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
        this.initTexture();
    }

    initTexture() {
        this.scene.fireMaterial = new CGFappearance(this.scene);
        this.scene.fireMaterial.loadTexture("textures/fire.jpg");
        this.scene.fireMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.scene.fireMaterial.setEmission(0.8, 0.8, 0.8, 1);
    }
    
    initBuffers() {
        this.vertices = [
            -0.5, -0.5, 0,
            0.5, -0.5, 0,
            0, 0.5, 0,
            -0.5, -0.5, 0,
            0.5, -0.5, 0,
            0, 0.5, 0
        ];

        this.indices = [
            0, 1, 2,
            3, 5, 4
        ];

        this.texCoords = [
            0, 1,
            1, 1,
            0.5, 0,
            0, 1,
            1, 1,
            0.5, 0
        ];

        this.normals = [
            0,0,1,
            0,0,1,
            0,0,1,
            0,0,-1,
            0,0,-1,
            0,0,-1
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }

    display(){
        this.scene.fireMaterial.apply();
        super.display();
    }
}

