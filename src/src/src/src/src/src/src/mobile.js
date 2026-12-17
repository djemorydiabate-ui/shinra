export function setupMobile(controls) {
  const pad=document.getElementById("joystick");
  const stick=document.getElementById("stick");

  let pointer=null;

  function move(e) {
    if(e.pointerId!==pointer) return;

    const r=pad.getBoundingClientRect();
    let x=(e.clientX-r.left-r.width/2)/(r.width*.37);
    let z=(e.clientY-r.top-r.height/2)/(r.height*.37);
    const length=Math.max(1,Math.hypot(x,z));

    x/=length;
    z/=length;

    controls.axis.x=x;
    controls.axis.z=z;

    stick.style.transform=
      `translate(${x*r.width*.30}px,${z*r.height*.30}px)`;
  }

  pad.addEventListener("pointerdown",e=>{
    if(pointer!==null) return;
    pointer=e.pointerId;
    pad.setPointerCapture(pointer);
    move(e);
  });

  pad.addEventListener("pointermove",move);

  function release(e) {
    if(e.pointerId!==pointer) return;
    pointer=null;
    controls.axis.x=0;
    controls.axis.z=0;
    stick.style.transform="";
  }

  for(const event of ["pointerup","pointercancel",
    "lostpointercapture"]) {
    pad.addEventListener(event,release);
  }

  for(const button of document.querySelectorAll("[data-action]")) {
    const action=button.dataset.action;

    button.addEventListener("pointerdown",e=>{
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      controls.down(action);
    });

    for(const event of ["pointerup","pointercancel",
      "lostpointercapture"]) {
      button.addEventListener(event,()=>controls.up(action));
    }
  }

  document.addEventListener("contextmenu",e=>{
    if(controls.active) e.preventDefault();
  });
}
