const input = document.getElementById('input')
const scheme = document.getElementById('colors')
const btn = document.getElementById('btn')
const content = document.getElementById('content')

btn.addEventListener('click', () => {
    fetch(`https://www.thecolorapi.com/scheme?hex=${input.value.slice(1)}&mode=${scheme.value.toLowerCase()}&count=4`)
        .then(res => res.json())
        .then(data => {
            content.replaceChildren()
            const html = data.colors.map((element) => {
                const content = document.createElement('div')
                content.setAttribute('class', 'color-content')
                
                const color = document.createElement('div')
                color.setAttribute('data-color', element.hex.value)
                color.setAttribute('id', element.name.value.replaceAll(' ', ''))
                color.classList.add(element.name.value.replaceAll(' ', ''))
                color.classList.add('color')
                color.style.background = element.hex.value
                
                const desc = document.createElement('p')
                desc.textContent = element.hex.value
                
                content.appendChild(color)
                content.appendChild(desc)
                return content
            })
            for (let obj of html)
                content.appendChild(obj)
        })
})
