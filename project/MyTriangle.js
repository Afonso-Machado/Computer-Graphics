import {CGFobject, CGFappearance} from '../lib/CGF.js';
/**
 * MyTriangle
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTriangle extends CGFobject {
    constructor(scene, stacks) {
        super(scene);

        this.stacks = stacks;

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
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const rows = this.stacks;

        // First set of vertices (front face)
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j <= i; j++) {
                
                const x = (j - i/2) * (1/rows);
                const y = (rows - i) * (1/rows);
                
                this.vertices.push(x, y, 0);
                
                this.normals.push(0, 0, 1);
                
                const tx = j / i || 0; 
                const ty = 1 - i / rows;
                this.texCoords.push(tx, ty);
            }
        }
        // Second set of vertices (back face)
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j <= i; j++) {
                
                const x = (j - i/2) * (1/rows);
                const y = (rows - i) * (1/rows);
                
                this.vertices.push(x, y, 0);
                
                this.normals.push(0, 0, 1);
                
                const tx = j / i || 0; 
                const ty = 1 - i / rows;
                this.texCoords.push(tx, ty);
            }
        }

        let vertexCount = 0;
        const backFaceVertexOffset = this.calculateTotalVertices(rows);



        for (let i = 0; i < rows - 1; i++) {
            const verticesInCurrentRow = i + 1;
            
            for (let j = 0; j < verticesInCurrentRow; j++) {
                // Each vertex in current row connects to two vertices in next row
                const topVertex = vertexCount + j;
                const bottomLeftVertex = topVertex + verticesInCurrentRow;
                const bottomRightVertex = bottomLeftVertex + 1;
                
                // Create triangle connecting these vertices
                this.indices.push(topVertex, bottomLeftVertex, bottomRightVertex);
                
                // Create second triangle if not at the end of the row
                if (j < verticesInCurrentRow - 1) {
                    const topRightVertex = topVertex + 1;
                    this.indices.push(topVertex, bottomRightVertex, topRightVertex);
                }
            }
            
            vertexCount += verticesInCurrentRow;
        }

    vertexCount = 0;


        // Indices for back face (clockwise)
    for (let i = 0; i < rows - 1; i++) {
        const verticesInCurrentRow = i + 1;
        
        for (let j = 0; j < verticesInCurrentRow; j++) {

            const topVertex = backFaceVertexOffset + vertexCount + j;
            const bottomLeftVertex = topVertex + verticesInCurrentRow;
            const bottomRightVertex = bottomLeftVertex + 1;
            
            this.indices.push(topVertex, bottomRightVertex, bottomLeftVertex);
            
            if (j < verticesInCurrentRow - 1) {
                const topRightVertex = topVertex + 1;
                this.indices.push(topVertex, topRightVertex, bottomRightVertex);
            }
        }
        
        vertexCount += verticesInCurrentRow;
    }

        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
    calculateTotalVertices(rows) {
    let total = 0;
    for (let i = 0; i < rows; i++) {
        total += (i + 1);
    }
    return total;
}

    display(){
        this.scene.fireMaterial.apply();
        super.display();
    }
}

