"use strict";
class TakePhotos {
    constructor(cameraMode, filter) {
        this.cameraMode = cameraMode;
        this.filter = filter;
    }
    getReelTime() {
        return 8;
    }
}
// const hc = new TakePhotos("portrait", "vintage", 3);  you can't create an instance of an abstract class
class Instagrams extends TakePhotos {
    constructor(cameraMode, filter, burst) {
        super(cameraMode, filter);
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
    getSepia() {
        console.log('object is sepia');
    }
}
const hc = new Instagrams("portrait", "vintage", 3);
hc.getReelTime();
