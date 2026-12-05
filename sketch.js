
function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    angleMode(DEGREES);
    normalMaterial();
}

function draw() {
    background(250);

    // FIGURA 1: CILINDRO
    push();
    translate(0, 0, 0);
    rotateWithFrameCount();
    cylinder(65, 150, 32, 2);
    pop();

    // FIGURA 2: PLANO RECTANGULAR
    // Atraviesa el cilindro por el centro
    push();
    translate(0, 0, 0);
    rotateWithFrameCount();
    rotateY(90);
    plane(190, 55);
    pop();

    // FIGURA 3: CUBO
    push();
    translate(-width * 0.25, -height * 0.20, 0);
    rotateWithFrameCount();
    box(85, 85, 85);
    pop();

    // FIGURA 4: ELIPSOIDE
    push();
    translate(width * 0.25, height * 0.20, 0);
    rotateWithFrameCount();
    ellipsoid(45, 75, 40);
    pop();
}

// ROTACIÓN
function rotateWithFrameCount() {
    rotateZ(frameCount * 0.4);
    rotateX(frameCount * 0.4);
    rotateY(frameCount * 0.4);
}

// AJUSTAR TAMAÑO DE PANTALLA
function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}
