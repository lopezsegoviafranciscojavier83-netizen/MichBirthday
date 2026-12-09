const config = {
    type: Phaser.AUTO,

    width: 960,
    height: 540,

    backgroundColor: "#87CEEB",

    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 1000 },
            debug: false
        }
    },

    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

let mich;
let teclas;
let regalos;
let pastel;
let juegoTerminado = false;
let victoriaIniciada = false;
let preparandoSalto = false;

let textoRegalos;
let mensajeFinal;

let imagenCarta;
let fondoVictoria;
let tituloVictoria;
let botonCarta;
let botonReiniciar;

let regalosRecogidos = 0;
const TOTAL_REGALOS = 10;

function preload(){

    this.load.image(
        "carta1",
        "assets/carta1.png"
    );
    this.load.image(
        "carta2",
        "assets/carta2.png"
    );
    this.load.image(
    "carta",
    "assets/carta.png"
    );
    this.load.image(
    "regalo",
    "assets/regalo.png"
    );
    this.load.image(
    "pastel",
    "assets/pastel.png"
    );
    this.load.image(
    "nube1",
    "assets/nube1.png"
);

this.load.image(
    "nube2",
    "assets/nube2.png"
);

this.load.image(
    "nube3",
    "assets/nube3.png"
);
this.load.image(
    "nube4",
    "assets/nube4.png"
);

this.load.image(
    "nube5",
    "assets/nube5.png"
);

this.load.image(
    "nube6",
    "assets/nube6.png"
);

this.load.image(
    "piso",
    "assets/piso.png"
);

this.load.image(
    "pasto",
    "assets/pasto.png"
);

this.load.image(
    "pasto2",
    "assets/pasto2.png"
);

this.load.image(
    "pasto3",
    "assets/pasto3.png"
);

this.load.image(
    "pasto4",
    "assets/pasto4.png"
);

this.load.image(
    "piedra",
    "assets/piedra.png"
);

this.load.image(
    "hongo1",
    "assets/hongo1.png"
);

this.load.image(
    "hongo2",
    "assets/hongo2.png"
);
this.load.image(
    "tierra",
    "assets/tierra.png"
);

this.load.image(
    "arbol",
    "assets/arbol.png"
);
    this.load.spritesheet(
    "michIdle",
    "assets/mich1.png",
    {
        frameWidth: 32,
        frameHeight: 32
    }
    );
    this.load.spritesheet(
    "michCaminar",
    "assets/mich2.png",
    {
        frameWidth: 32,
        frameHeight: 32
    }
    );
    this.load.spritesheet(
    "michSalto",
    "assets/mich3.png",
    {
        frameWidth: 32,
        frameHeight: 32
    }
    );
    this.load.spritesheet(
    "michVictoria",
    "assets/mich4.png",
    {
        frameWidth: 32,
        frameHeight: 32
    }
    );
}

function create() {
    const decoraciones = [

    // 🌱 Inicio
    { tipo: "arbol", x: 350 },
    { tipo: "pasto", x: 450 },
    { tipo: "pasto2", x: 520 },
    { tipo: "hongo1", x: 620 },
    { tipo: "piedra", x: 760 },
    { tipo: "pasto", x: 920 },
    { tipo: "pasto3", x: 1080 },
    { tipo: "hongo2", x: 1320 },
    { tipo: "pasto4", x: 1500 },
    { tipo: "arbol", x: 1750 },

    // 🌳 Bosque
    { tipo: "pasto", x: 2200 },
    { tipo: "arbol", x: 2400 },
    { tipo: "hongo1", x: 2520 },
    { tipo: "pasto2", x: 2700 },
    { tipo: "piedra", x: 2880 },
    { tipo: "pasto", x: 3040 },
    { tipo: "hongo2", x: 3220 },
    { tipo: "pasto3", x: 3380 },
    { tipo: "arbol", x: 3600 },
    { tipo: "pasto", x: 3820 },

    // ☁️ Zona media
    { tipo: "pasto4", x: 4300 },
    { tipo: "hongo1", x: 4460 },
    { tipo: "pasto", x: 4620 },
    { tipo: "piedra", x: 4820 },
    { tipo: "pasto2", x: 5020 },
    { tipo: "arbol", x: 5250 },
    { tipo: "pasto", x: 5480 },
    { tipo: "hongo2", x: 5680 },
    { tipo: "pasto3", x: 5900 },
    { tipo: "piedra", x: 6120 },

    // 🌸 Jardín
    { tipo: "arbol", x: 6400 },
    { tipo: "pasto", x: 6540 },
    { tipo: "hongo1", x: 6700 },
    { tipo: "pasto4", x: 6880 },
    { tipo: "piedra", x: 7080 },
    { tipo: "pasto2", x: 7240 },
    { tipo: "hongo2", x: 7420 },
    { tipo: "pasto", x: 7600 },
    { tipo: "arbol", x: 7800 },
    { tipo: "pasto3", x: 8040 },

    // 🎂 Final
    { tipo: "pasto", x: 8350 },
    { tipo: "arbol", x: 8520 },
    { tipo: "hongo1", x: 8700 },
    { tipo: "pasto2", x: 8880 },
    { tipo: "piedra", x: 9060 },
    { tipo: "pasto", x: 9220 },
    { tipo: "hongo2", x: 9400 },
    { tipo: "pasto4", x: 9560 },
    { tipo: "arbol", x: 9720 }

];

const nubesFondo = [

    { tipo: "nube4", x: 200,  y: 80 },
    { tipo: "nube5", x: 700,  y: 150 },
    { tipo: "nube6", x: 1400, y: 90 },

    { tipo: "nube4", x: 2100, y: 220 },
    { tipo: "nube5", x: 2800, y: 120 },
    { tipo: "nube6", x: 3600, y: 70 },

    { tipo: "nube4", x: 4300, y: 180 },
    { tipo: "nube5", x: 5000, y: 110 },
    { tipo: "nube6", x: 5900, y: 200 },

    { tipo: "nube4", x: 6600, y: 90 },
    { tipo: "nube5", x: 7300, y: 170 },
    { tipo: "nube6", x: 8100, y: 80 },

    { tipo: "nube4", x: 8800, y: 210 },
    { tipo: "nube5", x: 9400, y: 120 }

];

for (let nube of nubesFondo) {

    let imagen = this.add.image(
        nube.x,
        nube.y,
        nube.tipo
    );

    imagen.setScale(2);

}

// decoraciones
for (let deco of decoraciones) {

    let y = 468;

    if (deco.tipo === "hongo1" || deco.tipo === "hongo2") {
        y = 448;
    }

    let imagen = this.add.image(
        deco.x,
        y,
        deco.tipo
    );

    if (deco.tipo === "hongo1" || deco.tipo === "hongo2") {
        imagen.setScale(2.2);
    }

}

// aquí empieza Michelle
    mich = this.physics.add.sprite(
    200,
    300,
    "michIdle"
    );
    mich.setScale(2.5);
    mich.y += 8;
    mich.body.setSize(10, 16);
    mich.body.setOffset(11, 15);
    mich.body.setCollideWorldBounds(true);
    // teclado
    teclas = this.input.keyboard.createCursorKeys();
    // suelo
    // suelo visual con tiles
// suelo visual con tiles de 32x32

for(let x = 0; x < 10000; x += 32){

    this.add.image(
        x,
        500,
        "piso"
    );

}
// 🟫 Tierra debajo del piso
for(let y = 532; y <= 1200; y += 32){

    for(let x = 0; x < 10000; x += 32){

        this.add.image(
            x,
            y,
            "tierra"
        );

    }

}


// suelo invisible para colisión
this.physics.world.setBounds(0, 0, 10000, 1200);

let suelo = this.add.rectangle(
    5000,
    500,
    10000,
    32
);

this.physics.add.existing(suelo, true);

this.physics.add.collider(mich, suelo);


    // grupo de regalos
// grupo de regalos
regalos = this.physics.add.staticGroup();


// regalo 1 (encima de plataforma 1)
const posicionesRegalos = [

    // 🌱 Inicio
    { x: 350,  y: 450 },

    // Primeras plataformas
    { x: 1050, y: 260 },

    // Bosque
    { x: 2500, y: 340 },

    { x: 3650, y: 300 },

    // Nubes
    { x: 4750, y: 260 },

    // ⭐ Regalo secreto
    { x: 5750, y: 40 },

    // Jardín
    { x: 6700, y: 260 },

    { x: 7500, y: 300 },

    // Final
    { x: 9000, y: 180 },

    // Último antes del pastel
    { x: 9600, y: 220 }

];

for (let posicion of posicionesRegalos) {

    let regalo = this.add.image(
    posicion.x,
    posicion.y,
    "regalo"
);
    regalo.setScale(2);
    regalos.add(regalo);

}

    const plataformas = [

    // 🌱 Zona 1 - Inicio tranquilo
    { x:700,  y:380, ancho:224 },
    { x:1050, y:320, ancho:192 },
    { x:1400, y:260, ancho:192 },
    { x:1750, y:380, ancho:224 },
    { x:2100, y:320, ancho:192 },


    // 🌳 Zona 2 - Bosque
    { x:2500, y:380, ancho:256 },
    { x:2900, y:300, ancho:192 },
    { x:3250, y:220, ancho:192 },
    { x:3650, y:340, ancho:224 },
    { x:4000, y:260, ancho:192 },


    // ☁️ Zona 3 - Nubes
    { x:4400, y:380, ancho:224 },
    { x:4750, y:300, ancho:192 },
    { x:5100, y:220, ancho:192 },
    { x:5500, y:320, ancho:256 },
    { x:5900, y:240, ancho:192 },
    { x: 5534, y: 170, ancho: 160 },
    { x: 5750, y: 100, ancho: 128 },


    // 🌸 Zona 4 - Jardín mágico
    { x:6300, y:380, ancho:256 },
    { x:6700, y:300, ancho:192 },
    { x:7100, y:220, ancho:224 },
    { x:7500, y:340, ancho:192 },
    { x:7850, y:260, ancho:192 },


    // 🎁 Zona final
    {x:8200, y:380, ancho:256},
    {x:8600, y:300, ancho:192},
    {x:9000, y:220, ancho:224},
    {x:9350, y:320, ancho:192},
    {x:9600, y:260, ancho:192},

];
for (let datos of plataformas) {

    crearNubePlataforma(
        this,
        datos.x,
        datos.y,
        datos.ancho
    );


    let plataforma = this.add.rectangle(
        datos.x,
        datos.y,
        datos.ancho,
        30
    );

    this.physics.add.existing(plataforma, true);

    this.physics.add.collider(mich, plataforma);

}

pastel = this.add.image(
    9900,
    443,
    "pastel"
);
pastel.setScale(2.5);

this.physics.add.existing(pastel, true);
pastel.body.setSize(
    pastel.width,
    pastel.height
);
pastel.body.updateFromGameObject();
// Ajustar el cuerpo al tamaño real del pastel
pastel.body.updateFromGameObject();

this.cameras.main.startFollow(mich);
this.cameras.main.setBounds(0, 0, 10000, 1200);

this.physics.add.overlap(
    mich,
    regalos,
    recogerRegalo,
    null,
    this
);
textoRegalos = this.add.text(
    20,
    20,
    `🎁 Regalos: ${regalosRecogidos} / ${TOTAL_REGALOS}`,
    {
        fontSize: "28px",
        color: "#ffffff",
        fontStyle: "bold"
    }
);

textoRegalos.setScrollFactor(0);

this.anims.create({
    key: "idle",
    frames: this.anims.generateFrameNumbers("michIdle", {
        start: 0,
        end: 3
    }),
    frameRate: 6,
    repeat: -1
});

this.anims.create({
    key: "caminar",
    frames: this.anims.generateFrameNumbers("michCaminar", {
        start: 0,
        end: 3
    }),
    frameRate: 8,
    repeat: -1
});

this.anims.create({
    key: "salto",
    frames: this.anims.generateFrameNumbers("michSalto", {
        start: 0,
        end: 5
    }),
    frameRate: 8,
    repeat: 0
});

this.anims.create({
    key: "victoria",
    frames: this.anims.generateFrameNumbers("michVictoria", {
        start: 0,
        end: 2
    }),
    frameRate: 5,
    repeat: -1
});

mich.play("idle");
}

function crearNubePlataforma(escena, x, y, ancho){

    let piezas = Math.floor(ancho / 32);

    for(let i = 0; i < piezas; i++){

        let textura = "nube1";

        if(i === 0){
            textura = "nube2";
        }

        if(i === piezas - 1){
            textura = "nube3";
        }

        escena.add.image(
            x - ((piezas * 32) / 2) + 16 + i * 32,
            y,
            textura
        );

    }

}

function update(){
    if(juegoTerminado){
    return;
}

    if(teclas.up.isDown && mich.body.blocked.down && !preparandoSalto){

    preparandoSalto = true;

    mich.setTexture("michSalto", 1);

    this.time.delayedCall(100, () => {

        if(mich.body.blocked.down){

            mich.body.setVelocityY(-500);

        }

        preparandoSalto = false;

    });

}
   if(!mich.body.onFloor() && !preparandoSalto){

    let velocidadY = mich.body.velocity.y;

    if(velocidadY < -200){

        mich.setTexture("michSalto", 2); // subiendo

    }
    else if(velocidadY < 50){

        mich.setTexture("michSalto", 3); // punto más alto

    }
    else if(velocidadY < 400){

        mich.setTexture("michSalto", 4); // bajando

    }

}
    if(teclas.left.isDown){

    mich.body.setAccelerationX(-600);

    mich.setFlipX(true);

    if(mich.body.onFloor()){
        mich.play("caminar", true);
    }

    }
    else if(teclas.right.isDown){

    mich.body.setAccelerationX(600);

    mich.setFlipX(false);

    if(mich.body.blocked.down){
        mich.play("caminar", true);
    }

    }
    else{

    mich.body.setAccelerationX(0);
    mich.body.setDragX(800);

    if(mich.body.blocked.down){
        mich.play("idle", true);
    }

}


    mich.body.setMaxVelocity(300, 1000);
    if(pastel){

    let distanciaPastel = Phaser.Math.Distance.Between(
        mich.x,
        mich.y,
        pastel.x,
        pastel.y
    );

    if(distanciaPastel < 100){

        llegarPastel();

    }

}
}
function recogerRegalo(mich, regalo){

    regalo.destroy();

    regalosRecogidos++;

    textoRegalos.setText(
        `🎁 Regalos: ${regalosRecogidos} / ${TOTAL_REGALOS}`
    );

}
function llegarPastel(){

    if(juegoTerminado){
        return;
    }


    if(regalosRecogidos >= TOTAL_REGALOS){

        juegoTerminado = true;

        iniciarVictoria();

    }
    else{

        let faltan = TOTAL_REGALOS - regalosRecogidos;

        mostrarMensaje(`🎁 Todavía faltan ${faltan} regalos.`);

    }

}
function mostrarMensaje(texto){

    if(mensajeFinal){
        mensajeFinal.destroy();
    }

    let escena = game.scene.scenes[0];

    mensajeFinal = escena.add.text(
        480,
        270,
        texto,
        {
            fontSize: "40px",
            color: "#ffffff",
            backgroundColor: "#000000",
            padding: {
                x: 20,
                y: 20
            },
            align: "center"
        }
    );

    mensajeFinal.setOrigin(0.5);
    mensajeFinal.setScrollFactor(0);


    // quitar mensaje después de 3 segundos
    escena.time.delayedCall(1500, () => {

        if(mensajeFinal){
            mensajeFinal.destroy();
            mensajeFinal = null;
        }

    });

}
function iniciarVictoria(){

    if(victoriaIniciada){
        return;
    }

    victoriaIniciada = true;


    mich.body.setVelocity(0);
    mich.body.setAcceleration(0);
    mich.play("victoria");

    game.scene.scenes[0].cameras.main.zoomTo(
        1.5,
        1000
    );
    lanzarConfeti();


game.scene.scenes[0].time.delayedCall(2000, () => {

    mostrarPantallaVictoria();

});
    console.log("Victoria iniciada");

}
function lanzarConfeti(){

    let escena = game.scene.scenes[0];

    for(let i = 0; i < 250; i++){

        let confeti = escena.add.rectangle(
            mich.x + Phaser.Math.Between(-400,400),
            mich.y - 350,
            8,
            14,
            Phaser.Display.Color.RandomRGB().color
        );


        escena.physics.add.existing(confeti);


        confeti.body.setVelocity(
            Phaser.Math.Between(-70,70),
            Phaser.Math.Between(40,130)
        );


        confeti.body.setGravityY(100);


        // pequeño giro del confeti
        escena.tweens.add({
            targets: confeti,
            angle: 360,
            duration: 2000,
            repeat: -1
        });


        // eliminar después de 5 segundos
        escena.time.delayedCall(5000, () => {

            confeti.destroy();

        });

    }

}
function mostrarPantallaVictoria(){

    let escena = game.scene.scenes[0];


    // fondo oscuro transparente
    fondoVictoria = escena.add.rectangle(
    480,
    250,
    620,
    380,
    0x3b1025,
    0.92
);
fondoVictoria.setStrokeStyle(
    5,
    0xf8e7b9    // borde color crema/dorado
);

fondoVictoria.setScrollFactor(0);

    fondoVictoria.setScrollFactor(0);


    // mensaje principal
    tituloVictoria = escena.add.text(
    480,
    145,
    "🎉 ¡Feliz cumpleaños! 🎉",
    {
        fontSize: "40px",
        color: "#fff6dc",
        fontStyle: "bold",
        align: "center"
    }
);
let nombre = escena.add.text(
    480,
    195,
    "Michelle ❤️",
    {
        fontSize: "34px",
        color: "#ffd6e7",
        fontStyle: "bold"
    }
);
let mensaje = escena.add.text(
    480,
    255,
    "Encontraste los 10 regalos.\nBendiciones",
    {
        fontSize: "20px",
        color: "#ffffff",
        align: "center"
    }
);

mensaje.setOrigin(0.5);
mensaje.setScrollFactor(0);

nombre.setOrigin(0.5);
nombre.setScrollFactor(0);

tituloVictoria.setOrigin(0.5);
tituloVictoria.setScrollFactor(0);

    tituloVictoria.setOrigin(0.5);
    tituloVictoria.setScrollFactor(0);


    // botón carta
    botonCarta = escena.add.image(
    490,
    335,
    "carta1"
);

botonCarta.setScale(3);
botonCarta.setScrollFactor(0);
botonCarta.setInteractive();

    botonCarta.setOrigin(0.5);
    botonCarta.setScrollFactor(0);

    botonCarta.setInteractive();

    botonCarta.on("pointerover", () => {

    botonCarta.setTexture("carta2");

});


    botonCarta.on("pointerout", () => {

    botonCarta.setTexture("carta1");

});

    botonCarta.on("pointerdown", () => {

    // Ocultar panel de victoria
    fondoVictoria.destroy();
    tituloVictoria.destroy();
    nombre.destroy();
    mensaje.destroy();
    botonCarta.destroy();
    botonReiniciar.destroy();

    // Mostrar carta
    let cartaGrande = escena.add.image(
        480,
        270,
        "carta"
    );

    cartaGrande.setScale(2.8);
    cartaGrande.setScrollFactor(0);
    cartaGrande.setDepth(100);

    let cartaTexto = escena.add.text(
    370,
    125,
`Querida Michelle ❤️
Primero que nada feliz cumpleaños
Quise felicitarte de una manera un poco diferente
tu ya sabes que soy un frikazo y no podia perder esta
oportunidad de demostrarlo aun mas.
Realmente es un juego pequeño en tiempo, pero espero que
te haya gustado como a mi me gusto hacerlo.
Gracias por compartir tantos buenos momentos,
por las risas, las pláticas y por ser una
persona tan especial, aunque un poco racista.
Deseo que este nuevo año esté lleno de salud,
felicidad y muchas cosas bonitas.
Quiero verte y darte una verguiza con mucho cariño
te quiero mucho mugrosa
Francisco ❤️`,
{
    fontFamily: '"Press Start 2P"',
    fontSize: "11px",
    fontStyle: "bold",
    color: "#000000",
    align: "left",
    wordWrap: {
        width: 420
    },
    lineSpacing: 6.5
}
);

cartaTexto.setOrigin(0, 0);
cartaTexto.setScrollFactor(0);
cartaTexto.setDepth(101);

let cerrarCarta = escena.add.text(
    480,
    470,
    "❌ Cerrar",
    {
        fontSize: "20px",
        color: "#4a3220",
        fontStyle: "bold"
    }
);

cerrarCarta.setOrigin(0.5);
cerrarCarta.setScrollFactor(0);
cerrarCarta.setInteractive();
cerrarCarta.setDepth(102);

cerrarCarta.on("pointerdown", () => {

    cartaGrande.destroy();
    cartaTexto.destroy();
    cerrarCarta.destroy();

    mostrarPantallaVictoria();

});
});

    // botón volver
    botonReiniciar = escena.add.text(
        480,
        400,
        "🔄 jugar de nuevo",
        {
            fontSize: "28px",
            color: "#ffffff"
        }
    );

    botonReiniciar.setOrigin(0.5);
    botonReiniciar.setScrollFactor(0);


    botonReiniciar.setInteractive();

    botonReiniciar.on("pointerdown", () => {

        location.reload();

    });
}