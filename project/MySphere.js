import {CGFobject, CGFappearance} from '../lib/CGF.js';
/**
* MyShpere
* @constructor
*/ 
export class MySphere extends CGFobject {
    constructor(scene, slices = 50, stacks = 50, inverted = false) {
        super(scene);
        this.slices = slices; // Number of slices (longitude divisions)
        this.stacks = stacks; // Number of stacks (latitude divisions)
        this.inverted = inverted; // Inverted normals
        this.initBuffers();
        this.initTexture();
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
        
        const normalFactor= this.inverted ? -1 : 1;

        // Add South Pole vertice
        this.vertices.push(0, -1, 0); 
        this.normals.push(normalFactor * 0, normalFactor * -1, normalFactor * 0);
        this.texCoords.push(0.5, 1);
        for (var i = 1; i <= this.slices; i++){
            // Indices are inverted if needed
            if (this.inverted) {
                this.indices.push(0, i, i + 1);
            } else {
                this.indices.push(0, i + 1, i);
            }
        }

        // Add middle stacks
        for (var j = 0; j <= (2*this.stacks - 2); j++) {
            // Calculate the angle for the current stack
            const stackSen = Math.sin(stackAng);
            const stackCos = Math.cos(stackAng);

            const v = 1 - j / (2 * this.stacks);

            sliceAng = 0;

            for (var i = 0; i < this.slices; i++){
                // Calculate the angle for the current slice
                const sliceSen = Math.sin(sliceAng);
                const sliceCos = Math.cos(sliceAng);
                
                // Vertex is positioned according to polar coordinates
                this.vertices.push(sliceSen * stackCos, stackSen, sliceCos * stackCos);

                // Normals point outwards
                this.normals.push(normalFactor * sliceSen * stackCos, normalFactor * stackSen, normalFactor * sliceCos * stackCos);
                
                // Texture coordinates
                const u = i / this.slices;
                this.texCoords.push(u, v);

                // Add indices for upper half
                if (j > (this.stacks - 1)) {
                    const current_vertex_index = 1 + j * (this.slices+1) + i;
                    const previous_stack_index = 1 + (j - 1) * (this.slices+1) + i;

                    // Invert indices if needed
                    if (this.inverted) {
                        this.indices.push(current_vertex_index, previous_stack_index + 1, previous_stack_index);
                        this.indices.push(current_vertex_index, current_vertex_index + 1, previous_stack_index + 1);
                    } else {
                        this.indices.push(current_vertex_index, previous_stack_index, previous_stack_index + 1);
                        this.indices.push(current_vertex_index, previous_stack_index + 1, current_vertex_index + 1);
                    }
                }
                // Add indices for lower half
                else if (j < (this.stacks - 1)) {
                    const current_vertex_index = 1 + j * (this.slices+1) + i;
                    const next_stack_index = 1 + (j + 1) * (this.slices+1) + i;
                    
                    
                    if (this.inverted) {
                        this.indices.push(current_vertex_index, next_stack_index, next_stack_index + 1);
                        this.indices.push(current_vertex_index, next_stack_index + 1, current_vertex_index + 1);
                    }
                    else {
                        this.indices.push(current_vertex_index, next_stack_index + 1, next_stack_index);
                        this.indices.push(current_vertex_index, current_vertex_index + 1, next_stack_index + 1);
                    }
                }
                sliceAng += SliceAngInc;
            }

            // Add duplicate vertex
            this.vertices.push(0, stackSen, stackCos);
            this.normals.push(0, normalFactor * stackSen, normalFactor * stackCos);
            this.texCoords.push(1.0, v);
            
            stackAng += StackAngInc;
        }

        // Add North Pole vertice
        this.vertices.push(0, 1, 0);
        this.normals.push(0, normalFactor * 1, 0);
        this.texCoords.push(0.5, 0);
        const top_vertex_index = 1 + (2 * this.stacks - 1) * (this.slices + 1);
        for (var i = 0; i < this.slices; i++){
            const last_stack_index = 1 + (2 * this.stacks - 2) * (this.slices + 1) + i;

            // Invert indices if needed
            if (this.inverted) {
                this.indices.push(top_vertex_index, last_stack_index + 1, last_stack_index);
            } else {
                this.indices.push(top_vertex_index, last_stack_index, last_stack_index + 1);
            }
            
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    initTexture() {
        // Create earth material
        this.scene.grassMaterial = new CGFappearance(this.scene);
        this.scene.grassMaterial.setAmbient(0.1, 0.1, 0.1, 1);
        this.scene.grassMaterial.setDiffuse(0.9, 0.9, 0.9, 1);
        this.scene.grassMaterial.loadTexture('textures/earth.jpg');
        this.scene.grassMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    display() {
        // Apply material
		this.scene.grassMaterial.apply();

        // Apply matrix transformations
        this.scene.pushMatrix();

        this.scene.scale(40,40,40);
        // Use default display
        super.display();

        this.scene.popMatrix();
    }
}


