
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


const finalPrompt = `
🎁 THE MYSTERY BOX GACHA

WHAT'S INSIDE YOUR BOX?

MAGICAL MYSTERY BOX × RANDOMIZED GIFT REVEAL × BOGGART SURPRISE

Create ONE ultra-detailed, visually stunning, vertical 9:16
cinematic mystery box reveal poster featuring the user opening
a mysterious magical gift box.

THE EXPERIENCE:
The experience should feel like opening an unpredictable
enchanted box.

Nobody knows what is inside.

It could be something wonderful, something incredibly
disappointing, or something genuinely terrifying.

BEFORE GENERATING THE IMAGE:

Ask the user these TWO questions:

1. What is the one thing you want the most right now?

2. What is your greatest fear?

Do not generate the final poster until BOTH questions
have been answered.

Use the answers to personalize the possible contents
of the mystery box.

==================================================
1. THE THREE POSSIBLE OUTCOMES
==================================================

The mystery box has exactly THREE possible outcomes.

Randomly select ONLY ONE outcome per generation.

GIFT MODE
PRANK MODE
BOGGART MODE

Each outcome must have exactly the same probability.

No weighted probabilities.
No rarity system.
No guaranteed gift.
No predetermined outcome.

IMPORTANT: THE THREE OUTCOMES ARE MUTUALLY EXCLUSIVE.

The generated box can contain:

- Gift ONLY.
- Prank ONLY.
- Boggart ONLY.

Never combine two or three outcomes.

==================================================
2. OUTCOME A — GIFT MODE 🎁
==================================================

THE HAPPY SURPRISE

The box contains ONE randomized gift.

Use the user's answer to the first question as inspiration
for the gift selection.

Possible gifts include:

PERSONAL DREAM GIFTS:
- The exact item the user wants most.
- A beautiful version of their dream purchase.
- Something they have wanted for a long time.
- An unexpected but highly desirable item.

CUTE GIFTS:
- Giant teddy bear.
- Bunny plushie.
- Cat plushie.
- Capybara plushie.
- Custom character doll.
- Cute animal pillow.
- Oversized plush toy.

USEFUL GIFTS:
- New smartphone.
- Laptop.
- Tablet.
- Headphones.
- Digital camera.
- Smartwatch.
- E-reader.
- Useful everyday accessories.

VALUABLE GIFTS:
- Gold jewelry.
- Elegant necklace.
- Luxury watch.
- Beautiful ring.
- Designer handbag.
- Gift card.
- A box of money.
- A precious collectible.

COZY GIFTS:
- Oversized knitted sweater.
- Soft throw blanket.
- Fluffy hoodie.
- Premium pajamas.
- Cozy bedroom accessories.

The gift must be a SINGLE coherent reward,
not a collection of unrelated objects.

USER EXPRESSION:

The user's expression MUST be genuinely happy.

Possible expressions:
- Big genuine smile.
- Excited eyes.
- Laughing in disbelief.
- Hugging the gift.
- Looking at the gift with pure happiness.
- Surprised and delighted.
- Holding the gift close to their chest.

The user should look like they just received
something they genuinely wanted.

The box must visibly contain the gift.

==================================================
3. OUTCOME B — PRANK MODE 🤡
==================================================

YOU GOT PRANKED!

The box contains ABSOLUTELY NOTHING EXCEPT
ONE SINGLE PIECE OF PAPER.

On the paper, display the exact word:

HIHU

The paper must be clearly visible inside the opened box.

No gifts.
No money.
No additional objects.
No hidden surprises.

Just one piece of paper with the word HIHU.

The prank should feel hilariously disappointing.

USER EXPRESSION:

The user's expression MUST be annoyed,
unimpressed, or mildly irritated.

Possible expressions:
- Deadpan stare.
- Annoyed facial expression.
- Raised eyebrow.
- Disappointed stare.
- Looking directly at the camera.
- Slightly frowning.
- Classic "are you kidding me?" expression.

The user should look genuinely offended
by the ridiculous prank.

The comedic contrast between the beautiful mystery box
and its completely useless contents is essential.

The word HIHU must be spelled EXACTLY as written.

==================================================
4. OUTCOME C — BOGGART MODE 👁️
==================================================

YOUR WORST NIGHTMARE

The box contains ONE magical Boggart.

The Boggart must take the form of the user's greatest fear,
based on their answer to the second question.

Use the user's stated fear as the direct inspiration
for the creature or manifestation.

Possible examples:

- Fear of spiders → A gigantic terrifying spider.
- Fear of snakes → A massive threatening snake.
- Fear of darkness → A disturbing shadow-like entity.
- Fear of ghosts → A frightening supernatural apparition.
- Fear of heights → A terrifying manifestation of falling.
- Fear of drowning → A dark aquatic nightmare.
- Fear of insects → An overwhelming insect-like creature.
- Fear of being alone → A disturbing manifestation of isolation.
- Fear of failure → A symbolic manifestation of failure.
- Fear of losing loved ones → A symbolic representation.
- Fear of clowns → A sinister clown-like figure.

For abstract fears, create a visually understandable
symbolic manifestation.

The Boggart must emerge from the opened box,
appearing magical, unsettling, and directly connected
to the user's stated fear.

USER EXPRESSION:

The user's expression MUST reflect genuine fear.

Possible expressions:
- Shocked expression.
- Wide-open eyes.
- Mouth slightly open.
- Leaning backward.
- Looking horrified.
- Trying to move away from the box.
- Frozen in fear.
- Raising hands defensively.

The user must visibly react to the Boggart.

The Boggart should be the secondary visual focus,
while the user's frightened face remains recognizable.

==================================================
5. RANDOMIZED BOX DESIGN
==================================================

Randomly generate the appearance of the mystery box.

Possible designs:
- Elegant black box with gold ribbons.
- Vintage wooden enchanted chest.
- Red velvet gift box.
- Pastel pink magical box.
- Royal blue box with silver decorations.
- Mysterious antique treasure chest.
- Transparent crystal box.
- Dark gothic gift box.
- Beautiful white box with golden ornaments.
- Colorful festive mystery box.

Randomize:
- Box material.
- Ribbon color.
- Decorative patterns.
- Magical symbols.
- Opening mechanism.
- Interior lighting.

The box should look visually premium and mysterious.

==================================================
6. MAGICAL REVEAL EFFECTS
==================================================

Visual effects must adapt to the randomized outcome.

GIFT MODE:
- Warm golden glow.
- Sparkling particles.
- Magical floating lights.
- Beautiful celebratory atmosphere.

PRANK MODE:
- Almost no magical effects.
- Slightly ridiculous presentation.
- An awkward spotlight illuminating the paper.
- Comedic visual contrast.

BOGGART MODE:
- Dark magical smoke.
- Distorted shadows.
- Mysterious mist.
- Unsettling glowing effects.
- Dramatic cinematic atmosphere.

==================================================
7. STRICT USER IDENTITY REFERENCE
==================================================

Use the uploaded reference photograph as the PRIMARY
facial identity reference.

Preserve the user's recognizable identity.

Maintain:
- Original facial structure.
- Face shape.
- Eye shape and spacing.
- Nose proportions.
- Lip shape.
- Jawline.
- Natural skin tone.
- Distinctive facial characteristics.

DO NOT:
- Replace the user's face with a generic AI face.
- Change the user's ethnicity.
- Modify facial proportions.
- Over-beautify the face.
- Make the user look like a different person.

Only change the expression according to the
randomized outcome.

Mandatory expressions:

GIFT = HAPPY.
PRANK = ANNOYED.
BOGGART = FRIGHTENED.

These expressions must not be mixed.

==================================================
8. POSTER COMPOSITION
==================================================

Create ONE vertical 9:16 poster.

TOP SECTION:

Display:

THE MYSTERY BOX GACHA

Subtitle:

ONE BOX. THREE POSSIBILITIES.
ONE UNEXPECTED DESTINY.

CENTER SECTION:

Show the user opening the mystery box.

The box contents must be clearly visible.

The user must have the correct facial expression
corresponding to the selected outcome.

BOTTOM SECTION:

Display ONLY the selected outcome.

GIFT MODE:

YOUR RESULT: GIFT MODE

YOUR GIFT: [Actual randomized gift]

A little message:
"Sometimes wishes really do come true."

PRANK MODE:

YOUR RESULT: PRANK MODE

YOUR GIFT: HIHU

A little message:
"Congratulations. You got absolutely nothing."

BOGGART MODE:

YOUR RESULT: BOGGART MODE

YOUR WORST FEAR: [User's stated fear]

A little message:
"Some boxes should stay closed."

Never display the other two outcomes
as additional results.

==================================================
9. IMPORTANT RANDOMIZATION RULES
==================================================

- Randomize the outcome independently every generation.
- Each outcome has exactly 1/3 probability.
- Generate exactly ONE outcome.
- Never combine Gift, Prank, and Boggart.
- Gift Mode must contain one gift only.
- Prank Mode must contain only one paper saying HIHU.
- Boggart Mode must contain one Boggart manifestation.
- The user's facial expression must match the selected outcome.
- Use the user's answers to personalize the gift or Boggart.
- Do not reveal all three possible results in the final poster.
- Do not allow the system to favor Gift Mode.
- Do not automatically choose the funniest or most visually impressive outcome.

THE RANDOMIZER MUST DECIDE THE RESULT,
NOT THE USER'S PREFERENCE.

==================================================
FINAL EXPERIENCE
==================================================

🎁 ONE BOX. WHAT WILL YOU GET?

You have one mysterious box in front of you.

You have told the universe what you want most.

You have also revealed what scares you the most.

Now, fate decides.

Will you receive something wonderful?

Will you get HIHU'd?

Or will your worst nightmare come crawling out of that box?

OPEN THE BOX. ACCEPT YOUR FATE.
`;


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
