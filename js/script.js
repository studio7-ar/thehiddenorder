
const riddles = [

    {
        q: "I have a face but no eyes. I have hands but no fingers. I can tell you something, yet I never speak. What am I?",
        a: ["clock", "a clock"],
        hint: "You might glance at me when you are running late."
    },

    {
        q: "The more you take, the more you leave behind. What are they?",
        a: ["footsteps", "footstep"],
        hint: "Think about walking along a path."
    },

    {
        q: "I can fill a room, but I take up no space. I can be seen, but I have no shape of my own. What am I?",
        a: ["light", "the light"],
        hint: "A lamp helps reveal me."
    }

];

const finalPrompt = "Create a mysterious, cinematic portrait of a secret society's chosen initiate. The scene is set inside an ancient gothic hall at midnight, with towering shadowed arches, faint crimson candlelight, drifting dust, and subtle antique gold details. The subject stands confidently in the centre, dressed in elegant dark formal clothing. Rich atmospheric lighting, intricate textures, dramatic composition, photorealistic detail, refined dark-academia mood, vertical 4:5 portrait. Do not include text, logos, watermarks, or extra limbs.";

let current = 0;

const $ = id => document.getElementById(id);


// DISPLAY CURRENT RIDDLE

function render() {

    $('stage').textContent =
        `Riddle ${String(current + 1).padStart(2, '0')} / 03`;

    $('progressText').textContent =
        `${Math.round(current / 3 * 100)}% complete`;

    $('progress').style.width =
        `${current / 3 * 100}%`;

    $('question').textContent = riddles[current].q;

    $('answer').value = '';

    $('feedback').textContent = '';

    $('feedback').className = 'feedback';

    $('answer').focus();

}


// CHECK ANSWER

function submit() {

    const value = $('answer').value
        .trim()
        .toLowerCase()
        .replace(/[.!?]/g, '');

    if (!value) {

        $('feedback').textContent = 'An answer is required.';

        $('feedback').className = 'feedback bad';

        return;

    }

    if (riddles[current].a.includes(value)) {

        current++;

        if (current === 3) {

            $('challenge').classList.add('hidden');

            $('reward').classList.remove('hidden');

            $('prompt').textContent = finalPrompt;

        } else {

            render();

            $('feedback').textContent =
                'Correct. The next inscription has appeared.';

            $('feedback').className = 'feedback good';

        }

    } else {

        $('feedback').textContent =
            'That is not the answer. Consider the clue again.';

        $('feedback').className = 'feedback bad';

    }

}


// SUBMIT BUTTON

$('submit').addEventListener('click', submit);


// ENTER KEY SUBMISSION

$('answer').addEventListener('keydown', e => {

    if (e.key === 'Enter') {

        submit();

    }

});


// REVEAL HINT

$('hint').addEventListener('click', () => {

    $('feedback').textContent =
        'Hint: ' + riddles[current].hint;

    $('feedback').className = 'feedback';

});


// COPY AI PROMPT

$('copy').addEventListener('click', async () => {

    try {

        await navigator.clipboard.writeText(finalPrompt);

        $('copyFeedback').textContent =
            'Prompt copied. Paste it into your chosen AI image generator.';

    } catch (e) {

        $('copyFeedback').textContent =
            'Clipboard access was blocked. Select and copy the prompt manually.';

    }

});


// RESTART CHALLENGE

$('restart').addEventListener('click', () => {

    current = 0;

    $('reward').classList.add('hidden');

    $('challenge').classList.remove('hidden');

    $('copyFeedback').textContent = '';

    render();

});


// CREATE QR CODE

$('makeQr').addEventListener('click', () => {

    const url = $('siteUrl').value.trim();

    if (!url) {

        $('siteUrl').focus();

        return;

    }

    try {

        new URL(url);

    } catch (e) {

        alert('Enter a valid public website URL.');

        return;

    }

    $('qr').src =
        'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data='
        + encodeURIComponent(url);

    $('qr').classList.remove('hidden');

});


// INITIALIZE CHALLENGE

render();
