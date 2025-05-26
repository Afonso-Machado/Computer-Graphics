import {CGFobject, CGFappearance} from '../lib/CGF.js';
import {MyCone} from "./MyCone.js";
import {MyPyramid} from "./MyPyramid.js";

/**
 * MyTree
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTree extends CGFobject {
    constructor(scene, x_rotation, z_rotation, radius, height, color, position = null) {
        super(scene);

        this.x_rotation = x_rotation;
        this.z_rotation = z_rotation;
        this.radius = radius;
        this.height = height;
        this.color = color;

        this.position = position || { x: 0, z: 0};

        console.log("Tree position: ", this.position);
        
        this.tronco = new MyCone(scene,20);
        this.folhas = new MyPyramid(scene,6);

        this.piramid_radius = radius * 3;
        this.copa_height = height * 0.7;
        this.distanceBetweenPyramids = 5;
        this.n_piramides = Math.max(1, Math.ceil(this.copa_height / this.distanceBetweenPyramids));
        this.pyramid_height = this.distanceBetweenPyramids * 2;
        
        this.initTexture();
    }

    initTexture() {
        // TODO: Make it so the texture is not repeated

        // Create wood material
        this.coneMaterial = new CGFappearance(this.scene);
        this.coneMaterial.loadTexture("textures/wood.jpg");
        this.coneMaterial.setTextureWrap('REPEAT', 'REPEAT');

        this.copaMaterial = new CGFappearance(this.scene);
        this.copaMaterial.setAmbient(this.color[0] * 0.1, this.color[1] * 0.1, this.color[2] * 0.1, 1);
        this.copaMaterial.setDiffuse(this.color[0], this.color[1], this.color[2], 1);
        this.copaMaterial.loadTexture("textures/leaves.jpg");
        this.copaMaterial.setTextureWrap('REPEAT', 'REPEAT');

        this.burnedConeMaterial = new CGFappearance(this.scene);
        this.burnedConeMaterial.setAmbient(0.1, 0.1, 0.1, 1);
        this.burnedConeMaterial.setDiffuse(0.2, 0.24, 0.16, 1);
        this.burnedConeMaterial.loadTexture("textures/burned_wood.jpg");
        this.burnedConeMaterial.setTextureWrap('REPEAT', 'REPEAT');


        this.burnedCopaMaterial = new CGFappearance(this.scene);
        this.burnedCopaMaterial.setAmbient(0.1, 0.1, 0.1, 1);
        this.burnedCopaMaterial.setDiffuse(0.2, 0.24, 0.16, 1);
        this.burnedCopaMaterial.loadTexture("textures/burned_leaves.jpg");
        this.burnedCopaMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    display(){
        // Display the trunk
        this.scene.pushMatrix();

        this.scene.rotate(this.x_rotation * (Math.PI/180), 1, 0, 0);
        this.scene.rotate(this.z_rotation * (Math.PI/180), 0, 0, 1);
        
        this.scene.pushMatrix();

        this.scene.scale(this.radius, this.height, this.radius);
        
        if(!this.scene.isFireBurning && this.isTreeBurned(this.position.x, this.position.z)) {
            this.burnedConeMaterial.apply();
        }
        else this.coneMaterial.apply();
        this.tronco.display();

        this.scene.popMatrix();

        let pyramid_radius = this.piramid_radius;

        for(let i = 0; i < this.n_piramides; i++){
            this.scene.pushMatrix();
            
            this.scene.translate(0, this.height * 0.2 + (i * this.distanceBetweenPyramids), 0);
            this.scene.scale(pyramid_radius, this.pyramid_height, pyramid_radius);
            
            pyramid_radius -= pyramid_radius * 0.1;
            
            if(!this.scene.isFireBurning && this.isTreeBurned(this.position.x, this.position.z)) {
                this.burnedCopaMaterial.apply();
            }
            else this.copaMaterial.apply();
            this.folhas.display();
            
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }

    isTreeBurned(x, z) {
        if(x > this.scene.firePos[0] && x < this.scene.firePos[0] + 25 &&
           z > this.scene.firePos[2] && z < this.scene.firePos[2] + 25) {
            return true;
        }
        return false;
    }
}

