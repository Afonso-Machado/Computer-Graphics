import {CGFobject} from '../lib/CGF.js';

/**
 * TopHeli - Class representing the top part of a helicopter
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class TopHeli extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    computeNormal(p1, p2, p3) {
        const U = [
            p2[0] - p1[0],
            p2[1] - p1[1],
            p2[2] - p1[2]
        ];
        const V = [
            p3[0] - p1[0],
            p3[1] - p1[1],
            p3[2] - p1[2]
        ];
    
        const Nx = U[1]*V[2] - U[2]*V[1];
        const Ny = U[2]*V[0] - U[0]*V[2];
        const Nz = U[0]*V[1] - U[1]*V[0];
    
        const length = Math.sqrt(Nx*Nx + Ny*Ny + Nz*Nz);
        return [Nx/length, Ny/length, Nz/length];
    }
    
    initBuffers() {
        this.vertices = [
            0,0,0.5,
            0.1,0.2,0.5,
            0.2,0.2,0.5,
            0.3,0.4,0.5,
            0.8,0.4,0.5,
            1,0,0.5,

            0,0,-0.5, //6
            0.1,0.2,-0.5, //7
            0.2,0.2,-0.5, //8
            0.3,0.4,-0.5, //9
            0.8,0.4,-0.5, //10
            1,0,-0.5 //11
 
        ];

      //all the faces of the figure
        const flatFaces = [
            [2,4,3],
           [2,5,4],
           [0,5,2],
           [0,2,1],

           [6,8,11],
           [6,7,8],
           [8,9,10],
           [8,10,11],

           [6,0,1],
           [6,1,7],
           [8,2,3],
           [8,3,9],
           [7,1,2],
           [7,2,8],
           [9,3,4],
           [9,4,10],
           [10,5,11],
           [10,4,5]
        ];
        this.normals = new Array(this.vertices.length).fill(0); // we will overwrite normals later if needed

        this.indices = [];
        // Iterate each triangle, compute normal, duplicate vertices
        for (let face of flatFaces) {
            const [i1, i2, i3] = face;
        
            const v1 = [
                this.vertices[i1*3], this.vertices[i1*3+1], this.vertices[i1*3+2]
            ];
            const v2 = [
                this.vertices[i2*3], this.vertices[i2*3+1], this.vertices[i2*3+2]
            ];
            const v3 = [
                this.vertices[i3*3], this.vertices[i3*3+1], this.vertices[i3*3+2]
            ];
        
            const normal = this.computeNormal(v1, v2, v3);
        
            // Push duplicated vertices and their normals
            this.vertices.push(...v1, ...v2, ...v3);
            this.normals.push(...normal, ...normal, ...normal);

            const baseIndex = this.vertices.length / 3 - 3;
            this.indices.push(baseIndex, baseIndex + 1, baseIndex + 2);
        }

        
        //sentido counter-cockwise vese o lado da frente n sentido dos ponteiros do relogio ve se o lado de tras

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES; // specifica o numero de vertices para desenhar os indices

        this.initGLBuffers();
    }
}

