document.addEventListener('DOMContentLoaded', () => {
    let container = document.querySelector('#app');
    // init input
    let input = document.createElement('textarea');
    input.id = 'input';
    input.placeholder = "Enter text here";
    // init output
    let output = document.createElement('output');
    output.type = 'text';
    output.id = 'output';
    output.clipboard = true;
    output.style = 'border: 1px solid black;'

    // setup transformation functions via events
    input.addEventListener('input', (e) => {
        let value = e.target.value.toString().toLowerCase();
        //let count = value.replaceAll(" ", "");
        let magic = true;

        for (let i = 0; i < value.length; i++) {
            if (/^[A-Za-z]+$/.test(value[i])) {
                if (magic) {
                    value = value.slice(0, i) + value[i].toUpperCase() + value.slice(i + 1);
                    magic = false;
                }
                else {
                    magic = true;
                }
            }

        }

        output.value = value;
    });

    // mount to container
    container.appendChild(input);
    container.appendChild(output);

    input.focus();
});