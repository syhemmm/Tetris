//siham

//var globales
var champ= Array.from({ length: 20 }, () => Array(10).fill(0)); //mon tableau
var score= 0; 
var l=0, c=0; //coin sup gauche
var largeur=0, hauteur=0; 
var actif= 0; 
var mino= Array.from({ length: 4 }, () => Array(4).fill(0)); 
var horlogeDesc;

//def mes 7 minos
const minos = [
    [[1, 1, 1, 1]],
    [[1, 1], [1, 1]],
    [[1, 1, 1],[0, 1, 0]],
    [[1, 1, 1], [1, 0, 0]],
    [[1, 1, 1], [0, 0, 1]],
    [[1, 1, 0], [0, 1, 1]],
    [[0, 1, 1], [1, 1, 0]]
];

const tailles = [[1, 4],[2, 2],[2, 3],[2, 3], [2, 3], [2, 3], [2, 3]];
 
// qst3
function afficheChamp() {
    let matable = "<table>"; //test border=1 ok affiché
    for (let i=0; i<20; i++){ //lignes
        matable += "<tr>";
        for (let j=0; j < 10; j++){ //colonnes
            //je construit l'id de chaque case et class, peut faire l + c .? 
            matable+= `<td id="l${i}c${j}" class="vide"></td>`;
        }
       matable+="</tr>";}
   matable+="</table>";
    $("#champ").html(matable);
}

//exo2
function copie() { //je choisi un mino alea et je le copie dans mino
    actif= Math.floor(Math.random()* 7); //entre 0 et 7exclu so 6
    mino= Array.from({ length: 4 }, () => Array(4).fill(0)); //remet a 0 mon tab
    let forme= minos[actif];
    hauteur= tailles[actif][0];     
    largeur= tailles[actif][1];
    for (let i=0; i<hauteur; i++) { //coin haut gauche 
        for (let j = 0; j < largeur; j++) {
            mino[i][j]= forme[i][j]; //copie
                  }
        }
}

function rotation(){ //qst 2 exo2
  let nouveauMino = Array.from({ length: 4 }, () => Array(4).fill(0));
       for (let i=0; i<hauteur; i++) {
        for (let j= 0; j<largeur; j++) {
            nouveauMino[largeur-1-j][i] = mino[i][j];  //pour faire la rotation
        }
    }
    mino= nouveauMino; //maj
    let tmp= hauteur;
    hauteur= largeur;
    largeur= tmp;
}

function dessine(v) { //jaffiche ou supp mapiece //1 afficher 0 non 
    for (let i=0; i<hauteur; i++) {
        for (let j=0; j<largeur; j++) {
            if (mino[i][j] === 1) {
                let lig= l+i;
                let col= c+j;
                if (lig >= 0 && lig < 20 && col >= 0 && col < 10) {
                    champ[lig][col] = v;
                    $(`#l${lig}c${col}`).attr('class', v === 1 ? 'occ' : 'vide');
                }
            }
        }
    }
}

function collision() { //on test si le mino est en bas donc jdois renvoyer soi true soi false
    if (l+hauteur>=20) return true;
    for (let i=0; i<hauteur; i++) {
        for (let j=0; j<largeur; j++) {
            if (mino[i][j] === 1 && champ[l+ i+ 1][c + j] === 1) return true;
        }
    }
    return false;
}

//qst6
function afficheScore(){ $("#score").text(score);}

//qst7
function ligne(i) {
    let complete = true;
    //tester si la ligne est complte
    for (let j = 0; j < 10; j++) {
        if (champ[i][j] === 0) {
            complete = false;
            break;}
    }
    // si compl!te
    if (complete) {
        champ.splice(i, 1); //supprime la ligne
        champ.unshift(Array(10).fill(0)); //ajoute ligne vide en haut
        score+= 100; //incremente de 100 points
        afficheScore();
        majTable();

        return true;
    }

    return false;
}

function lignes() {
    for (let i = 0; i < 20; i++) {
        if (ligne(i)) {
            i--;// pour retester la meme ligne
              }
    }
}


function majTable(){ //pour maj dans lignes
    for (let i=0; i<20; i++) {
        for (let j=0; j<10; j++) {
            $(`#l${i}c${j}`).attr('class', champ[i][j] === 1 ? 'occ' : 'vide');
        }
    }
}

//qst8
function piece(){ //execute lignes et choisi au hasard un nv mino
    lignes();
    copie();
    l = 0;
    c = Math.floor((10 - largeur) / 2); //choix du mino
    if (collisionInitiale()){
        gameOver();
    } else {
        dessine(1);
    }
}

function collisionInitiale(){ //pour tester ma collision 
    for (let i=0; i<hauteur; i++) {
        for (let j=0; j<largeur; j++) {
            if (mino[i][j] === 1 && champ[l + i][c + j] === 1) return true;
        }
    }
    return false;
}

//qst9
function descente(){ //descend dune ligne le tetrimino actif
    dessine(0);
    if (collision()) {
        dessine(1);
        score += 10;
        afficheScore();
        piece();
    } else {
        l++;
        dessine(1);
    }
}

function tourne(){ //qst 12 rotation avec verif de debordement 
    dessine(0); //efface
    let oldH = hauteur, oldL = largeur, oldMino = JSON.parse(JSON.stringify(mino)); //sauvegarde l'etat maniere W3schools
    rotation();
    //si elle fait deborder on annule
    if (c + largeur > 10 || l+hauteur> 20) {
        mino= oldMino; hauteur = oldH; largeur = oldL;
    }
    dessine(1); //on redessine soi tournée ou non
}

function gameOver() {
    clearInterval(horlogeDesc);
    alert("Game Over :( Score: " + score);
}

//qst 16 , reinitialiser et lancer
function nouvelle() {
    clearInterval(horlogeDesc);
    score = 0;
    champ = Array.from({ length: 20 }, () => Array(10).fill(0));
    afficheChamp(); //nettoyer
    piece(); //envoyer la premiere piece
    horlogeDesc = setInterval(descente, 1000);
}

//qst 14 ecouteur d'evenements
$(document).ready(function() {
    afficheChamp();
    $("#btn-nouvelle").click(nouvelle);
    $(document).keydown(function(e) {

        if (e.code === 'ArrowDown') descente();
        //gauche qst10
        if (e.code === 'ArrowLeft' && c > 0) { dessine(0); c--; dessine(1); }
        //droite qst10
        if (e.code === 'ArrowRight' && c + largeur < 10) { dessine(0); c++; dessine(1); }
        //rotation
        if (e.code === 'ArrowUp') tourne();
        //espace pour chute rapide qst11
        if (e.code === 'Space') { while(!collision()) { descente(); } }
    });
    nouvelle();
});