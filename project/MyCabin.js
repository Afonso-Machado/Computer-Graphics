import {CGFobject} from '../lib/CGF.js';

/**
 * MyCabin
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyCabin extends CGFobject {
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
            0,0,0,
            0,1,0,
            0,1,1,
            0,0,1,

            //face Z = 1
            -0.6, 0.1,1, //4
            -0.8, 0.5,1, //5
            -0.3,0.6,1, //6
            -0.2,0.9,1, //7

            //face Z = 0
            -0.6, 0.1,0, //8
            -0.8, 0.5,0, //9
            -0.3,0.6,0, //10
            -0.2,0.9,0 //11
            
        ];

        const flatFaces = [
            [3, 2, 7],
            [6, 3, 7],
            [4, 3, 6],
            [4, 6, 5],
            [0, 11, 1],
            [0, 10, 11],
            [0, 8, 10],
            [8, 9, 10],
            [11, 2, 1],
            [11, 7, 2],
            [10, 7, 11],
            [10, 6, 7],
            [9, 6, 10],
            [9, 5, 6],
            [8, 4, 5],
            [8, 5, 9],
            [0, 3, 4],
            [0, 4, 8],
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

