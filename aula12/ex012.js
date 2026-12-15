var agora = new Date() //agora recebe a hora e a data do sistema
var hora = agora.getHours()//pega a hora do sistema e coloca na variavel hora

console.log(`Agora são exatamente ${hora} horas.`)
if (hora < 12) {
    console.log('Bom dia!')
} else if (hora <= 18) { //se é >= 12 e <= 18
    console.log('Boa Tarde!')
} else {
    console.log('Boa Noite!') //se é > 18
}


