import {CGFobject, CGFappearance} from '../lib/CGF.js';

/**
 * MyLake
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyLake extends CGFobject {
    constructor(scene, slices) {
        super(scene);
        
        this.slices = slices;
        
        this.initTexture();
        this.initBuffers();
    }
    
    initTexture() {
        this.scene.waterMaterial = new CGFappearance(this.scene);
        this.scene.waterMaterial.loadTexture("textures/water.jpg");
        this.scene.waterMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.scene.waterMaterial.setEmission(0.8, 0.8, 0.8, 1);
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];
        
        var ang = 0;
        var alphaAng = 2*Math.PI / this.slices;
        
        // Side faces
       
        for (var i = 0; i < this.slices; i++){
        
            var firstsen = Math.sin(ang);
            var secondsen = Math.sin(ang+alphaAng);
            var firstcos = Math.cos(ang);
            var secondcos = Math.cos(ang+alphaAng);
            
            this.vertices.push(firstcos, firstsen, 0); //front face
            this.vertices.push(secondcos, secondsen, 0); //front face 
            this.vertices.push(firstcos, firstsen, 0);
            this.vertices.push(secondcos, secondsen, 0);
            
            var normal= [
                Math.cos(ang + alphaAng/2),
                Math.sin(ang + alphaAng/2),
                0
            ];

            this.normals.push(...normal);
            this.normals.push(...normal);
            this.normals.push(...normal);
            this.normals.push(...normal);

            const texS1 = i / this.slices;
            const texS2 = (i + 1) / this.slices;
            
            this.texCoords.push(texS1, 0); // bottom left
            this.texCoords.push(texS2, 0); // bottom right
            this.texCoords.push(texS1, 1); // top left
            this.texCoords.push(texS2, 1); // top right
            
            this.indices.push((4*i), (4*i+1), (4*i+2));
            this.indices.push((4*i+2), (4*i+1), (4*i+3));

            this.indices.push((4*i+2), (4*i+1), (4*i));
            this.indices.push((4*i+3), (4*i+1), (4*i+2));
            
            ang += alphaAng;
        }
        
        
        // Store the total number of vertices for the side faces
        const sideVerticesCount = this.vertices.length / 3;
        
        // Bottom face (at z=0)
        this.vertices.push(0, 0, 0);  // Center point of bottom face
        this.normals.push(0, 0, -1);  // Normal pointing down
        this.texCoords.push(0.5, 0.5);
        
        ang = 0;
        // Vertices around bottom perimeter
        for (var i = 0; i < this.slices; i++) {
            this.vertices.push(Math.cos(ang), Math.sin(ang), 0);
            this.normals.push(0, 0, -1);

            const texS = 0.5 + 0.5 * Math.cos(ang);
            const texT = 0.5 + 0.5 * Math.sin(ang);
            this.texCoords.push(texS, texT);
            
            ang += alphaAng;
        }
        
        // Bottom face indices - clockwise winding when looking from below
        for (var i = 0; i < this.slices; i++) {
            this.indices.push(
                sideVerticesCount,  // Center point
                sideVerticesCount + 1 + ((i + 1) % this.slices),
                sideVerticesCount + 1 + i
            );

            this.indices.push(
                sideVerticesCount + 1 + i,  // Center point
                sideVerticesCount + 1 + ((i + 1) % this.slices),
                sideVerticesCount
            );
        }

        
        
        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }

    display(){
        this.scene.waterMaterial.apply();
        super.display();
    }
}