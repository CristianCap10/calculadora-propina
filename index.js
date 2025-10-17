const inputPrecio = document.getElementById('bill')
const inputNumeroPersonas = document.getElementById('people')
const actions = document.querySelector('.tip-options')
const totalPropina = document.getElementById('tip-amount')
const totalPrecio = document.getElementById('total-amount')
const inputPorcentaje = document.getElementById('custom-tip')
const boton = document.querySelector('.reset-btn')

let total = 0

const calcularPrecio = () => {
    const precio = parseFloat(inputPrecio.value) || 0
    const personas = parseInt(inputNumeroPersonas.value) || 1

    if(personas > 0){
        total = precio / personas
        totalPrecio.textContent = `$${total.toFixed(2)}`
    }else{
         totalPrecio.textContent = 'Número de personas inválido'
    }

    boton.disabled = false
}

const actualizarTotales = (porcentaje) => {
    const totalPorcentaje = total * (porcentaje / 100)
    const subtotal = total + totalPorcentaje

    totalPropina.textContent = `$${totalPorcentaje.toFixed(2)}`
    totalPrecio.textContent = `$${subtotal.toFixed(2)}`
}
const calcularDescuento = (e) => {
    const boton = e.closest('button')
    if(!boton) return
    const porcentaje = boton.value

    actualizarTotales(porcentaje)

    const botones = document.querySelectorAll('button')
    botones.forEach(item => item.classList.remove('active'))
    boton.classList.add('active')
}

actions.addEventListener('click', (e) => {
    calcularDescuento(e.target)
})
inputPrecio.addEventListener('input', calcularPrecio)
inputNumeroPersonas.addEventListener('input', calcularPrecio)

inputPorcentaje.addEventListener('input', () => {
    actualizarTotales(inputPorcentaje.value)
})

boton.addEventListener('click', () => {
    inputPrecio.value = ''
    inputNumeroPersonas.value = ''
    totalPrecio.textContent = `$${'0.00'}`
    totalPropina.textContent = `$${'0.00'}`
    const botones = document.querySelectorAll('button')
    botones.forEach(item => item.classList.remove('active'))
    total = 0
})