import {CGFobject, CGFappearance} from '../lib/CGF.js';
import { MyTree } from './MyTree.js';

/**
 * MyForest
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyForest extends CGFobject {
    constructor(scene, n_linhas, n_colunas) {
        super(scene);

        this.width = 50;
        this.height = 70;

        this.n_linhas = n_linhas;
        this.n_colunas = n_colunas;

        // Tree creation (Done once)
        this.trees = [];
        this.offsets = [];
        this.treePositions = [];


        for(let i = 0; i < this.n_linhas; i++){
            for(let j = 0; j < this.n_colunas; j++){
                // Calculating offset
                const offset_x = (Math.random() - 0.5) * 2 * ((this.width / this.n_linhas) / 4);
                const offset_z = (Math.random() - 0.5) * 2 * ((this.height / this.n_colunas) / 4);
                this.offsets.push([offset_x, offset_z])
                
                // Randomizing tree parameters
                const x_rotation = (Math.random()*2 - 1) * 10;
                const z_rotation = (Math.random()*2 - 1) * 10;
                const radius = 1 + Math.random() * 4;
                const height = (radius* 30) / 4;
                const color = [0.2, 0.24 + Math.random() * (0.5 - 0.24), 0.16];

                // Calculate and store position
                const x_pos = i * (this.width / this.n_linhas) + offset_x;
                const z_pos = j * (this.height / this.n_colunas) + offset_z;
                const position = {x: x_pos + 30, z: z_pos + 30};
                this.treePositions.push(position);

                // Storing created tree
                let tree = new MyTree(this.scene, x_rotation, z_rotation, radius, height, color,position);
                this.trees.push(tree);
            }
        }
    }

    display(){
        
        for(let i = 0; i < this.n_linhas; i++){
            for(let j = 0; j < this.n_colunas; j++){
                this.scene.pushMatrix();
                const offset = this.offsets[j*this.n_linhas + i];

                this.scene.translate(i * (this.width / this.n_linhas) + offset[0], 0, j * (this.height / this.n_colunas) + offset[1]);
                const index = j * this.n_linhas + i;
                const position = this.treePositions[index];
                this.trees[j*this.n_linhas + i].display();
                this.scene.popMatrix();
            }
        }
      
    }

    
   

    
}

