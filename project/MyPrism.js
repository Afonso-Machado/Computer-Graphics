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
        
        // Side faces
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
        
        // Store the total number of vertices for the side faces
        const sideVerticesCount = this.vertices.length / 3;
        
        // Bottom face (at z=0)
        this.vertices.push(0, 0, 0);  // Center point of bottom face
        this.normals.push(0, 0, -1);  // Normal pointing down
        
        ang = 0;
        // Vertices around bottom perimeter
        for (var i = 0; i < this.slices; i++) {
            this.vertices.push(Math.cos(ang), Math.sin(ang), 0);
            this.normals.push(0, 0, -1);
            ang += alphaAng;
        }
        
        // Bottom face indices - clockwise winding when looking from below
        for (var i = 0; i < this.slices; i++) {
            this.indices.push(
                sideVerticesCount,  // Center point
                sideVerticesCount + 1 + ((i + 1) % this.slices),
                sideVerticesCount + 1 + i
            );
        }
        
        // Top face (at z=1)
        this.vertices.push(0, 0, 1);  // Center point of top face
        this.normals.push(0, 0, 1);   // Normal pointing up
        
        ang = 0;
        // Vertices around top perimeter
        for (var i = 0; i < this.slices; i++) {
            this.vertices.push(Math.cos(ang), Math.sin(ang), 1);
            this.normals.push(0, 0, 1);
            ang += alphaAng;
        }
        
        // Top face indices - counterclockwise winding when looking from above
        const topCenterIndex = sideVerticesCount + this.slices + 1;
        for (var i = 0; i < this.slices; i++) {
            this.indices.push(
                topCenterIndex,  // Center point
                topCenterIndex + 1 + i,
                topCenterIndex + 1 + ((i + 1) % this.slices)
            );
        }

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}