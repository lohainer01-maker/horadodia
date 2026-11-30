function carregar(){
    let msg = document.getElementById('msg')
    let img = document.getElementById('img')
    let data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas`

    if (hora >= 0 && hora < 12) {
        img.src = 'manha.jpg'
        document.body.style.backgroundColor = '#fae3b5'
    }
    else if (hora >= 12 && hora <= 18) {
        img.src = 'tarde.jpg'
        document.body.style.backgroundColor = '#fd6f2ddc'
    }
    else{
        img.src = 'noite.png'
        document.body.style.backgroundColor = '#7b7b7c'
    }
}
