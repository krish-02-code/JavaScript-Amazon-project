const xhr = new XMLHttpRequest();

xhr.addEventListener('load', (response) => {
    console.log(xhr.response);
})

xhr.open('GET', 'https://supersimplebackend.dev/greeting');
xhr.send();


//using fetch 


fetch(
    'https://supersimplebackend.dev/greeting'
).then((response) => {
    return response.text();
}).then((responseVal) => {
    console.log(responseVal);
})

//same using async and await

async function getGreeting() {

    const response = await fetch('https://supersimplebackend.dev/greeting');

    const text = await response.text();
    console.log(text);

}
getGreeting();


async function postReq() {
    const response = await fetch('https://supersimplebackend.dev/greeting', {
        method: 'POST',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify({
            name: 'Krish Prajapati'
        })
    });
    const recive = await response.text();
    console.log(recive);
}

postReq();

async function getAmazon() {
    try {
        const response = await fetch('https://amazon.com');

        const val = await response.text();
        console.log(val);

    } catch (error1) {
        console.log('CORS ERROR,Your request is blocked by the backend');
    }
}
getAmazon();

//18g


async function makeReq() {
    try {
        const response = await fetch('https://supersimplebackend.dev', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            }
        });

        if (response.status >= 400) {
            throw response;
        }

        const text = await request.text();
        console.log(text);
    } catch (error) {
        if (error.status === 404) {
            const show = await error.json();
            console.log(show);
        } else {
            console.log('Network error please try again later');
        }
    }
}

makeReq();