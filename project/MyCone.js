import {CGFobject, CGFappearance} from '../lib/CGF.js';

/**
* MyCone
* @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
*/
export class MyCone extends CGFobject {
    constructor(scene, slices, texture) {
        super(scene);
        
        this.slices = slices;

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        var ang = 0;
        var alphaAng = 2*Math.PI/this.slices;

        for(var i = 0; i <= this.slices; i++){
            // Last vertex behaves differently
            if (i == this.slices) {
                this.vertices.push(1, 0, 0);
                this.texCoords.push(1, 1);
                this.normals.push(1, Math.cos(Math.PI/4.0), 0);
            } else {
                this.vertices.push(Math.cos(ang), 0, -Math.sin(ang));
                this.texCoords.push((1/(this.slices)) * i, 1);
                this.indices.push(i, i+1, this.slices + 1 + i);
                this.normals.push(Math.cos(ang), Math.cos(Math.PI/4.0), -Math.sin(ang));
            }
            ang+=alphaAng;
        }

        for (var i = 0; i < this.slices; i++){
            this.vertices.push(0,1,0);
            this.texCoords.push((1/(this.slices)) * i, 0);
            this.normals.push(0,1,0);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
