document.addEventListener('DOMContentLoaded', () => {
    // init input
    let input = document.querySelector('#input');
    // init output
    let output = document.querySelector('#output');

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
    input.focus();
});