import { CGFobject, CGFappearance } from "../lib/CGF.js";
import { MyUnitCube } from "./MyUnitCube.js";
import { MyWindow } from "./MyWindow.js";
import { MyQuad } from "./MyQuad.js";
import { MyCylinder } from "./MyCylinder.js";

/**
 * MyBuilding
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyBuilding extends CGFobject {
  constructor(scene, width, nFloors, nWindows, windowText, color) {
    super(scene);

    this.width = width;
    this.nFloors = nFloors;
    this.floor_height = 10;
    this.nWindows = nWindows;
    this.windowText = windowText;
    this.color = color;

    this.heliInManoeuver = false;

    this.unitCube = new MyUnitCube(scene);
    this.window = new MyWindow(scene, windowText);
    this.sign = new MyQuad(scene);
    this.door = new MyQuad(scene);
    this.quad = new MyQuad(scene);
    this.signalBeacon = new MyCylinder(scene, 10, 3);

    this.initTexture();
  }

  initTexture() {
    // Create building material
    this.buildingMaterial = new CGFappearance(this.scene);
    this.buildingMaterial.setAmbient(
      this.color[0] * 0.1,
      this.color[1] * 0.1,
      this.color[2] * 0.1,
      1
    );
    this.buildingMaterial.setDiffuse(
      this.color[0],
      this.color[1],
      this.color[2],
      1
    );

    this.heliportMaterial = new CGFappearance(this.scene);
    this.heliportMaterial.loadTexture("textures/heliport.png");
    this.heliportMaterial.setTextureWrap("REPEAT", "REPEAT");
    this.heliportMaterial.setAmbient(0.4, 0.4, 0.4, 1);
    this.heliportMaterial.setDiffuse(1, 1, 1, 1);

    this.doorMaterial = new CGFappearance(this.scene);
    this.doorMaterial.loadTexture("textures/door.jpg");
    this.doorMaterial.setTextureWrap("REPEAT", "REPEAT");
    this.doorMaterial.setAmbient(0.4, 0.4, 0.4, 1);
    this.doorMaterial.setDiffuse(1, 1, 1, 1);

    this.signMaterial = new CGFappearance(this.scene);
    this.signMaterial.loadTexture("textures/bombeiros.png");
    this.signMaterial.setTextureWrap("REPEAT", "REPEAT");
    this.signMaterial.setAmbient(0.4, 0.4, 0.4, 1);
    this.signMaterial.setDiffuse(1, 1, 1, 1);

    this.signalBeaconMaterial = new CGFappearance(this.scene);
  }

  display() {
    // Structure dimensions
    const width_proportion = 0.9;
    const depth_proportion = 0.75;
    const translate_proportion = width_proportion + (1 - width_proportion) / 2;
    const main_building_width = this.width / (1 + 2 * width_proportion);

    // Window dimensions
    const window_size = this.floor_height * 0.5;
    const main_window_spacing = main_building_width / this.nWindows;
    const side_window_spacing =
      (main_building_width * width_proportion) / this.nWindows;

    // Main Building - Structure
    this.scene.pushMatrix();

    this.scene.translate(0, (this.nFloors * this.floor_height) / 2, 0);
    this.scene.scale(
      main_building_width,
      this.nFloors * this.floor_height,
      main_building_width
    );
    this.buildingMaterial.apply();
    this.unitCube.display();

    this.scene.popMatrix();

    // Main Building - Roof
    this.scene.pushMatrix();

    this.scene.translate(0, this.nFloors * this.floor_height + 0.1, 0);
    this.scene.rotate(-90 * (Math.PI / 180), 1, 0, 0);
    this.scene.scale(main_building_width, main_building_width, 1);

    if (this.scene.up) {
      this.heliportMaterial.apply();
      this.scene.heliportUpTexture.bind(1);

      this.scene.setActiveShader(
        this.scene.shaders[this.scene.HELIPORT_SHADER]
      );
    } else if (this.scene.down) {
      this.heliportMaterial.apply();
      this.scene.heliportDownTexture.bind(1);
      this.scene.setActiveShader(
        this.scene.shaders[this.scene.HELIPORT_SHADER]
      );
    } else this.heliportMaterial.apply();

    this.quad.display();
    this.scene.setActiveShader(this.scene.defaultShader);

    this.scene.popMatrix();

    if (this.heliInManoeuver && this.scene.heli.isWaterBucketEmpty) {
      this.signalBeaconBaseBrightness = 0.6;
      this.signalBeaconPulseAmplitude = 0.3;
      this.signalBeaconPulseFrequency = 2;

      const time = this.scene.time || 0;
      const pulseValue =
        this.signalBeaconBaseBrightness +
        this.signalBeaconPulseAmplitude *
          Math.sin(time * Math.PI * this.signalBeaconPulseFrequency);

      this.signalBeaconMaterial.setEmission(pulseValue, pulseValue * 0.6, 0, 1);
      this.signalBeaconMaterial.apply();
    } else {
      this.signalBeaconMaterial.setEmission(0.2, 0.12, 0, 1);
      this.signalBeaconMaterial.apply();
    }

    // Signal Beacon
    this.scene.pushMatrix();

    this.scene.translate(
      -main_building_width / 2 + 1.5,
      this.nFloors * this.floor_height + 0.1,
      -main_building_width / 2 + 1.5
    );
    this.scene.rotate(-90 * (Math.PI / 180), 1, 0, 0);
    this.scene.scale(0.5, 0.5, 1);
    this.signalBeacon.display();
    this.scene.popMatrix();

    // Signal Beacon
    this.scene.pushMatrix();

    this.scene.translate(
      -main_building_width / 2 + 1.5,
      this.nFloors * this.floor_height + 0.1,
      main_building_width / 2 - 1.5
    );
    this.scene.rotate(-90 * (Math.PI / 180), 1, 0, 0);
    this.scene.scale(0.5, 0.5, 1);
    this.signalBeacon.display();
    this.scene.popMatrix();

    // Signal Beacon
    this.scene.pushMatrix();

    this.scene.translate(
      main_building_width / 2 - 1.5,
      this.nFloors * this.floor_height + 0.1,
      main_building_width / 2 - 1.5
    );
    this.scene.rotate(-90 * (Math.PI / 180), 1, 0, 0);
    this.scene.scale(0.5, 0.5, 1);
    this.signalBeacon.display();
    this.scene.popMatrix();

    // Signal Beacon
    this.scene.pushMatrix();

    this.scene.translate(
      main_building_width / 2 - 1.5,
      this.nFloors * this.floor_height + 0.1,
      -main_building_width / 2 + 1.5
    );
    this.scene.rotate(-90 * (Math.PI / 180), 1, 0, 0);
    this.scene.scale(0.5, 0.5, 1);
    this.signalBeacon.display();
    this.scene.popMatrix();

    // Main Building - Windows
    for (let i = 1; i < this.nFloors; i++) {
      for (let j = 0; j < this.nWindows; j++) {
        const window_x_position =
          -main_building_width / 2 +
          main_window_spacing * j +
          main_window_spacing / 2;

        this.scene.pushMatrix();

        this.scene.translate(
          window_x_position,
          this.floor_height * i + this.floor_height / 2,
          main_building_width / 2 + 0.1
        );
        this.scene.scale(window_size, window_size, 1);
        this.window.display();

        this.scene.popMatrix();
      }
    }

    // Main Building - First Floor Sign
    this.scene.pushMatrix();

    this.scene.translate(
      0,
      this.floor_height - 0.65,
      main_building_width / 2 + 0.1
    );
    this.scene.scale(main_building_width * 0.4, this.floor_height * 0.2, 1);
    this.signMaterial.apply();
    this.sign.display();

    this.scene.popMatrix();

    // Main Building - First Floor Door
    this.scene.pushMatrix();

    this.scene.translate(
      0,
      this.floor_height * 0.35,
      main_building_width / 2 + 0.1
    );
    this.scene.scale(main_building_width * 0.3, this.floor_height * 0.7, 1);
    this.doorMaterial.apply();
    this.door.display();

    this.scene.popMatrix();

    // Left Building - Structure
    this.scene.pushMatrix();

    this.scene.translate(
      -main_building_width * translate_proportion,
      ((this.nFloors - 1) * this.floor_height) / 2,
      -(main_building_width * ((1 - depth_proportion) / 2))
    );
    this.scene.scale(
      main_building_width * width_proportion,
      (this.nFloors - 1) * this.floor_height,
      main_building_width * depth_proportion
    );

    this.buildingMaterial.apply();
    this.unitCube.display();

    this.scene.popMatrix();

    // Left Building - Windows
    for (let i = 0; i < this.nFloors - 1; i++) {
      for (let j = 0; j < this.nWindows; j++) {
        const window_x_position =
          -main_building_width / 2 -
          main_building_width * width_proportion +
          side_window_spacing * j +
          side_window_spacing / 2;

        this.scene.pushMatrix();

        this.scene.translate(
          window_x_position,
          this.floor_height * i + this.floor_height / 2,
          (main_building_width * depth_proportion) / 2 -
            main_building_width * ((1 - depth_proportion) / 2) +
            0.1
        );
        this.scene.scale(window_size, window_size, 1);
        this.window.display();

        this.scene.popMatrix();
      }
    }

    // Right Building - Structure
    this.scene.pushMatrix();

    this.scene.translate(
      main_building_width * translate_proportion,
      ((this.nFloors - 1) * this.floor_height) / 2,
      -(main_building_width * ((1 - depth_proportion) / 2))
    );
    this.scene.scale(
      main_building_width * width_proportion,
      (this.nFloors - 1) * this.floor_height,
      main_building_width * depth_proportion
    );
    this.buildingMaterial.apply();
    this.unitCube.display();

    this.scene.popMatrix();

    // Right Building - Windows
    for (let i = 0; i < this.nFloors - 1; i++) {
      for (let j = 0; j < this.nWindows; j++) {
        const window_x_position =
          main_building_width / 2 +
          main_building_width * width_proportion -
          side_window_spacing * j -
          side_window_spacing / 2;

        this.scene.pushMatrix();

        this.scene.translate(
          window_x_position,
          this.floor_height * i + this.floor_height / 2,
          (main_building_width * depth_proportion) / 2 -
            main_building_width * ((1 - depth_proportion) / 2) +
            0.1
        );
        this.scene.scale(window_size, window_size, 1);
        this.window.display();

        this.scene.popMatrix();
      }
    }
  }
}
