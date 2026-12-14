import './style.css'

import gsap from 'gsap'

const screen = document.querySelector('.slmn-start')

if (screen) {
    screen.hidden = false
}
gsap.from('[data-slmn-reveal]', {
    y: 18,
    opacity: 0,
    duration: 0.55,
    stagger: 0.1,
    ease: 'power2.out',
})
const visual = document.querySelector('[data-slmn-visual]')

if (visual) {
    const resetPointer = () => {
        visual.style.setProperty('--slmn-pointer-x', '0px')
        visual.style.setProperty('--slmn-pointer-y', '0px')
    }

    visual.addEventListener('pointermove', (event) => {
        const bounds = visual.getBoundingClientRect()
        const pointerX = Math.round(((event.clientX - bounds.left) / bounds.width - 0.5) * 22)
        const pointerY = Math.round(((event.clientY - bounds.top) / bounds.height - 0.5) * 22)
        visual.style.setProperty('--slmn-pointer-x', `${pointerX}px`)
        visual.style.setProperty('--slmn-pointer-y', `${pointerY}px`)
    })

    visual.addEventListener('pointerleave', resetPointer)
}
