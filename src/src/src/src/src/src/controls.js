export const defaults = {
  forward:"z",
  back:"s",
  left:"q",
  right:"d",
  jump:" ",
  light:"j",
  heavy:"k",
  special:"l",
  ultimate:"u",
  block:"i",
  dodge:"shift",
  lock:"f"
};

export class Controls {
  constructor() {
    this.bindings={...defaults};

    try {
      Object.assign(this.bindings,
        JSON.parse(localStorage.getItem("shinraKeys")||"{}")
      );
    } catch {}

    this.held=new Set();
    this.pressed=new Set();
    this.axis={x:0,z:0};
    this.rebind=null;
    this.active=false;

    window.addEventListener("keydown",e=>{
      const key=e.key.toLowerCase();

      if(this.rebind) {
        e.preventDefault();
        const old=this.bindings[this.rebind];

        for(const a in this.bindings) {
          if(this.bindings[a]===key) this.bindings[a]=old;
        }

        this.bindings[this.rebind]=key;
        this.rebind=null;

        try {
          localStorage.setItem(
            "shinraKeys",JSON.stringify(this.bindings)
          );
        } catch {}

        this.onChange?.();
        return;
      }

      if(!this.active) return;

      for(const a in this.bindings) {
        if(this.bindings[a]===key) {
          e.preventDefault();
          if(!e.repeat) this.down(a);
        }
      }
    });

    window.addEventListener("keyup",e=>{
      for(const a in this.bindings) {
        if(this.bindings[a]===e.key.toLowerCase())
          this.up(a);
      }
    });

    window.addEventListener("blur",()=>this.reset());
  }

  down(a) {
    if(!this.held.has(a)) this.pressed.add(a);
    this.held.add(a);
  }

  up(a) {
    this.held.delete(a);
  }

  reset() {
    this.held.clear();
    this.pressed.clear();
    this.axis.x=0;
    this.axis.z=0;
  }

  read() {
    const h=a=>Number(this.held.has(a));
    const input={
      x:h("right")-h("left")+this.axis.x,
      z:h("back")-h("forward")+this.axis.z,
      block:this.held.has("block")
    };

    for(const a of this.pressed) {
      if(a!=="block") input[a]=true;
    }

    this.pressed.clear();
    return input;
  }
}
