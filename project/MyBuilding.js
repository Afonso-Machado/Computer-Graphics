import {CGFobject, CGFappearance} from '../lib/CGF.js';
import {MyUnitCube} from './MyUnitCube.js';

/**
 * MyBuilding
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyBuilding extends CGFobject { //tudo o que é desenhado tem de extender de CGFobject
    constructor(scene, width, nFloors, nWindows, windowText, color) {
        super(scene);
        this.width = width;
        this.nFloors = nFloors;
        this.nWindows = nWindows;
        this.windowText = windowText;
        this.color = color;
        this.unitCUbe = new MyUnitCube(scene);
        this.initTexture();
    }

    initTexture() {
        // Create building material
        this.buildingMaterial = new CGFappearance(this.scene);
        this.buildingMaterial.setAmbient(0.1, 0.1, 0.1, 1);
        this.buildingMaterial.setDiffuse(this.color[0], this.color[1], this.color[2], 1);
    }

    display(){
        const proportion = 0.75;
        const main_building_width = this.width / (1 + 2 * proportion);
        const floor_height = 5;
        
        // Apply Material
        this.buildingMaterial.apply();
        
        // Main Building
        this.scene.pushMatrix();
        
        this.scene.scale(main_building_width, this.nFloors * floor_height, main_building_width);
        this.unitCUbe.display();

        this.scene.popMatrix();

        // Left Building
        this.scene.pushMatrix();
        this.scene.translate(-main_building_width * 0.75,0,0);
        
        this.scene.scale(main_building_width * 0.75, this.nFloors * floor_height - 1, main_building_width * 0.75);
        this.unitCUbe.display();

        this.scene.popMatrix();

        // Right Building
        this.scene.pushMatrix();
        this.scene.translate(main_building_width * 0.75,0,0);
        this.scene.scale(main_building_width * 0.75, this.nFloors * floor_height - 1, main_building_width * 0.75);
        this.unitCUbe.display();

        this.scene.popMatrix();
    }
   
}

