import {CGFobject} from '../lib/CGF.js';

/**
 * MyPrism
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyPrism extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        
        var ang = 0;
        var alphaAng = 2*Math.PI / this.slices;
        for (var j = 0; j < this.stacks; j++) {
            for (var i = 0; i < this.slices; i++){
            
                var firstsen = Math.sin(ang);
                var secondsen = Math.sin(ang+alphaAng);
                var firstcos = Math.cos(ang);
                var secondcos = Math.cos(ang+alphaAng);
                
                this.vertices.push(firstcos, firstsen, 0+j*(1/this.stacks)); //front face
                this.vertices.push(secondcos, secondsen, 0+j*(1/this.stacks)); //front face 
                this.vertices.push(firstcos, firstsen, (1/this.stacks)+j*(1/this.stacks));
                this.vertices.push(secondcos, secondsen, (1/this.stacks)+j*(1/this.stacks));
                
                var normal= [
                    Math.cos(ang + alphaAng/2),
                    Math.sin(ang + alphaAng/2),
                    0
                ];
    
                this.normals.push(...normal);
                this.normals.push(...normal);
                this.normals.push(...normal);
                this.normals.push(...normal);
                
                this.indices.push((4*i + (j*4*this.slices)), (4*i+1 + (j*4*this.slices)), (4*i+2 + (j*4*this.slices)));
                this.indices.push((4*i+2 + (j*4*this.slices)), (4*i+1 + (j*4*this.slices)), (4*i+3 + (j*4*this.slices)));
                
                ang += alphaAng;
            }
        }

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

        this.initGLBuffers();
    }
}

