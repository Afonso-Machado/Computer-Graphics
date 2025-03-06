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

        // Diamong transformations
        this.scene.pushMatrix(); //dar push à matrix transformada atual (default)
        this.scene.multMatrix(matrixRotate);
        this.scene.multMatrix(matrixTranslate);
        /* 1.5
        For the previous alinea 
         const diamon_color = this.scene.hexToRgbA("#00ff01");
            // Wood appearence (no ambient, no specular)
            this.material4 = new CGFappearance(this.scene);
            this.material4.setAmbient(diamon_color[0], diamon_color[1], diamon_color[2], 1.0);
            this.material4.setDiffuse(diamon_color[0], diamon_color[1], diamon_color[2], 1.0);
            this.material4.setSpecular(0.8,0.8, 0.8, 1.0);
            this.material4.setShininess(10.0);
            this.material4.apply(); 
        */
       //this one for 1.6
        this.scene.customMaterial.apply();
        
        this.diamond.display();

        

        this.scene.popMatrix();

        // Blue Big Triangle transformations
        this.scene.pushMatrix();
        
        this.scene.translate(-0.2, -2.05, 0)

        const Tbig_color = this.scene.hexToRgbA("#019bfe");
            // Wood appearence (no ambient, no specular)
            this.material5 = new CGFappearance(this.scene);
            this.material5.setAmbient(Tbig_color[0], Tbig_color[1], Tbig_color[2], 1.0);
            this.material5.setDiffuse(Tbig_color[0], Tbig_color[1], Tbig_color[2], 1.0);
            this.material5.setSpecular(0.8,0.8, 0.8, 1.0);
            this.material5.setShininess(10.0);
        
        this.material5.apply();
        this.triangleBig.display();
        
        this.scene.popMatrix();

        // Orange Big Triangle transformations
        this.scene.pushMatrix();
        
        this.scene.rotate(90*(Math.PI/180), 0, 0, 1)
        this.scene.translate(-0.3, -2.05, 0)

        const Tbig2_color = this.scene.hexToRgbA("#ff9a00");
            // Wood appearence (no ambient, no specular)
            this.material6 = new CGFappearance(this.scene);
            this.material6.setAmbient(Tbig2_color[0], Tbig2_color[1], Tbig2_color[2], 1.0);
            this.material6.setDiffuse(Tbig2_color[0], Tbig2_color[1], Tbig2_color[2], 1.0);
            this.material6.setSpecular(0.8,0.8, 0.8, 1.0);
            this.material6.setShininess(10.0);
        
        this.material6.apply();
        this.triangleBig.display();
        
        this.scene.popMatrix();

        // Pink Medium Triangle transformations
        this.scene.pushMatrix();

        this.scene.translate(0.65, 1.7, 0)
        this.scene.rotate(135*(Math.PI/180), 0, 0, 1)
        const Triangle = this.scene.hexToRgbA("#ff9bce");
            // Wood appearence (no ambient, no specular)
            this.material7 = new CGFappearance(this.scene);
            this.material7.setAmbient(Triangle[0], Triangle[1], Triangle[2], 1.0);
            this.material7.setDiffuse(Triangle[0], Triangle[1], Triangle[2], 1.0);
            this.material7.setSpecular(0.8,0.8, 0.8, 1.0);
            this.material7.setShininess(10.0);
        
        this.material7.apply();
        this.triangle.display();
        
        this.scene.popMatrix();

        // Yellow Parallelogram transformations
        this.scene.pushMatrix();

        this.scene.translate(1, -2.05, 0)
        this.scene.rotate(45*(Math.PI/180), 0, 0, 1)
        this.scene.rotate(180*(Math.PI/180), 0, 1, 0)
        const Pgram = this.scene.hexToRgbA("#fefe01");
            // Wood appearence (no ambient, no specular)
            this.material8 = new CGFappearance(this.scene);
            this.material8.setAmbient(Pgram[0], Pgram[1], Pgram[2], 1.0);
            this.material8.setDiffuse(Pgram[0], Pgram[1], Pgram[2], 1.0);
            this.material8.setSpecular(0.8,0.8, 0.8, 1.0);
            this.material8.setShininess(10.0);
        
        this.material8.apply();
        this.parallelogram.display();
        
        this.scene.popMatrix();

        // Red Small Triangle transformations
        this.scene.pushMatrix();

        this.scene.translate(0.65, 3.8, 0)
        this.scene.rotate(90*(Math.PI/180), 0, 0, 1)
        const SmallT = this.scene.hexToRgbA("#fe1b1b");
        // Wood appearence (no ambient, no specular)
        this.material9 = new CGFappearance(this.scene);
        this.material9.setAmbient(SmallT[0], SmallT[1], SmallT[2], 1.0);
        this.material9.setDiffuse(SmallT[0], SmallT[1], SmallT[2], 1.0);
        this.material9.setSpecular(0.8,0.8, 0.8, 1.0);
        this.material9.setShininess(10.0);
    
    this.material9.apply();
        this.triangleSmall.display();
        
        this.scene.popMatrix();

        // Purple Small Triangle transformations
        this.scene.pushMatrix();

        this.scene.translate(-0.2, 3.1, 0)
        this.scene.rotate(150*(Math.PI/180), 0, 0, 1)

        const SmallT2 = this.scene.hexToRgbA("#9751be");
        // Wood appearence (no ambient, no specular)
        this.material10 = new CGFappearance(this.scene);
        this.material10.setAmbient(SmallT2[0], SmallT2[1], SmallT2[2], 1.0);
        this.material10.setDiffuse(SmallT2[0], SmallT2[1], SmallT2[2], 1.0);
        this.material10.setSpecular(0.8,0.8, 0.8, 1.0);
        this.material10.setShininess(10.0);
    
    this.material10.apply();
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

