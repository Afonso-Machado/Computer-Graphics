import {CGFobject} from '../lib/CGF.js';
/**
* MyShpere
* @constructor
*/
export class MySphere extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);

        this.slices = slices;
        this.stacks = stacks;
        
        this.initBuffers();
    }

    initBuffers() {
        // Generate vertices, normals, and texCoords
        this.vertices = [];
        this.normals = [];
        this.texCoords = [];
       
        // Generating indices
        this.indices = [];

/*         for (let stack = 0; stack <= this.stacks; stack++) {
            // Theta varies from PI/2 to -PI/2 (top to bottom)
            const theta = Math.PI / 2 - (stack * Math.PI / this.stacks);
            const sinTheta = Math.sin(theta);
            const cosTheta = Math.cos(theta);
            
            for (let slice = 0; slice <= this.slices; slice++) {
                // Phi varies from 0 to 2*PI (around the sphere)
                const phi = slice * 2 * Math.PI / this.slices;
                const sinPhi = Math.sin(phi);
                const cosPhi = Math.cos(phi);
                
                // Position (x, y, z)
                const x = cosPhi * cosTheta;  // cos(phi) * cos(theta)
                const y = sinTheta;           // sin(theta)
                const z = sinPhi * cosTheta;  // sin(phi) * cos(theta)
                
                // Normal - same as position for a unit sphere (pointing outward)
                // Note: For a skybox, we invert the normals to point inward
                this.vertices.push(x, y, z);
                this.normals.push(-x, -y, -z);  // Inverted for skybox
                
                // Texture coordinates - map the sphere to a rectangle
                this.texCoords.push(1 - slice / this.slices, stack / this.stacks);
            }
        }

        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const first = stack * (this.slices + 1) + slice;
                const second = first + this.slices + 1;
                
                // Two triangles per quad
                this.indices.push(first + 1, second, first);
                this.indices.push(first + 1, second + 1, second);
            }
        } */
        this.vertices = [
            -1, 0, 0,	//0
            0, -1, 0,	//1
            0, 1, 0,	//2
            1, 0, 0		//3
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            0, 1, 2, //0, 1 e 2 são o numero dos vertices
            1, 3, 2 
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    
}


