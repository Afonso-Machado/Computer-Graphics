import {CGFobject} from '../lib/CGF.js';

/**
 * MyPrism
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyCylinder extends CGFobject {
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
                var firstcos = Math.cos(ang);
                
                this.vertices.push(firstcos, firstsen, 0+j*(1/this.stacks)); //front face
                this.vertices.push(firstcos, firstsen, (1/this.stacks)+j*(1/this.stacks));
                
                var normal= [
                    Math.cos(ang),
                    Math.sin(ang),
                    0
                ];
                
                this.normals.push(...normal);
                this.normals.push(...normal);
                
                if(i < this.slices - 1){
                    this.indices.push((2*i + (j*2*this.slices)), (2*i+2 + (j*2*this.slices)), (2*i+1 + (j*2*this.slices)));
                    this.indices.push((2*i+1 + (j*2*this.slices)), (2*i+2 + (j*2*this.slices)), (2*i+3 + (j*2*this.slices)));
                }    
                else {
                    this.indices.push((2*i + (j*2*this.slices)), (0 + (j*2*this.slices)), (2*i+1 + (j*2*this.slices)));
                    this.indices.push((2*i+1 + (j*2*this.slices)), (0 + (j*2*this.slices)), (1 + (j*2*this.slices)));
                }
                
                ang += alphaAng;
            }
        }

        // Store the index of the first vertex of the caps
    const capStartIndex = this.vertices.length/3;
    
    // Add center vertices for bottom and top caps
    this.vertices.push(0, 0, 0); // Bottom center
    this.normals.push(0, 0, -1);
    
    this.vertices.push(0, 0, 1); // Top center
    this.normals.push(0, 0, 1);
    
    // Add vertices for the caps perimeter
    ang = 0;
    for (var i = 0; i < this.slices; i++) {
        // Bottom cap perimeter
        this.vertices.push(Math.cos(ang), Math.sin(ang), 0);
        this.normals.push(0, 0, -1);
        
        // Top cap perimeter
        this.vertices.push(Math.cos(ang), Math.sin(ang), 1);
        this.normals.push(0, 0, 1);
        
        ang += alphaAng;
    }
    
    // Bottom cap indices
    for (var i = 0; i < this.slices; i++) {
        if (i < this.slices - 1) {
            this.indices.push(
                capStartIndex,
                capStartIndex + 2 + i*2,
                capStartIndex + 2 + (i+1)*2
            );
        } else {
            this.indices.push(
                capStartIndex,
                capStartIndex + 2 + i*2,
                capStartIndex + 2
            );
        }
    }

    // Top cap indices
for (var i = 0; i < this.slices; i++) {
    if (i < this.slices - 1) {
        this.indices.push(
            capStartIndex + 1,
            capStartIndex + 2 + i*2 + 1,
            capStartIndex + 2 + (i+1)*2 + 1
        );
    } else {
        this.indices.push(
            capStartIndex + 1,
            capStartIndex + 2 + i*2 + 1,
            capStartIndex + 2 + 1
        );
    }
}

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

        this.initGLBuffers();
    }
}

