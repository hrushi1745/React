function customRender(reactElement,container){
    /*
    const domElement=document.createElement
    (reactElement.type)
    domElement.innerHTML=reactElement.Children
    domElement.setAttribute('href',reactElement.props.href)
    domElement.setAttribute('target',reactElement.props.target)

    container.appendChild(domElement)
    */
   
}

const reactElement={
    type:'a',
    props:{
        href:'https://google.com',
        target:'_blank'
    },
    Children:'Click me to visit'
}

const mainContainer=document.querySelector('#root')

customRender(reactElement,mainContainer)

// function customRender(reactElement, container) {
//     const domElement = document.createElement(reactElement.type);

//     // Add children
//     domElement.innerHTML = reactElement.children;

//     // Add props
//     for (let prop in reactElement.props) {
//         domElement.setAttribute(prop, reactElement.props[prop]);
//     }

//     container.appendChild(domElement);
// }

// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit'
// };

// const mainContainer = document.querySelector('#root');

// customRender(reactElement, mainContainer);
