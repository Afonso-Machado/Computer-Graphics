import {CGFobject} from '../lib/CGF.js';
/**
* MyShpere
* @constructor
*/
export class MySphere extends CGFobject {
    constructor(scene, slices = 50, stacks = 50) {
        super(scene);
        this.slices = slices; // Number of slices (longitude divisions)
        this.stacks = stacks; // Number of stacks (latitude divisions)
        this.initBuffers();
    }

    initBuffers() {
        // Generate vertices, normals, and texCoords
        this.vertices = [];
        this.normals = [];
        this.texCoords = [];
    
        // Generating indices
        this.indices = [];

        const SliceAngInc = 2*Math.PI / this.slices;
        var sliceAng = 0;
        const StackAngInc = (Math.PI/2) / this.stacks;
        var stackAng = -(Math.PI/2) + StackAngInc;

        // Add bottom vertice
        this.vertices.push(0, -1, 0);
        this.normals.push(0, -1, 0);
        for (var i = 1; i <= this.slices; i++){
            // Last point in the current stack needs special treatment
            if (i == this.slices)
                this.indices.push(0, 1, i);
            else
                this.indices.push(0, i + 1, i);
        }

        // Add middle stacks
        for (var j = 0; j <= (2*this.stacks - 2); j++) {
            // Calculate the angle for the current stack
            const stackSen = Math.sin(stackAng);
            const stackCos = Math.cos(stackAng);

            for (var i = 0; i < this.slices; i++){
                // Calculate the angle for the current slice
                const sliceSen = Math.sin(sliceAng);
                const sliceCos = Math.cos(sliceAng);
                
                // Vertex is positioned according to polar coordinates
                this.vertices.push(sliceSen * stackCos, stackSen, sliceCos * stackCos);

                // Normals point outwards
                this.normals.push(sliceSen * stackCos, stackSen, sliceCos * stackCos);

                // Add indices for upper half
                if (j > (this.stacks - 1)) {
                    const current_vertex_index = 1 + j * this.slices + i;
                    const previous_stack_index = 1 + (j - 1) * this.slices + i;
                    // Last point in the current stack needs special treatment
                    if (current_vertex_index >= (j+1) * this.slices) {
                        this.indices.push(current_vertex_index, previous_stack_index, 1 + (j - 1) * this.slices);
                        this.indices.push(current_vertex_index, 1 + (j - 1) * this.slices,  previous_stack_index + 1);
                    } else {
                        this.indices.push(current_vertex_index, previous_stack_index, previous_stack_index + 1);
                        this.indices.push(current_vertex_index, previous_stack_index + 1, current_vertex_index + 1);
                    }
                } 
                // Add indices for lower half
                else if (j < (this.stacks - 1)) {
                    const current_vertex_index = 1 + j * this.slices + i;
                    const next_stack_index = 1 + (j + 1) * this.slices + i;
                    // Last point in the current stack needs special treatment
                    if (current_vertex_index >= (j+1) * this.slices) {
                        this.indices.push(current_vertex_index, 1 + (j + 1) * this.slices, next_stack_index);
                        this.indices.push(current_vertex_index, 1 + j * this.slices, 1 + (j + 1) * this.slices);
                    } else {
                        this.indices.push(current_vertex_index, next_stack_index + 1, next_stack_index);
                        this.indices.push(current_vertex_index, current_vertex_index + 1, next_stack_index + 1);
                    }
                }
                sliceAng += SliceAngInc;
            }
            stackAng += StackAngInc;
        }

        // Add top vertice
        this.vertices.push(0, 1, 0);
        this.normals.push(0, 1, 0);
        const top_vertex_index = 1 + (2 * this.stacks - 1) * this.slices;
        for (var i = 0; i < this.slices; i++){
            const last_stack_index = 1 + (2 * this.stacks - 2) * this.slices + i;
            // Last point in the current stack needs special treatment
            if (i == this.slices - 1)
                this.indices.push(top_vertex_index, last_stack_index, 1 + (2 * this.stacks - 2) * this.slices);
            else
                this.indices.push(top_vertex_index, last_stack_index, last_stack_index + 1);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        // Apply matrix transformations
        this.scene.pushMatrix();

        this.scene.scale(40,40,40);
        // Use default display
        super.display();

        this.scene.popMatrix();
    }
}


