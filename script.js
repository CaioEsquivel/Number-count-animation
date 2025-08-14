let timer = 5000
const numbersTarget = document.querySelectorAll('.counter')
numbersTarget.forEach(numberTarget => {
    let startNumber = 0
    let endNumber = parseInt(numberTarget.getAttribute('data-target'))
    let interval = Math.floor(timer / numberTarget)

    const animationPlay = setInterval(function(){
        startNumber += 1
        numberTarget.textContent = startNumber
        if(startNumber == endNumber){
            clearInterval(animationPlay)
        }
    },interval)
})
