import {CGFinterface, dat} from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        // call CGFinterface init
        super.init(application);
        
        // init GUI. For more information on the methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
        this.gui = new dat.GUI();

        //Checkbox element in GUI
        this.gui.add(this.scene, 'displayAxis').name('Display Axis');

        //Checkbox element for diamond
        this.gui.add(this.scene, 'displayDiamond').name('Display Diamond');

        //Checkbox element for triangle
        this.gui.add(this.scene, 'displayTriangle').name('Display Triangle');

        //Checkbox element for parallelogram
        this.gui.add(this.scene, 'displayParallelogram').name('Display Parallelo');

        //Checkbox element for TS
        this.gui.add(this.scene, 'displayTS').name('Display TS');

        //Checkbox element for TB
        this.gui.add(this.scene, 'displayTB').name('Display TB');

        //Slider element in GUI
        this.gui.add(this.scene, 'scaleFactor', 0.1, 5).name('Scale Factor');

        return true;
    }
}