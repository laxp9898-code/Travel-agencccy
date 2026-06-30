/*==========================================
LUXTRAVEL - three.js (Part 1)
Interactive 3D Hero
==========================================*/

const container = document.getElementById("three-container");

if (container) {

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
60,
window.innerWidth/window.innerHeight,
0.1,
1000
);

camera.position.z = 8;

const renderer = new THREE.WebGLRenderer({
alpha:true,
antialias:true
});

renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

container.appendChild(renderer.domElement);

/*================ LIGHTS ================*/

const ambient = new THREE.AmbientLight(0xffffff,1.2);
scene.add(ambient);

const pointLight = new THREE.PointLight(0xffd56a,4);
pointLight.position.set(6,5,8);
scene.add(pointLight);

/*================ GLOBE ================*/

const globeGeometry = new THREE.SphereGeometry(2,64,64);

const globeMaterial = new THREE.MeshPhysicalMaterial({

color:0x0d2b45,

metalness:.25,

roughness:.4,

clearcoat:1,

emissive:0x001122,

emissiveIntensity:.5

});

const globe = new THREE.Mesh(
globeGeometry,
globeMaterial
);

scene.add(globe);

/*================ GOLD RING ================*/

const ringGeometry = new THREE.TorusGeometry(
2.7,
0.05,
32,
200
);

const ringMaterial = new THREE.MeshStandardMaterial({

color:0xd4af37,

metalness:1,

roughness:.15

});

const ring = new THREE.Mesh(
ringGeometry,
ringMaterial
);

ring.rotation.x=Math.PI/2.5;

scene.add(ring);

/*================ STARS ================*/

const starGeometry=new THREE.BufferGeometry();

const starCount=2500;

const starVertices=[];

for(let i=0;i<starCount;i++){

starVertices.push(

(Math.random()-0.5)*150,

(Math.random()-0.5)*150,

(Math.random()-0.5)*150

);

}

starGeometry.setAttribute(

"position",

new THREE.Float32BufferAttribute(
starVertices,
3
)

);

const starMaterial=new THREE.PointsMaterial({

size:.12,

color:0xffffff

});

const stars=new THREE.Points(
starGeometry,
starMaterial
);

scene.add(stars);

/*================ PARTICLES ================*/

const particleGeometry=new THREE.BufferGeometry();

const particleVertices=[];

for(let i=0;i<700;i++){

particleVertices.push(

(Math.random()-0.5)*25,

(Math.random()-0.5)*25,

(Math.random()-0.5)*25

);

}

particleGeometry.setAttribute(

"position",

new THREE.Float32BufferAttribute(
particleVertices,
3
)

);

const particleMaterial=new THREE.PointsMaterial({

size:.06,

color:0xd4af37

});

const particles=new THREE.Points(

particleGeometry,

particleMaterial

);

scene.add(particles);
/*==========================================
LUXTRAVEL - three.js (Part 2)
Animation • Mouse Controls • Responsive
==========================================*/

// Mouse Movement

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove",(event)=>{

mouseX=(event.clientX/window.innerWidth-0.5)*2;
mouseY=(event.clientY/window.innerHeight-0.5)*2;

});

/*================ FLOATING CLOUDS ================*/

const cloudGeometry = new THREE.SphereGeometry(0.4,24,24);

const cloudMaterial = new THREE.MeshStandardMaterial({

color:0xffffff,

transparent:true,

opacity:.12

});

const clouds=[];

for(let i=0;i<18;i++){

const cloud=new THREE.Mesh(cloudGeometry,cloudMaterial);

cloud.position.set(

(Math.random()-0.5)*12,

(Math.random()-0.5)*6,

(Math.random()-0.5)*5

);

cloud.scale.setScalar(Math.random()*2+1);

scene.add(cloud);

clouds.push(cloud);

}

/*================ AIRPLANE ================*/

const airplane = new THREE.Group();

const body = new THREE.Mesh(

new THREE.CylinderGeometry(.08,.08,1.2,16),

new THREE.MeshStandardMaterial({

color:0xffffff,

metalness:.6,

roughness:.4

})

);

body.rotation.z=Math.PI/2;

airplane.add(body);

const wing = new THREE.Mesh(

new THREE.BoxGeometry(.7,.03,.22),

new THREE.MeshStandardMaterial({

color:0xd4af37

})

);

airplane.add(wing);

airplane.position.set(-7,1,0);

scene.add(airplane);

/*================ ANIMATION LOOP ================*/

function animate(){

requestAnimationFrame(animate);

globe.rotation.y+=0.003;

ring.rotation.z+=0.004;

stars.rotation.y+=0.0005;

particles.rotation.y+=0.0015;

airplane.position.x+=0.03;

if(airplane.position.x>7){

airplane.position.x=-7;

}

clouds.forEach((cloud,index)=>{

cloud.position.x+=0.002+(index*0.0002);

if(cloud.position.x>8){

cloud.position.x=-8;

}

});

camera.position.x+=(mouseX*0.8-camera.position.x)*0.05;

camera.position.y+=(-mouseY*0.8-camera.position.y)*0.05;

camera.lookAt(scene.position);

renderer.render(scene,camera);

}

animate();

/*================ WINDOW RESIZE ================*/

window.addEventListener("resize",()=>{

camera.aspect=window.innerWidth/window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(window.innerWidth,window.innerHeight);

});