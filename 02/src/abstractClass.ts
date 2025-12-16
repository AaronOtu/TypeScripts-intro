abstract class TakePhotos {
  constructor(public cameraMode: string, public filter: string) {}

  // Abstract method to be implemented by subclasses
  abstract getSepia(): void
  getReelTime():number{
    return 8;
  }
}

// const hc = new TakePhotos("portrait", "vintage", 3);  you can't create an instance of an abstract class

class Instagrams extends TakePhotos {
  constructor(
    public cameraMode: string,
    public filter: string,
    public burst: number
  ) {
    super(cameraMode, filter);
  }

  getSepia(): void {
    console.log('object is sepia');
  }
}


const hc = new Instagrams("portrait", "vintage", 3);
hc.getReelTime();