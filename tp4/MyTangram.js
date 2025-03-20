import {CGFobject, CGFappearance} from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
/**
 * MyTangram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTangram extends CGFobject { //tudo o que é desenhado tem de extender de CGFobject
    constructor(scene) {
        super(scene);

        this.diamond = new MyDiamond(scene);
        this.triangle = new MyTriangle(scene);
        this.parallelogram = new MyParallelogram(scene);
        this.triangleSmall = new MyTriangleSmall(scene);
        this.triangleBig = new MyTriangleBig(scene);
        
    }
    
    display() {
        // Transformation matrix definition
        const matrixTranslate = [
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            -1, 0, 0, 1
            ];

        const matrixRotate = [
            Math.cos(-25*(Math.PI/180)), Math.sin(-25*(Math.PI/180)), 0, 0,
            -Math.sin(-25*(Math.PI/180)), Math.cos(-25*(Math.PI/180)), 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
            ];
        
        // Material apply
        this.scene.tangramMaterial.apply();

        // Diamong transformations
        this.scene.pushMatrix();
        
        this.scene.multMatrix(matrixRotate);
        this.scene.multMatrix(matrixTranslate);
        
        this.diamond.display();
        
        this.scene.popMatrix();

        // Blue Big Triangle transformations
        this.scene.pushMatrix();
        
        this.scene.translate(-0.2, -2.05, 0);

        this.triangleBig.texCoords = [
            1, 0,
            0.5, 0.5,
            0, 0
        ];
        this.triangleBig.updateTexCoordsGLBuffers();
        this.triangleBig.display();
        
        this.scene.popMatrix();

        // Orange Big Triangle transformations
        this.scene.pushMatrix();
        
        this.scene.rotate(90*(Math.PI/180), 0, 0, 1)
        this.scene.translate(-0.3, -2.05, 0)
        
        this.triangleBig.texCoords = [
            1, 1,
            0.5, 0.5,
            1, 0
        ];
        this.triangleBig.updateTexCoordsGLBuffers();
        this.triangleBig.display();
        
        this.scene.popMatrix();

        // Pink Medium Triangle transformations
        this.scene.pushMatrix();

        this.scene.translate(0.65, 1.7, 0)
        this.scene.rotate(135*(Math.PI/180), 0, 0, 1)

        this.triangle.display();
        
        this.scene.popMatrix();

        // Yellow Parallelogram transformations
        this.scene.pushMatrix();

        this.scene.translate(1, -2.05, 0)
        this.scene.rotate(45*(Math.PI/180), 0, 0, 1)
        this.scene.rotate(180*(Math.PI/180), 0, 1, 0)

        this.parallelogram.display();
        
        this.scene.popMatrix();

        // Red Small Triangle transformations
        this.scene.pushMatrix();

        this.scene.translate(0.65, 3.8, 0)
        this.scene.rotate(90*(Math.PI/180), 0, 0, 1)
        
        this.triangleSmall.texCoords = [
            0.25, 0.75,
            0.5, 0.5,
            0.75, 0.75
        ];
        this.triangleSmall.updateTexCoordsGLBuffers();
        this.triangleSmall.display();
        
        this.scene.popMatrix();

        // Purple Small Triangle transformations
        this.scene.pushMatrix();

        this.scene.translate(-0.2, 3.1, 0)
        this.scene.rotate(150*(Math.PI/180), 0, 0, 1)
        this.triangleSmall.texCoords = [
            0, 0,
            0.25, 0.25,
            0, 0.5
        ];
        this.triangleSmall.updateTexCoordsGLBuffers();
        this.triangleSmall.display();
        
        this.scene.popMatrix();
    }
    enableNormalViz(){
        this.diamond.enableNormalViz();
        this.triangle.enableNormalViz();
        this.parallelogram.enableNormalViz();
        this.triangleBig.enableNormalViz();
        this.triangleSmall.enableNormalViz();
    }
}

